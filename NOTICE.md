# Notice

This repository is a Railway template package for Activepieces. It contains configuration and small wrapper scripts written for this template (MIT-licensed); it does not contain Activepieces source code.

| Component | License | Used as |
|---|---|---|
| Activepieces 0.94.0 | MIT (community edition); code under `packages/ee` and `packages/server/api/src/app/ee` uses the Activepieces commercial license and needs a key | Official image `activepieces/activepieces:0.94.0@sha256:be0ff042…`, extended with our wrappers |
| PostgreSQL 18 | PostgreSQL License | `ghcr.io/railwayapp-templates/postgres-ssl:18.6` (Railway) |
| Redis 8.2 | RSALv2 / SSPLv1 / AGPLv3 | `redis:8.2.11` (official image, unmodified) |

## Our own code

- `services/activepieces/railway/app.sh`, `ready.js`, `bootstrap.js`, `check-env.js`: start the app, create the first account through `POST /api/v1/authentication/sign-up` on 127.0.0.1, confirm it with the `USER_CREATED` flag and only then report ready on the private healthcheck port, so the public domain never serves an unclaimed instance.
- `services/activepieces/railway/worker.sh`: starts the worker and a private `/healthz` for Railway's healthcheck.

## Upstream files checked (tag 0.94.0)

- `Dockerfile`, `docker-entrypoint.sh`, `docker-compose.yml`, `.env.example`, `packages/server/api/src/app/helper/system/system-props.ts`, `packages/server/worker/src/lib/config/configs.ts`, `packages/server/api/src/app/authentication/authentication.controller.ts`, `authentication.service.ts`, `packages/core/shared/src/lib/core/authentication/dto/sign-up-request.ts`, `packages/server/api/src/app/flags/flag.service.ts`

Activepieces is a trademark of Activepieces Inc. This community template is not affiliated with or endorsed by Activepieces Inc.
