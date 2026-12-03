# MSC Service Android build

This repository currently contains a static bilingual customer PWA. The Capacitor setup wraps the existing customer website as an Android application without replacing the web booking backend.

## App identity

- App name: MSC Service
- Android application ID: com.mahalakshmi.servicecentre
- Customer entry page: customer.html
- Admin dashboard: admin.html (not the Play Store customer app)

## Test APK

The GitHub Actions workflow `.github/workflows/android-build.yml` builds a debug APK when manually triggered or when code is pushed to the configured branches. Download the `msc-service-debug-apk` artifact from the workflow run. A debug APK is for internal testing only and is not suitable for Play Store publishing.

## Play Store release

A Play Store release needs a signed Android App Bundle (AAB), a privately-held upload keystore, Play Console registration, app listing details, privacy policy, and completion of Google's app and developer verification requirements. Never commit a keystore or passwords to this repository. Release signing should be configured only through protected GitHub Actions secrets after the owner has created and securely backed up their keystore.

## Important

The Android wrapper does not itself add WhatsApp/SMS automation. That requires an approved WhatsApp Business Platform integration or an SMS provider, server-side credentials, and an event handler triggered after a successful booking insert. Do not put provider secrets in browser code.
