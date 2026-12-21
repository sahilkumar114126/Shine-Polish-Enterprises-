#!/bin/bash
# Push Shine & Polish Enterprises project to GitHub
#
# Usage:
#   ./push-to-github.sh <YOUR_GITHUB_PERSONAL_ACCESS_TOKEN>
#
# Example:
#   ./push-to-github.sh ghp_xxxxxxxxxxxxxxxxxxxx

set -e

TOKEN="$1"

if [ -z "$TOKEN" ]; then
  echo "=================================================="
  echo "Shine & Polish Enterprises - GitHub Push Helper"
  echo "=================================================="
  echo "Please provide your GitHub Personal Access Token (PAT):"
  echo "  ./push-to-github.sh <YOUR_GITHUB_TOKEN>"
  echo ""
  echo "To generate a token on GitHub:"
  echo "1. Go to https://github.com/settings/tokens (or Settings -> Developer settings -> Personal access tokens)"
  echo "2. Generate new token (classic) with 'repo' scope"
  echo "3. Run: ./push-to-github.sh YOUR_TOKEN"
  exit 1
fi

echo "Pushing commits to https://github.com/sahilkumar114126/Shine-Polish-Enterprises-.git on branch main..."
git push "https://${TOKEN}@github.com/sahilkumar114126/Shine-Polish-Enterprises-.git" main:main --force

echo "=================================================="
echo "✓ Successfully pushed all project files to GitHub!"
echo "Repository: https://github.com/sahilkumar114126/Shine-Polish-Enterprises-"
echo "You can now import and deploy directly on Vercel!"
echo "=================================================="
