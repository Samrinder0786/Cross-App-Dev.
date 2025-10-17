# Project Structure

## Folder Organization
├── android/ # Android native code
├── ios/ # iOS native code
├── src/ # Source code
│ ├── components/ # Reusable UI components
│ │ ├── common/ # Common components
│ │ │ └── Header.js
│ │ └── forms/ # Form components
│ ├── screens/ # Screen components
│ │ ├── Auth/ # Login, Register screens
│ │ ├── Home/ # Home screen
│ │ │ └── HomeScreen.js
│ │ └── Profile/ # Profile screens
│ ├── navigation/ # Navigation setup
│ ├── services/ # API services
│ │ └── config.js # Environment config
│ ├── utils/ # Utility functions
│ │ └── helpers.js
│ ├── constants/ # App constants
│ │ └── Colors.js
│ ├── hooks/ # Custom React hooks
│ ├── context/ # React Context
│ ├── styles/ # Global styles
│ └── assets/ # Static files
│ ├── images/ # App images
│ └── fonts/ # Custom fonts
├── .vscode/ # VS Code settings
│ ├── settings.json
│ ├── launch.json
│ └── tasks.json
├── scripts/ # Helper scripts
│ ├── dev-setup.sh
│ └── dev-setup.bat
├── .eslintrc.js # ESLint config
├── .prettierrc.js # Prettier config
├── .env # Environment variables
├── .env.development
├── .env.production
├── App.js # Main app component
└── package.json # Dependencies & scripts


## Key Files Description

### Configuration Files
- **.eslintrc.js** - Code quality rules and linting configuration
- **.prettierrc.js** - Code formatting rules
- **.env files** - Environment variables for different stages
- **.vscode/** - VS Code workspace settings for debugging

### Source Code Structure
- **components/common/** - Shared UI components (Header, Button, etc.)
- **components/forms/** - Form-specific components (Input, Select, etc.)
- **screens/** - Each screen of your app (Home, Profile, Auth)
- **services/** - API calls and external services
- **utils/** - Helper functions (date formatting, validation)
- **constants/** - App constants (colors, dimensions, strings)
- **navigation/** - React Navigation setup and stacks


### Development
- `npm run android` - Build and run Android app
- `npm run dev:android` - Reset cache and run Android
- `npm run start:reset` - Clear Metro bundler cache

### Code Quality
- `npm run lint` - Check for code issues
- `npm run lint:fix` - Automatically fix code issues
- `npm run format` - Format all code files

### Cleaning & Maintenance
- `npm run clean` - Clean entire project
- `npm run clean:android` - Clean Android build only

### Testing
- `npm run test` - Run test suite
- `npm run test:coverage` - Run tests with coverage report

## Environment Configuration

### Environment Files
- **.env** - Base configuration
- **.env.development** - Development settings
- **.env.production** - Production settings