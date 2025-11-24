DompetKu — Expo React Native demo
=================================

WHAT:
- Minimal demo e-wallet (client-only, simulated backend)
- Includes: Register, Login, Home, TopUp (simulated), Transfer UI

HOW TO USE:
1. Install Node.js and npm
2. Install Expo CLI: `npm install -g expo-cli`
3. Open project folder and run:
   - `npm install`
   - `expo start`
   - Use Expo Go on Android device or emulator, or run `expo run:android` to build locally.

TO BUILD APK:
- Option A (recommended for quick testing): Use Expo Application Services (EAS)
  - Sign up for an Expo account
  - Install EAS CLI: `npm install -g eas-cli`
  - Run `eas build -p android --profile preview` (follow Expo docs)
- Option B (local): Prebuild and build with Android Studio:
  - `expo prebuild`
  - Open `android` folder in Android Studio and build APK

NOTE:
- This is a demo. Real payment integrations, security, backend, and regulatory compliance are NOT implemented.
- The project includes the screenshot you uploaded as `assets/screenshot.png`.
