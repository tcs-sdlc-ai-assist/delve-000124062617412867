# ---- Stage 1: Builder ----
FROM node:20-alpine AS builder

WORKDIR /app

# Copy root workspace manifest and lockfile (if present)
COPY package.json ./
COPY package-lock.json* ./

# Copy workspace package.json files so npm can resolve workspaces
COPY packages/engine/package.json ./packages/engine/package.json
COPY packages/server/package.json ./packages/server/package.json

# Install all workspace dependencies
RUN npm install

# Copy tsconfig base (needed by both engine and server builds)
COPY tsconfig.base.json ./

# Copy engine source and build it first (server depends on @delve/engine)
COPY packages/engine/ ./packages/engine/
RUN npm -w @delve/engine run build

# Copy server source (including prisma schema) and build
COPY packages/server/ ./packages/server/
RUN npx -w @delve/server prisma generate
RUN npm -w @delve/server run build

# ---- Stage 2: Runner ----
FROM node:20-alpine AS runner

WORKDIR /app

# Use non-root user for security
USER node

# Copy root package.json for workspace resolution
COPY --from=builder --chown=node:node /app/package.json ./

# Copy workspace package.json files
COPY --from=builder --chown=node:node /app/packages/engine/package.json ./packages/engine/package.json
COPY --from=builder --chown=node:node /app/packages/server/package.json ./packages/server/package.json

# Copy installed node_modules
COPY --from=builder --chown=node:node /app/node_modules ./node_modules
COPY --from=builder --chown=node:node /app/packages/engine/node_modules* ./packages/engine/node_modules/
COPY --from=builder --chown=node:node /app/packages/server/node_modules* ./packages/server/node_modules/

# Copy built engine dist
COPY --from=builder --chown=node:node /app/packages/engine/dist ./packages/engine/dist

# Copy built server dist
COPY --from=builder --chown=node:node /app/packages/server/dist ./packages/server/dist

# Copy prisma schema and generated client
COPY --from=builder --chown=node:node /app/packages/server/prisma ./packages/server/prisma

EXPOSE 3001

CMD ["node", "packages/server/dist/server.js"]
