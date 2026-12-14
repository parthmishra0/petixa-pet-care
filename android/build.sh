#!/usr/bin/env bash
# Builds the Petixa Android app (APK) without Gradle, using Ubuntu's Android SDK packages:
#   apt-get install android-sdk-platform-23 android-sdk-build-tools aapt apksigner zipalign dalvik-exchange
# Usage: android/build.sh <keystore.p12> <password-file> <out.apk> [versionCode] [versionName]
# The signing key is NOT in this repo. Every update must be signed with the same key.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
KS="$1"; PWF="$2"; OUT="$3"; VC="${4:-1}"; VN="${5:-1.0}"
SDK=/usr/lib/android-sdk
BT="$SDK/build-tools/debian"
JAR="$SDK/platforms/android-23/android.jar"
W="$(mktemp -d)"; trap 'rm -rf "$W"' EXIT
mkdir -p "$W/res" "$W/gen" "$W/classes" "$W/dex"

aapt2 compile --dir "$HERE/res" -o "$W/res.zip"
aapt2 link -o "$W/base.apk" -I "$JAR" --manifest "$HERE/AndroidManifest.xml" \
  --min-sdk-version 21 --target-sdk-version 35 --version-code "$VC" --version-name "$VN" \
  --java "$W/gen" --auto-add-overlay "$W/res.zip"
for f in "$HERE"/aidl/android/support/customtabs/*.aidl; do
  aidl -I"$HERE/aidl" -p"$SDK/platforms/android-23/framework.aidl" -o"$W/gen" "$f"
done
javac -source 8 -target 8 -nowarn -Xlint:-options -bootclasspath "$JAR" -d "$W/classes" \
  $(find "$HERE/src" "$W/gen" -name '*.java')
"$BT/dx" --dex --min-sdk-version=21 --output="$W/dex/classes.dex" "$W/classes"
cp "$W/base.apk" "$W/unsigned.apk"
(cd "$W/dex" && zip -q -X "$W/unsigned.apk" classes.dex)
zipalign -f -p 4 "$W/unsigned.apk" "$W/aligned.apk"
apksigner sign --ks "$KS" --ks-pass "file:$PWF" --ks-key-alias petixa \
  --v1-signing-enabled true --v2-signing-enabled true --v3-signing-enabled true \
  --min-sdk-version 21 --out "$OUT" "$W/aligned.apk"
apksigner verify --print-certs "$OUT" | grep -i 'SHA-256'
echo "Built $OUT"
