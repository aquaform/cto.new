# syntax=docker/dockerfile:1.6

FROM node:20-bullseye-slim AS builder

ENV PNPM_HOME="/root/.local/share/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable

WORKDIR /app

COPY package.json pnpm-workspace.yaml ./
COPY apps/web/package.json ./apps/web/

RUN pnpm install --filter web --prod=false --no-frozen-lockfile

COPY . .

RUN pnpm --filter web run build

FROM node:20-bullseye-slim AS runner

ENV NODE_ENV="production"
ENV NEXT_TELEMETRY_DISABLED="1"
ENV PORT=3000

WORKDIR /app

COPY --from=builder /app/apps/web/.next/standalone ./
COPY --from=builder /app/apps/web/.next/static ./apps/web/.next/static
COPY --from=builder /app/apps/web/public ./apps/web/public

RUN addgroup --system nextjs && adduser --system --ingroup nextjs nextjs \
  && chown -R nextjs:nextjs /app

USER nextjs

EXPOSE 3000

CMD ["node", "apps/web/server.js"]
