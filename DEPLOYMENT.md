# LEONORBET (لئونوربت) — Production Deployment Guide

## 1. Docker Compose Deployment (Recommended)

LEONORBET ships with a multi-stage `Dockerfile` and full `docker-compose.yml` provisioning **PostgreSQL 16**, **Redis 7**, and the **Next.js + WebSocket Custom Server**.

```bash
# 1. Configure environment secrets
cp .env.example .env
# Edit APP_SECRET with a 64-character hex string:
# openssl rand -hex 32

# 2. Launch complete stack
docker compose up -d --build

# 3. Verify health endpoint
curl http://localhost:3000/api/health
```

## 2. Reverse Proxy & WebSocket Configuration (Nginx)

Because LEONORBET serves both Next.js HTTP traffic and live WebSocket updates on `/api/ws` via port `3000`, configure Nginx to forward WebSocket upgrades:

```nginx
location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}
```

## 3. External Authorized Sports API Integration

By default, LEONORBET runs its clearly labeled `SimulatedRoyalFeedProvider` (`SPORTS_API_PROVIDER="SIMULATED"`). To connect licensed providers (API-Sports, Sportradar, PandaScore):

1. Set `SPORTS_API_PROVIDER`, `SPORTS_API_KEY`, and `SPORTS_API_BASE_URL` in `.env`, OR
2. Configure adapters directly in `/admin` → **Sports APIs**.
3. If an external provider becomes unreachable, LEONORBET automatically falls back to the labeled Simulated Royal Engine without downtime.

## 4. Database Backups & Operations

- **Automated CLI Backup**:
  ```bash
  pg_dump "$DATABASE_URL" -Fc -f "leonorbet_$(date +%F).dump"
  ```
- **Admin UI JSON Snapshot**:
  Navigate to `/admin` → **Database Tools** → **Export JSON Backup Snapshot** (automatically recorded in `AuditLog`).

## 5. Production Security Checklist

- [ ] Replace `APP_SECRET` with a unique 256-bit secret.
- [ ] Enforce TLS/HTTPS and set `FORCE_SECURE_COOKIE="true"`.
- [ ] Change default seeded admin password (`admin@leonorbet.com`) immediately and enable TOTP 2FA in `/settings`.
- [ ] Verify `/api/health` returns `status: "ok"` with both PostgreSQL and Redis connected.
