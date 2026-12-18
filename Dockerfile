# ---------- build ----------
FROM node:22-alpine AS build
WORKDIR /app

# Install deps against the lockfile for reproducible builds.
COPY package.json package-lock.json ./
RUN npm ci

# Build the Astro site (Node standalone adapter -> dist/server/entry.mjs).
# Public, build-time only: the cal.com booking link gets inlined into the
# prerendered pages.
ARG PUBLIC_CALCOM_LINK="https://cal.eu/alpacode/30min"
# The 15-minute call of the outreach pages; empty: the link above.
ARG PUBLIC_CALCOM_LINK_SHORT=""
ARG PUBLIC_UMAMI_SRC=""
ARG PUBLIC_UMAMI_ID=""
# Where the compartments live: the doors from the house to them.
ARG PUBLIC_HOUSE_ORIGIN="https://alpacode.it"
ARG PUBLIC_STUDIO_ORIGIN="https://studio.alpacode.it"
ARG PUBLIC_HOSTING_ORIGIN="https://hosting.alpacode.it"
ENV PUBLIC_CALCOM_LINK=$PUBLIC_CALCOM_LINK \
    PUBLIC_CALCOM_LINK_SHORT=$PUBLIC_CALCOM_LINK_SHORT \
    PUBLIC_UMAMI_SRC=$PUBLIC_UMAMI_SRC \
    PUBLIC_UMAMI_ID=$PUBLIC_UMAMI_ID \
    PUBLIC_HOUSE_ORIGIN=$PUBLIC_HOUSE_ORIGIN \
    PUBLIC_STUDIO_ORIGIN=$PUBLIC_STUDIO_ORIGIN \
    PUBLIC_HOSTING_ORIGIN=$PUBLIC_HOSTING_ORIGIN
COPY . .
RUN npm run build

# ---------- runtime ----------
FROM node:22-alpine AS runtime
WORKDIR /app

ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=4321

# Production dependencies only (Astro's standalone server resolves a few
# packages from node_modules at runtime).
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

# Built server + prerendered static client.
COPY --from=build /app/dist ./dist

# The referral program's ledger lives here (docker-compose mounts the
# referral-data volume). Owned by the runtime user, so a fresh named volume
# inherits the right permissions.
RUN mkdir -p /app/data && chown node:node /app/data

EXPOSE 4321
USER node
CMD ["node", "./dist/server/entry.mjs"]
