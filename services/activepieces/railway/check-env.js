// Warns about values Activepieces would reject at start (MIT, this template). Never prints secrets.
const key = process.env.AP_ENCRYPTION_KEY || ''
if (!/^[0-9a-fA-F]{32}$/.test(key)) console.log('ap-start: WARNING AP_ENCRYPTION_KEY must be 32 hex characters; Activepieces will not start. Set it on the Activepieces service and on the Worker.')
if ((process.env.AP_JWT_SECRET || '').length < 32) console.log('ap-start: WARNING AP_JWT_SECRET is shorter than 32 characters.')
