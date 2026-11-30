# Activepieces for Railway: the official image pinned by digest, plus start
# wrappers. The app wrapper creates the platform admin through Activepieces' own
# sign-up API on a private port before Railway routes the public domain to it;
# the worker wrapper adds a private /healthz for Railway's healthcheck.
ARG AP_IMAGE=activepieces/activepieces:0.94.0@sha256:be0ff0426f5fa81e4c60d2ee8cef17bed2d5d053726b001949b4e5cd02c96f45
FROM ${AP_IMAGE}

COPY --chmod=0755 railway/ /usr/src/app/railway/

ENTRYPOINT ["tini", "--"]
CMD ["/usr/src/app/railway/app.sh"]
