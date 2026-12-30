#!/bin/bash
set -e
cd "$(dirname "$0")"

[ -d node_modules ] || npm ci

echo "🧹 Cleaning old build..."
rm -rf dist

echo "🔨 Building Forever Funeral Pet..."
npm run build

echo "📦 Zipping dist/ contents → forever-deploy.zip (files at zip root)"
rm -f forever-deploy.zip
(cd dist && zip -r -X ../forever-deploy.zip . -x '.DS_Store' '*/.DS_Store')

echo "✅ Done! forever-deploy.zip is in the project directory."
