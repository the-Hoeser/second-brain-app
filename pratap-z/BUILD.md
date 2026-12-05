# Build PRATAP Z APK

## Local setup
1. Install Node.js 22 and Android Studio with an Android SDK.
2. From this directory run `npm install`.
3. Run `npx expo install --check` and resolve any SDK version warnings.
4. Run `npx expo run:android` on an emulator or connected device.

## EAS APK
1. Install EAS CLI: `npm install -g eas-cli`.
2. Sign in: `eas login`.
3. Configure the project: `eas build:configure`.
4. Start a preview APK: `eas build --platform android --profile preview`.

The GitHub Actions workflow in `.github/workflows/android-apk.yml` expects an Expo access token in the repository secret `EXPO_TOKEN`. Since the app is nested in this repository, run workflows from the repository root with the working directory set to `pratap-z`, or move the project to its own repository before using that workflow unchanged.

## Current implementation scope
The first scaffold includes the Today checklist, SQLite-backed habit definitions/completions, default time windows, status coloring and a daily reminder foundation. Calendar and analytics screens are placeholders. Native widgets, full-screen intent checks, custom habit editing, real analytics and signed APK validation are not complete yet.
