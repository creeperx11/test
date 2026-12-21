# Security headers, sent with every response.
#
# Content-Security-Policy: what the forge pages may load.
#  - scripts and styles are inline in the single-file pages, so 'unsafe-inline' is needed;
#  - connect-src: PeerJS (0.peerjs.com) and the three public MQTT brokers the table link uses, and Discord (webhook posts);
#  - frame-ancestors: the D&D Beyond extension shows Player.html inside its panel on dndbeyond.com.
# Players' WebRTC connections (STUN/TURN) are not covered by CSP and keep working.
add_header Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://grandforge.grandforge-dndforge.workers.dev; font-src 'self' data:; media-src 'self' data: blob:; connect-src 'self' https://0.peerjs.com wss://0.peerjs.com wss://broker.emqx.io:8084 wss://broker.hivemq.com:8884 wss://test.mosquitto.org:8081 https://discord.com https://discordapp.com https://canary.discord.com https://ptb.discord.com; frame-src 'self' blob:; worker-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self' https://www.dndbeyond.com chrome-extension: moz-extension:$csp_upgrade" always;
add_header X-Content-Type-Options "nosniff" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=(), fullscreen=(self)" always;
add_header Cross-Origin-Opener-Policy "same-origin" always;
add_header X-Permitted-Cross-Domain-Policies "none" always;
