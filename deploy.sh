#!/usr/bin/env bash
# Deploy the trivia-api worker to mccarrison.me/trivia (production).
#
# Safety: only deploys from main branch.

set -euo pipefail

cd "$(dirname "$0")"

branch=$(git rev-parse --abbrev-ref HEAD)

if [ "$branch" != "main" ]; then
  echo "ERROR: refusing to deploy prod from branch '$branch'."
  echo "Switch to main first."
  exit 1
fi

echo "Deploying trivia-api from main..."
cd worker
npx wrangler deploy
echo
echo "Done. Live at https://mccarrison.me/trivia/"
