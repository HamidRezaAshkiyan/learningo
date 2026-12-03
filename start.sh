#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

if [ ! -d node_modules ]; then
  echo "Installing dependencies..."
  npm install
fi

echo "Starting Learningo API (http://localhost:3001) and Web App (http://localhost:5173)..."
npm run dev
