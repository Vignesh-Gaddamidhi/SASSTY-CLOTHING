# Stage 1: Base image with pnpm enabled
FROM node:20-alpine AS base
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable

# Stage 2: Install dependencies
FROM base AS deps
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/api/package.json ./apps/api/
RUN pnpm --filter ./apps/api install --frozen-lockfile

# Stage 3: Build TypeScript source to JavaScript
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/apps/api/node_modules ./apps/api/node_modules
COPY . .
RUN pnpm --filter ./apps/api build

# Stage 4: Production Minimal Runner
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=4001

# Non-root security user creation
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 expressjs

COPY --from=builder --chown=expressjs:nodejs /app/apps/api/dist ./dist
COPY --from=builder --chown=expressjs:nodejs /app/apps/api/node_modules ./node_modules
COPY --from=builder --chown=expressjs:nodejs /app/apps/api/package.json ./package.json

USER expressjs

EXPOSE 4001

CMD ["node", "dist/index.js"]