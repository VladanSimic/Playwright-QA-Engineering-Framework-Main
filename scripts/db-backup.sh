#!/usr/bin/env bash
set -euo pipefail
mkdir -p backups
FILE="backups/conduit-$(date +%Y%m%d-%H%M%S).sql"
docker exec conduit-postgres pg_dump -U conduit conduit > "$FILE"
cp "$FILE" backups/latest.sql
echo "Created backup: $FILE"
