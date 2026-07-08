#!/usr/bin/env bash
set -euo pipefail
FILE="${1:-backups/latest.sql}"
if [ ! -f "$FILE" ]; then
  echo "Backup file not found: $FILE" >&2
  exit 1
fi
cat "$FILE" | docker exec -i conduit-postgres psql -U conduit conduit
echo "Restored backup: $FILE"
