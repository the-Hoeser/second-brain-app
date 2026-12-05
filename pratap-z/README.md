# PRATAP Z

Premium offline-first daily life management for Android.

## Product goals
- Track Essentials, Personal Growth, and Lifestyle habits.
- Apply sensible default time windows by habit type; allow overrides.
- Automatically timestamp check-offs.
- Mark overdue incomplete habits clearly without shaming the user.
- Calendar history and advanced weekly/monthly analytics.
- Local-first SQLite storage; no account or cloud required.
- Smart, rate-limited reminders and quick actions.
- Android widget and a tested full-screen reminder experiment where Android permits it.

## Stack
- Expo React Native + TypeScript
- Expo Router
- SQLite for durable local records
- Expo Notifications for reminders
- Native Android Kotlin modules for widget and lock-screen experiments

## Development
```bash
npm install
npx expo start
```

For an Android development build:
```bash
npx expo run:android
```

For a distributable APK, configure EAS Build with an Android APK profile. Native widget and lock-screen integrations require a custom development build, not Expo Go.

## Android behaviour
The app must not bypass Android security restrictions. Full-screen intents are tested only through supported Android APIs and permissions; if unavailable, the app uses actionable notifications and the widget.

## Status
Initial repository scaffold. Native Android functionality and production APK signing remain to be implemented and tested.


## Build pipeline
A root-level GitHub Actions workflow builds a debug APK on pushes to this project and uploads it as the `pratap-z-debug-apk` artifact.
