# Alpacode Hosting — hosting.alpacode.it (sites/hosting/), the second
# compartment of the house. Built from the repo root (it shares the
# lockfile and shared/) by the same `docker compose up -d --build` as
# the others. A Node server: the pages are prerendered, the request
# form runs on demand.

# ---------- build ----------
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
# Public, build-time: canonical URLs, the doors between the
# compartments, the booking link, analytics.
ARG HOSTING_SITE="https://hosting.alpacode.it"
ARG PUBLIC_HOUSE_ORIGIN="https://alpacode.it"
ARG PUBLIC_STUDIO_ORIGIN="https://studio.alpacode.it"
ARG PUBLIC_HOSTING_ORIGIN="https://hosting.alpacode.it"
ARG PUBLIC_CALCOM_LINK="https://cal.eu/alpacode/30min"
ARG PUBLIC_UMAMI_SRC=""
ARG PUBLIC_UMAMI_HOSTING_ID=""
ENV HOSTING_SITE=$HOSTING_SITE \
    PUBLIC_HOUSE_ORIGIN=$PUBLIC_HOUSE_ORIGIN \
    PUBLIC_STUDIO_ORIGIN=$PUBLIC_STUDIO_ORIGIN \
    PUBLIC_HOSTING_ORIGIN=$PUBLIC_HOSTING_ORIGIN \
    PUBLIC_CALCOM_LINK=$PUBLIC_CALCOM_LINK \
    PUBLIC_UMAMI_SRC=$PUBLIC_UMAMI_SRC \
    PUBLIC_UMAMI_HOSTING_ID=$PUBLIC_UMAMI_HOSTING_ID
COPY . .
RUN npm run hosting:build

# ---------- runtime ----------
FROM node:22-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=4321
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY --from=build /app/sites/hosting/dist ./dist
# The outbox lives here (docker-compose mounts the hosting-data volume):
# requests kept while the mail is down (shared/server/outbox.ts).
RUN mkdir -p /app/data && chown node:node /app/data
EXPOSE 4321
USER node
CMD ["node", "./dist/server/entry.mjs"]
