#!/bin/sh
# Worker wrapper for Activepieces on Railway (MIT, this template): private /healthz on $PORT.
cd /usr/src/app
case "${PORT:-}" in ""|*[!0-9]*) export PORT=8081 ;; esac
export AP_CONTAINER_TYPE=WORKER
/usr/src/app/docker-entrypoint.sh &
W=$!
node -e "require('http').createServer((q,s)=>{s.writeHead(200);s.end('ok')}).listen(Number(process.env.PORT),'::')" &
H=$!
trap 'kill -TERM $W 2>/dev/null; wait $W; kill $H 2>/dev/null; exit 0' TERM INT
wait $W
code=$?
kill $H 2>/dev/null
exit $code
