#!/bin/sh
# App wrapper for Activepieces on Railway (MIT, this template).
log() { echo "ap-start: $*"; }
cd /usr/src/app

case "${AP_PORT:-}" in ""|*[!0-9]*) export AP_PORT=80 ;; esac
case "${PORT:-}" in ""|*[!0-9]*) export PORT=8081 ;; esac
[ "$PORT" = "$AP_PORT" ] && { log "PORT must differ from AP_PORT ($AP_PORT); using 8081"; export PORT=8081; }
export AP_CONTAINER_TYPE=APP
if [ -z "${AP_FRONTEND_URL:-}" ] && [ -n "${RAILWAY_PUBLIC_DOMAIN:-}" ]; then export AP_FRONTEND_URL="https://${RAILWAY_PUBLIC_DOMAIN}"; fi
node railway/check-env.js || log "WARNING environment check failed (see above)"

rm -f /tmp/ap-ready
node railway/ready.js &
/usr/src/app/docker-entrypoint.sh &
APP=$!
trap 'kill -TERM $APP 2>/dev/null; wait $APP; exit 0' TERM INT

node railway/bootstrap.js && touch /tmp/ap-ready
wait $APP
