# The forge site itself, shared by the local and the HTTPS server.
root /usr/share/nginx/html;
index index.html;

include /etc/nginx/forge/headers.inc;

limit_req zone=perip burst=60 nodelay;
limit_conn conn 30;

# A static site: nothing but GET and HEAD.
if ($request_method !~ ^(GET|HEAD)$) { return 405; }

location = /healthz { access_log off; default_type text/plain; return 200 "ok\n"; }

# No hidden files, and no direct downloads of the pre-compressed copies
# (those would skip the DM password).
location ~ /\.(?!well-known/) { return 404; }
location ~ \.gz$ { return 404; }

# DM page: optional password (DM_PASSWORD in .env). Always re-checked so updates show at once.
location = /GrandForge.html {
    include /etc/nginx/conf.d/dm-auth.inc;
    expires -1;
}

# Pictures change rarely: let browsers keep them for a week.
location /assets/ { expires 7d; }
location /ddb-extension/icons/ { expires 7d; }

# Everything else (Player page, extension download): re-checked on every visit.
location / {
    try_files $uri $uri/ =404;
    expires -1;
}
