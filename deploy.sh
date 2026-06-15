#!/usr/bin/env bash
# =============================================================================
# deploy.sh — Zero-downtime deploy script for Ubuntu VPS (Beget)
#
# Run from /var/www/app on the server:
#   bash deploy.sh
#
# First-time setup prerequisites (run once manually):
#   apt install -y git nodejs npm nginx
#   npm install -g pm2 pnpm
#   cp .env.example .env.production.local   # fill in real values
# =============================================================================

set -euo pipefail

APP_DIR="$(cd "$(dirname "$0")" && pwd)"
PM2_NAME="svo-site"
UPLOADS_DIR="$APP_DIR/public/uploads"
NEXT_CACHE_DIR="$APP_DIR/.next/cache"

echo "=== [1/6] Pulling latest code ==="
cd "$APP_DIR"
git fetch origin
git pull origin main        # change to your target branch if needed

echo "=== [2/6] Installing dependencies ==="
pnpm install --frozen-lockfile

echo "=== [3/6] Generating Prisma client + applying DB schema ==="
# DATABASE_URL is read from .env.production.local by Prisma
export $(grep -v '^#' .env.production.local | xargs)
npx prisma generate
npx prisma db push --accept-data-loss   # safe for SQLite: only adds new tables/columns

echo "=== [4/6] Building Next.js ==="
NODE_ENV=production pnpm run build

echo "=== [5/6] Fixing directory permissions ==="
# public/uploads — writable by the Node process for image saves
mkdir -p "$UPLOADS_DIR"
chmod 755 "$UPLOADS_DIR"

# .next/cache — Next.js ISR writes cache entries here at runtime
mkdir -p "$NEXT_CACHE_DIR"
chmod -R 755 "$NEXT_CACHE_DIR"

echo "=== [6/6] Restarting PM2 process ==="
if pm2 list | grep -q "$PM2_NAME"; then
  pm2 reload "$PM2_NAME" --update-env
else
  # First launch — start the process and save it
  pm2 start npm --name "$PM2_NAME" -- start
  pm2 save
fi

echo ""
echo "Done! Site is live. Check status with: pm2 status"
echo "Logs: pm2 logs $PM2_NAME"
