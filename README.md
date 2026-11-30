# Deploy and Host Activepieces with Railway

Activepieces is an open-source automation platform, a self-hosted alternative to Zapier and Make. Build flows from triggers and actions across 400+ apps, add code steps, AI agents and MCP tools, and run them on your own infrastructure. This template deploys the app, a separate flow worker, Postgres and Redis, with the admin account created for you.

## About Hosting Activepieces

Activepieces (MIT community edition) has a visual flow builder with branches, loops, approvals, delays, webhooks, schedules and TypeScript code steps; integrations are "pieces" for Slack, Google Workspace, HubSpot, OpenAI, Notion, Stripe and hundreds more. Self-hosting keeps connections, credentials and run data in your own database with no task limits. On Railway, the app service serves the UI and API and queues runs in Redis; the worker service executes flows and caches downloaded pieces on its own volume. Postgres stores flows, connections (encrypted) and run history.

## Common Use Cases

- Sync leads, tickets and orders between SaaS tools without per-task fees
- Webhook-driven back-office automations and approvals
- AI agents and LLM workflows with tool calls, and an MCP server for your AI clients
- Scheduled reports, data clean-up and notification flows

## Dependencies for Activepieces Hosting

- Activepieces 0.94.0 (official image, pinned by digest)
- PostgreSQL 18 (Railway Postgres)
- Redis 8.2 (job queue)

### Deployment Dependencies

- Documentation: https://www.activepieces.com/docs
- Environment variables: https://www.activepieces.com/docs/install/configuration/environment-variables
- Source: https://github.com/activepieces/activepieces
- Pieces catalogue: https://www.activepieces.com/pieces

### Implementation Details

| Service | What it does | Public |
|---|---|---|
| Activepieces | Web UI, API, webhooks, scheduler (port 80) | Yes |
| Worker | Executes flow runs from the Redis queue; piece cache on a volume | No (private `/healthz`) |
| Postgres | Flows, encrypted connections, run history | No |
| Redis | Job queue and locks | No |

**First login:** open the Activepieces domain and sign in with `AP_ADMIN_EMAIL` and `AP_ADMIN_PASSWORD` from the Activepieces service variables (the password is generated). The account is created through Activepieces' own sign-up API before Railway sends traffic to the app, so the first-visitor sign-up page is never public. Further users join by invitation (Platform Admin > Users); invitation e-mails need SMTP (`AP_SMTP_*`, Railway Pro), otherwise copy the invitation link.

**Code steps:** Railway does not allow the privileged isolate sandbox, so flows run with `AP_EXECUTION_MODE=UNSANDBOXED`. Only give flow-building rights to people you trust.

**Webhooks:** flows get URLs like `https://{your-domain}/api/v1/webhooks/{flow-id}`. `AP_FRONTEND_URL` must match the public domain (update it after adding a custom domain).

**Scaling:** add replicas of the Worker service or raise `AP_WORKER_CONCURRENCY`. Keep one Activepieces app replica unless you also move file storage to S3.

**Upgrades:** both app and worker build from `services/activepieces/Dockerfile` (`AP_IMAGE`); change the tag and digest once and redeploy both. Migrations run on app start. Keep `AP_ENCRYPTION_KEY` unchanged, or stored connections become unreadable.

### Why Deploy Activepieces on Railway?

Railway runs the Activepieces app, worker, Postgres and Redis as one private project with HTTPS, persistent volumes and easy horizontal scaling of workers. You get a production-shaped automation platform with your admin account ready in minutes, without per-task pricing.
