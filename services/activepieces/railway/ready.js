// Private readiness endpoint on $PORT for Railway's healthcheck (MIT, this template).
// 200 only after the admin bootstrap finished and the app answers /api/v1/health,
// so Railway routes the public domain (port AP_PORT) to a configured instance only.
const http = require('http'), fs = require('fs')
const appPort = process.env.AP_PORT || '80'
http.createServer((req, res) => {
  if (!fs.existsSync('/tmp/ap-ready')) { res.writeHead(503); return res.end('bootstrapping') }
  http.get({ host: '127.0.0.1', port: appPort, path: '/api/v1/health', timeout: 5000 }, (r) => {
    r.resume(); res.writeHead(r.statusCode === 200 ? 200 : 503); res.end(String(r.statusCode))
  }).on('error', () => { res.writeHead(503); res.end('app down') })
}).listen(Number(process.env.PORT || 8081), '::')
