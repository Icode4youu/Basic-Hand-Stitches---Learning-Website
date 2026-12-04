#!/usr/bin/env bash
# Builds stitchquest.apk — a minimal WebView wrapper for the StitchQuest site.
#
# Requires: Android SDK (ANDROID_HOME or ~/Android/Sdk) and ECJ jar at /tmp/ecj.jar.
#   ECJ: https://repo1.maven.org/maven2/org/eclipse/jdt/ecj/3.41.0/ecj-3.41.0.jar
#
# Usage:  ./build-apk.sh
# Output: ../public/stitchquest.apk  (served as a static download by the site)
set -euo pipefail

ANDROID_SDK="${ANDROID_HOME:-$HOME/Android/Sdk}"
BUILD_TOOLS="$ANDROID_SDK/build-tools/34.0.0"
PLATFORM_JAR="$ANDROID_SDK/platforms/android-34/android.jar"
ECJ_JAR="${ECJ_JAR:-/tmp/ecj.jar}"
KEYSTORE="$(dirname "$0")/stitchquest.keystore"

SRC="$(dirname "$0")/src"
RES="$(dirname "$0")/res"
MANIFEST="$(dirname "$0")/AndroidManifest.xml"
BUILD="$(dirname "$0")/build"
OUT="$(dirname "$0")/../public/stitchquest.apk"

for tool in aapt2 d8 zipalign apksigner; do
    [ -x "$BUILD_TOOLS/$tool" ] || { echo "Missing $BUILD_TOOLS/$tool"; exit 1; }
done
[ -f "$PLATFORM_JAR" ] || { echo "Missing $PLATFORM_JAR"; exit 1; }
[ -f "$ECJ_JAR" ] || { echo "Missing ECJ jar ($ECJ_JAR). Download from https://repo1.maven.org/maven2/org/eclipse/jdt/ecj/"; exit 1; }

rm -rf "$BUILD"
mkdir -p "$BUILD/classes" "$BUILD/dex"

echo "[1/6] Compiling resources..."
"$BUILD_TOOLS/aapt2" compile --dir "$RES" -o "$BUILD/res.zip"

echo "[2/6] Linking base APK..."
"$BUILD_TOOLS/aapt2" link -o "$BUILD/unsigned.apk" \
    -I "$PLATFORM_JAR" \
    --manifest "$MANIFEST" \
    --min-sdk-version 24 \
    --target-sdk-version 29 \
    "$BUILD/res.zip"

echo "[3/6] Compiling Java..."
find "$SRC" -name '*.java' > "$BUILD/sources.txt"
java -jar "$ECJ_JAR" -8 -nowarn -cp "$PLATFORM_JAR" -d "$BUILD/classes" @"$BUILD/sources.txt"

echo "[4/6] Dexing..."
"$BUILD_TOOLS/d8" --lib "$PLATFORM_JAR" --min-api 24 \
    --output "$BUILD/dex" $(find "$BUILD/classes" -name '*.class')

zip -j -q "$BUILD/unsigned.apk" "$BUILD/dex/classes.dex"

echo "[5/6] Aligning..."
"$BUILD_TOOLS/zipalign" -f 4 "$BUILD/unsigned.apk" "$BUILD/aligned.apk"

if [ ! -f "$KEYSTORE" ]; then
    echo "    Generating signing key..."
    keytool -genkeypair -v -keystore "$KEYSTORE" -alias stitchquest \
        -keyalg RSA -keysize 2048 -validity 10950 \
        -storepass stitchquest -keypass stitchquest \
        -dname "CN=StitchQuest, OU=Learning, O=StitchQuest, C=PH" >/dev/null 2>&1
fi

echo "[6/6] Signing..."
"$BUILD_TOOLS/apksigner" sign \
    --ks "$KEYSTORE" --ks-pass pass:stitchquest --key-pass pass:stitchquest \
    --out "$OUT" "$BUILD/aligned.apk"

"$BUILD_TOOLS/apksigner" verify --print-certs "$OUT" >/dev/null
echo "Done: $OUT"
