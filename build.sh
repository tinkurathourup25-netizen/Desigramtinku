#!/usr/bin/env bash
#
# DesiGram — release APK build.
#
#   ./build.sh                 release APK
#   ./build.sh --split         one APK per CPU (smaller download)
#
# Build-time values can be overridden with dart_defines.json (copy it from
# dart_defines.example.json) or by exporting the variables below.
set -euo pipefail

cd "$(dirname "$0")"

APPWRITE_ENDPOINT="${APPWRITE_ENDPOINT:-https://fra.cloud.appwrite.io/v1}"
APPWRITE_PROJECT_ID="${APPWRITE_PROJECT_ID:-6b0d56180010c4b7ac87}"
APPWRITE_DATABASE_ID="${APPWRITE_DATABASE_ID:-6b0d61420016465acf07}"
APPWRITE_BUCKET_ID="${APPWRITE_BUCKET_ID:-6b0dd6d500130633e845}"
AI_PROXY_FUNCTION_ID="${AI_PROXY_FUNCTION_ID:-6b1faece00226a6affbc}"
AGORA_APP_ID="${AGORA_APP_ID:-}"

if ! command -v flutter >/dev/null 2>&1; then
  echo "flutter not found. Install Flutter 3.50.x and add it to PATH." >&2
  exit 1
fi

if [ -z "$AGORA_APP_ID" ]; then
  echo "Note: AGORA_APP_ID is empty, so calls and live will show 'setup needed'."
fi

echo "==> flutter pub get"
flutter pub get

echo "==> flutter analyze"
flutter analyze || echo "analyze reported issues; continuing"

echo "==> flutter build apk"
if [ "${1:-}" = "--split" ]; then
  flutter build apk --release --split-per-abi \
    --dart-define=APPWRITE_ENDPOINT="$APPWRITE_ENDPOINT" \
    --dart-define=APPWRITE_PROJECT_ID="$APPWRITE_PROJECT_ID" \
    --dart-define=APPWRITE_DATABASE_ID="$APPWRITE_DATABASE_ID" \
    --dart-define=APPWRITE_BUCKET_ID="$APPWRITE_BUCKET_ID" \
    --dart-define=AI_PROXY_FUNCTION_ID="$AI_PROXY_FUNCTION_ID" \
    --dart-define=AGORA_APP_ID="$AGORA_APP_ID"
else
  flutter build apk --release \
    --dart-define=APPWRITE_ENDPOINT="$APPWRITE_ENDPOINT" \
    --dart-define=APPWRITE_PROJECT_ID="$APPWRITE_PROJECT_ID" \
    --dart-define=APPWRITE_DATABASE_ID="$APPWRITE_DATABASE_ID" \
    --dart-define=APPWRITE_BUCKET_ID="$APPWRITE_BUCKET_ID" \
    --dart-define=AI_PROXY_FUNCTION_ID="$AI_PROXY_FUNCTION_ID" \
    --dart-define=AGORA_APP_ID="$AGORA_APP_ID"
fi

echo
echo "Done. APK:"
ls -lh build/app/outputs/flutter-apk/*.apk 2>/dev/null || true
