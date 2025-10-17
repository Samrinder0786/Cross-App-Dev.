# ContactManagerApp
A cross-platform mobile app for managing contacts, built with React Native.

## Features
- Add, view, and edit contacts
- Contact details screen
- Custom UI components
- Android and iOS support

## Prerequisites
- Node.js (v14 or higher recommended)
- npm or yarn
- React Native CLI
- Android Studio (for Android)
- Xcode (for iOS, macOS only)

## Getting Started

### 1. Clone the Repository
```
git clone <repo-url>
cd ContactManagerApp
```

### 2. Install Dependencies
```
npm install
# or
yarn install
```

### 3. Start Metro Bundler
```
npx react-native start
```

### 4. Run on Android
- Start an Android emulator or connect a device.
```
npx react-native run-android
```

### 5. Run on iOS (macOS only)
- Open `ios/ContactManagerApp.xcworkspace` in Xcode
- Install pods:
```
cd ios
pod install
cd ..
```
- Run:
```
npx react-native run-ios
```

## Project Structure
```
ContactManagerApp/
├── src/
│   ├── components/
│   ├── data/
│   ├── screens/
│   ├── styles/
│   └── utils/
├── android/
├── ios/
├── App.js / App.tsx
├── package.json
└── README.md
```

## Scripts
- `npm start` — Start Metro Bundler
- `npm run android` — Run app on Android
- `npm run ios` — Run app on iOS
- `npm test` — Run tests

## Testing
```
npm test
```

## Troubleshooting
- If you encounter build issues, ensure your environment variables and SDKs are set up correctly.
- For Android, check that your emulator/device is running and USB debugging is enabled.
- For iOS, ensure CocoaPods are installed (`sudo gem install cocoapods`).

## Learn More
- [React Native Docs](https://reactnative.dev/docs/environment-setup)
- [Metro Bundler](https://facebook.github.io/metro/)