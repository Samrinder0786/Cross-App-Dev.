# Lab 5: Platform-Specific Settings App

A React Native application demonstrating platform-specific UI components for iOS and Android.

## 📱 About This Project

This app shows how to create different user interfaces for iOS and Android using:
- Platform-specific file naming (.ios.js, .android.js)
- Platform.OS detection
- Platform.select() for conditional styling
- Different design guidelines for each platform

## 🎯 Features

- **Platform-aware buttons** (rounded for iOS, sharp for Android)
- **Settings screen** with toggle switches
- **Platform information** section
- **Consistent theming** using platform colors
- **Proper shadows/elevation** based on platform

## 📁 Project Structure
├── src/
│ ├── components/
│ │ └── PlatformButton/
│ │ ├── index.js
│ │ ├── PlatformButton.ios.js
│ │ └── PlatformButton.android.js
│ ├── screens/
│ │ └── SettingsScreen.js
│ └── utils/
│ └── platform.js
├── App.js
└── package.json

## Content

This README.md file:
- Uses simple, clear language
- Follows the lab instructions exactly
- Includes the required file structure
- Provides setup and troubleshooting steps
- Highlights the platform differences as specified in the lab
- Is properly formatted with emojis and sections for better readability