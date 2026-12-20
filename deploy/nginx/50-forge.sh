#!/bin/sh
# Runs inside the container before nginx starts.
# Picks the right site config (local, waiting for a certificate, or HTTPS),
# sets up the optional DM password, and reloads nginx when a new certificate arrives.
set -eu

OUT=/etc/nginx/conf.d
TPL=/etc/nginx/forge
CHECK="${CERT_CHECK_SECONDS:-60}"
DOMAIN="${DOMAIN:-}"

# Refuse odd domain names, so nothing unexpected ends up in the nginx config.
if [ -n "$DOMAIN" ] && ! printf '%s' "$DOMAIN" | grep -Eq '^[A-Za-z0-9]([A-Za-z0-9-]*[A-Za-z0-9])?(\.[A-Za-z0-9]([A-Za-z0-9-]*[A-Za-z0-9])?)+$'; then
  echo "forge: DOMAIN '$DOMAIN' is not a valid domain name" >&2
  exit 1
fi

# Optional password on the DM page.
if [ -n "${DM_PASSWORD:-}" ]; then
  user="${DM_USER:-dm}"
  case "$user" in *:*|"") echo "forge: DM_USER must not be empty or contain ':'" >&2; exit 1;; esac
  hash=$(printf '%s' "$DM_PASSWORD" | mkpasswd -m sha512 -P 0)
  printf '%s:%s\n' "$user" "$hash" > "$OUT/htpasswd"
  chown root:nginx "$OUT/htpasswd"
  chmod 640 "$OUT/htpasswd"
  printf 'auth_basic "Grand Forge DM";\nauth_basic_user_file %s/htpasswd;\n' "$OUT" > "$OUT/dm-auth.inc"
  echo "forge: DM page is password protected (user '$user')"
else
  : > "$OUT/dm-auth.inc"
fi

cert="/etc/letsencrypt/live/$DOMAIN/fullchain.pem"

render() {
  if [ -z "$DOMAIN" ]; then mode=local
  elif [ -s "$cert" ] && [ -s "/etc/letsencrypt/live/$DOMAIN/privkey.pem" ]; then mode=server
  else mode=waiting; fi
  envsubst '${DOMAIN}' < "$TPL/$mode.conf.template" > "$OUT/default.conf"
  # Drop the IPv6 listens when the container has no IPv6.
  [ -f /proc/net/if_inet6 ] || sed -i '/listen \[::\]/d' "$OUT/default.conf"
}

render
echo "forge: using the $mode config${DOMAIN:+ for $DOMAIN}"

# Watch for a new or renewed certificate and reload nginx when it changes.
if [ -n "$DOMAIN" ]; then
  (
    last=$(stat -L -c %Y "$cert" 2>/dev/null || echo none)
    while :; do
      sleep "$CHECK"
      now=$(stat -L -c %Y "$cert" 2>/dev/null || echo none)
      if [ "$now" != "$last" ]; then
        last=$now
        render
        if nginx -t -q; then nginx -s reload && echo "forge: certificate changed, reloaded ($mode config)"; fi
      fi
    done
  ) &
fi
