#!/usr/bin/env bash
# diePerspektive.apk ni yig'adi (Gradle'siz: aapt2 + javac + d8). Kerak: ANDROID_HOME (platforms/android-36, build-tools 36+), JDK 17+.
# Chiqadi: out/unsigned.apk (imzolanmagan, chiqarish uchun) va out/debug.apk (sinov kaliti bilan, emulator uchun).
set -euo pipefail
cd "$(dirname "$0")"
VC=${VC:-$(cat version | cut -d' ' -f1)}; VN=${VN:-$(cat version | cut -d' ' -f2)}
BT=$(ls -d "$ANDROID_HOME"/build-tools/36.* | sort -V | tail -1); JAR=$ANDROID_HOME/platforms/android-36/android.jar
rm -rf out && mkdir -p out/cls out/dex
"$BT/aapt2" compile --dir res -o out/res.zip
link() { "$BT/aapt2" link -I "$JAR" --manifest "$1" --java out/gen --min-sdk-version 24 --target-sdk-version 36 --version-code "$VC" --version-name "$VN" -o "$2" ${3:-} out/res.zip; }
link AndroidManifest.xml out/base.apk
javac -Xlint:deprecation -Xlint:-options -Xlint:-deprecation -source 11 -target 11 -encoding UTF-8 -classpath "$JAR" -d out/cls $(find src out/gen -name '*.java')
"$BT/d8" --release --lib "$JAR" --min-api 24 --output out/dex $(find out/cls -name '*.class')
(cd out/dex && zip -q ../base.apk classes.dex)
"$BT/zipalign" -f -p 4 out/base.apk out/unsigned.apk
# sinov yig'masi: debuggable, http (localhost) ga ruxsat
sed 's/usesCleartextTraffic="false"/usesCleartextTraffic="true"/' AndroidManifest.xml > out/debug.xml
link out/debug.xml out/d.apk --debug-mode; (cd out/dex && zip -q ../d.apk classes.dex); "$BT/zipalign" -f -p 4 out/d.apk out/d2.apk
keytool -genkeypair -keystore out/test.jks -storepass android -keypass android -alias t -keyalg RSA -keysize 2048 -validity 9999 -dname CN=test 2>/dev/null
"$BT/apksigner" sign --ks out/test.jks --ks-pass pass:android --out out/debug.apk out/d2.apk
"$BT/apksigner" sign --ks out/test.jks --ks-pass pass:android --out out/release-test.apk out/unsigned.apk
rm -f out/base.apk out/d.apk out/d2.apk out/res.zip; ls -la out/*.apk; "$BT/aapt2" dump badging out/unsigned.apk | head -20
