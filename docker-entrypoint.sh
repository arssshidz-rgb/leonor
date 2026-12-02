#!/bin/sh
# 👑 LEONORBET (لئونوربت) — Production entrypoint for Railway / Docker
# 1) waits for PostgreSQL  2) applies Prisma schema  3) seeds demo data (idempotent)  4) starts the app
set -e

echo "👑 LEONORBET (لئونوربت) container boot starting..."

# ---------- 1) Wait for the database and push the schema ----------
if [ -n "$DATABASE_URL" ]; then
  attempt=1
  max_attempts="${DB_PUSH_MAX_ATTEMPTS:-12}"
  until npx prisma db push --skip-generate; do
    if [ "$attempt" -ge "$max_attempts" ]; then
      echo "❌ Could not reach PostgreSQL / push schema after ${max_attempts} attempts."
      echo "   Check that DATABASE_URL is set to the Railway PostgreSQL service variable."
      exit 1
    fi
    echo "⏳ Database not ready yet (attempt ${attempt}/${max_attempts}) — retrying in 5s..."
    attempt=$((attempt + 1))
    sleep 5
  done
  echo "✅ Prisma schema is in sync."

  # ---------- 2) Seed demo data (idempotent — safe on every deploy) ----------
  if [ "${SEED_ON_START:-true}" = "true" ]; then
    echo "🌱 Seeding demo data (idempotent)..."
    npx tsx prisma/seed.ts || echo "⚠️  Seed skipped/failed (non-fatal) — data may already exist."
  fi
else
  echo "⚠️  DATABASE_URL is not set — skipping schema push and seed."
fi

# ---------- 3) Start the Next.js + WebSocket server ----------
export HOSTNAME="${HOSTNAME:-0.0.0.0}"
export PORT="${PORT:-3000}"
echo "🚀 Starting LEONORBET on ${HOSTNAME}:${PORT}"
exec npm run start
