# Multi-stage Dockerfile for the Next.js app
# Uses Node 24 (slim).

## Builder stage
FROM node:24-slim AS builder
WORKDIR /app

# Install dependencies (includes dev deps required for build)
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

# Copy source and build
COPY . .
RUN npm run build

## Runner stage
FROM node:24-slim AS runner
WORKDIR /app
ENV NODE_ENV=production

# Copy only what we need to run the app
COPY --from=builder --chown=node:node /app/package.json ./package.json
COPY --from=builder --chown=node:node /app/next.config.js ./next.config.js
COPY --from=builder --chown=node:node /app/.next ./.next
COPY --from=builder --chown=node:node /app/public ./public
COPY --from=builder --chown=node:node /app/node_modules ./node_modules
COPY --from=builder --chown=node:node /app/package-lock.json ./package-lock.json

# Remove dev dependencies to slim image
RUN npm prune --omit=dev --silent

# Run as a non-root user
USER node

EXPOSE 3000

# Use the start script from package.json (next start)
CMD ["npm", "run", "start"]
