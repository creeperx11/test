# Grand Forge web server: nginx serving the built forge pages.
# Build from the project root:  docker compose build   (run inside deploy/)
FROM nginx:stable-alpine

# Security updates for the base image (set APK_UPGRADE=0 only to build without internet).
ARG APK_UPGRADE=1
RUN if [ "$APK_UPGRADE" = 1 ]; then apk upgrade --no-cache; fi \
 && rm -f /etc/nginx/conf.d/default.conf

COPY deploy/nginx/nginx.conf /etc/nginx/nginx.conf
COPY deploy/nginx/forge/ /etc/nginx/forge/
COPY deploy/nginx/50-forge.sh /docker-entrypoint.d/50-forge.sh

# Only the public site files go into the image (no source, tests or tools).
COPY index.html GrandForge.html Player.html extension.html privacy.html GrandForge-DDB.zip version.json sw.js manifest-player.webmanifest manifest-dm.webmanifest /usr/share/nginx/html/
COPY icons/ /usr/share/nginx/html/icons/
COPY assets/ /usr/share/nginx/html/assets/
COPY ddb-extension/icons/ /usr/share/nginx/html/ddb-extension/icons/

# Pre-compress the big pages (served with gzip_static), make the site read-only.
RUN chmod 755 /docker-entrypoint.d/50-forge.sh \
 && find /usr/share/nginx/html -type f \( -name '*.html' -o -name '*.js' -o -name '*.css' -o -name '*.svg' \) -exec gzip -k -9 {} \; \
 && chown -R root:root /usr/share/nginx/html && chmod -R a=rX,u+w /usr/share/nginx/html

EXPOSE 80 443
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s CMD wget -q -O /dev/null http://127.0.0.1/healthz || exit 1
