#!/usr/bin/env bash

set -e  # Exit immediately on any error

echo "╔══════════════════════════════════════╗"
echo "║  Laravel API — starting up...        ║"
echo "╚══════════════════════════════════════╝"

# ─── 1. Wait for MySQL ───────────────────────────────────────────────────────
echo "▶ Waiting for MySQL at ${DB_HOST}:${DB_PORT}..."
until nc -z "${DB_HOST:-mysql}" "${DB_PORT:-3306}"; do
    echo "  MySQL is unavailable — retrying in 2s..."
    sleep 2
done
echo "  ✓ MySQL is ready."

# ─── 2. Ensure storage directories exist ─────────────────────────────────────
# These dirs must exist before artisan commands run
mkdir -p storage/app/public/uploads \
         storage/framework/cache/data \
         storage/framework/sessions \
         storage/framework/views \
         storage/logs \
         bootstrap/cache

chmod -R 775 storage bootstrap/cache

# ─── 3. Run migrations ────────────────────────────────────────────────────────
echo "▶ Running database migrations..."
php artisan migrate --force --no-interaction
echo "  ✓ Migrations complete."

# ─── 4. Create storage symlink ────────────────────────────────────────────────
# Links public/storage → storage/app/public so uploaded files are web-accessible.
# The --force flag is safe — it replaces a broken symlink if one exists.
echo "▶ Linking storage..."
php artisan storage:link --force 2>/dev/null || true
echo "  Storage linked."

# ─── 5. Start the HTTP server ────────────────────────────────────────────────
echo "▶ Starting PHP server on 0.0.0.0:8080..."
echo "  API available at http://localhost:8080/api"
exec php -S 0.0.0.0:8080 -t public public/index.php
