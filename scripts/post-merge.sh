#!/bin/bash
set -e
pnpm install --frozen-lockfile
# NOTE: All application tables are created via raw SQL in the API server routes
# (CREATE TABLE IF NOT EXISTS pattern). Do NOT run `pnpm --filter db push` here —
# Drizzle only knows about the small shared schema in lib/db and will attempt to
# drop all app tables, causing data loss.
