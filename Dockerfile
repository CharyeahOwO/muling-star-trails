FROM ghcr.io/nginx/nginx-unprivileged:stable-alpine@sha256:b9d79d7aac95e04034fa9db151ec63d82bf3f9dd5fdeca24407901e1e9ff8509

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY site/ /srv/site/

EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q --spider http://127.0.0.1:8080/ || exit 1
