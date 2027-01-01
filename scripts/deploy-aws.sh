#!/bin/bash
# Builds the site and publishes it to S3 and CloudFront: ./scripts/deploy-aws.sh
# Sign in first: aws login --profile personal --region ap-south-1
set -euo pipefail
export AWS_REGION=ap-south-1 AWS_PAGER=""
# GitHub Actions signs in with its own role, so the local profile is only used outside it.
if [ -z "${GITHUB_ACTIONS:-}" ]; then export AWS_PROFILE=personal; fi
ACCOUNT=975050097643
BUCKET=sknt.in-site-origin
DISTRIBUTION=ESWSNCULAF6KB
SITE=https://sknt.in

cd "$(dirname "$0")/.."
if [ "$(aws sts get-caller-identity --query Account --output text)" != "$ACCOUNT" ]; then
  echo "Not signed in to AWS account $ACCOUNT." >&2
  exit 1
fi

pnpm run build
# Link previews need a full image address.
sed -i.bak "s#content=\"/og.png\"#content=\"$SITE/og.png\"#" dist/index.html && rm dist/index.html.bak

# Hashed files first and index.html last, so visitors never get a page whose files are missing.
aws s3 sync dist/assets "s3://$BUCKET/assets" --only-show-errors --cache-control "public,max-age=31536000,immutable"
aws s3 sync dist "s3://$BUCKET" --only-show-errors --exclude "assets/*" --exclude "index.html" --exclude "*.DS_Store" --cache-control "public,max-age=3600"
aws s3 cp dist/index.html "s3://$BUCKET/index.html" --only-show-errors --cache-control "no-cache"
aws cloudfront create-invalidation --distribution-id "$DISTRIBUTION" --paths "/*" --query Invalidation.Status --output text
echo "Published to $SITE"
