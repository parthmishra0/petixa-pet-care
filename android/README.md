# Petixa Android app

A small Android app (`com.petixa.app`) that opens https://petixa.in full screen in the phone's
Chrome, as a Trusted Web Activity. Everything (sign-in, Google sign-in, requests, the pet game)
is the website itself, so site changes show in the app with no new APK.

- Chrome hides its address bar only when https://petixa.in/.well-known/assetlinks.json lists
  this package and the SHA-256 of the signing key (public/.well-known/assetlinks.json).
- The APK people download is public/downloads/petixa.apk; the /app page links to it
  (version and size in src/lib/app.ts).

## Build

    sudo apt-get install android-sdk-platform-23 android-sdk-build-tools aapt apksigner zipalign dalvik-exchange
    android/build.sh <keystore.p12> <password-file> public/downloads/petixa.apk <versionCode> <versionName>

Raise versionCode for every update. The signing key is kept outside this repo; an update must
be signed with the same key or phones refuse to install it over the old app.
