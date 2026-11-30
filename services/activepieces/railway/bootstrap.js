// Creates the first (platform admin) account through Activepieces' own sign-up API
// on 127.0.0.1 before the public domain is routed (MIT, this template).
// Later deploys: the platform exists, so sign-up for a non-invited e-mail is refused - harmless.
const crypto = require('crypto')
const log = (m) => console.log(`ap-bootstrap: ${m}`)
const port = process.env.AP_PORT || '80'
const base = `http://127.0.0.1:${port}/api/v1`
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

let email = (process.env.AP_ADMIN_EMAIL || '').trim().toLowerCase()
if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { log(`AP_ADMIN_EMAIL '${email}' is not valid, using admin@example.com`); email = 'admin@example.com' }
let password = process.env.AP_ADMIN_PASSWORD || ''
if (password.length < 8 || password.length > 64) {
  log(`WARNING AP_ADMIN_PASSWORD must be 8-64 characters (got ${password.length}); a new admin gets a random password nobody knows. Fix: set AP_ADMIN_PASSWORD and redeploy on a fresh database.`)
  password = crypto.randomBytes(24).toString('base64url')
}

async function main() {
  for (let i = 0; i < 180; i++) {
    try { const r = await fetch(`${base}/health`); if (r.ok) break } catch {}
    if (i === 179) { log('app did not become healthy in 15 minutes'); process.exit(1) }
    await sleep(5000)
  }
  const body = { email, password, firstName: 'Admin', lastName: 'User', trackEvents: false, newsLetter: false }
  const r = await fetch(`${base}/authentication/sign-up`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
  const text = await r.text()
  if (r.ok) log(`platform admin ${email} created`)
  else log(`sign-up answered ${r.status} (expected once the platform exists): ${text.replace(/[\s]+/g, ' ').slice(0, 160)}`)
  // Ready only when an account exists, so the public sign-up page is never the first visitor's.
  const flags = await (await fetch(`${base}/flags`)).json()
  if (flags.USER_CREATED === true) { log('an admin account exists; serving'); return }
  log('no account exists after sign-up; not marking ready'); process.exit(1)
}
main().catch((e) => { log(`failed: ${e.message}`); process.exit(1) })
