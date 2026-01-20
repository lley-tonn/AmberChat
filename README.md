# Amber Chat

A modern, cross-platform messaging application built with React Native and Expo.

## Stack

- **React Native (Expo)** - Cross-platform mobile development
- **TypeScript** - Type-safe code
- **React Navigation** - Navigation and routing
- **ESLint + Prettier** - Code quality and formatting

## Project Structure

```
src/
├── components/     # Reusable UI components
├── screens/        # App screens
├── navigation/     # Navigation configuration
├── store/          # State management (future)
├── services/       # API and external services (future)
├── utils/          # Helper functions and utilities
├── theme/          # Theme system (colors, spacing)
├── types/          # TypeScript type definitions
└── assets/         # Images, fonts, etc.
```

## Theme System

The app features a comprehensive theme system with:

- **Primary Color**: Warm modern orange (#FF8C42)
- **Light & Dark Mode**: Automatic system detection
- **Neutral Backgrounds**: Carefully crafted color palette

### Theme Usage

```tsx
import { useTheme } from '../theme';

const MyComponent = () => {
  const { theme, isDark } = useTheme();

  return (
    <View style={{ backgroundColor: theme.background }}>
      <Text style={{ color: theme.text }}>Hello</Text>
    </View>
  );
};
```

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development Server

```bash
npm start
```

### 3. Run on Platform

```bash
npm run ios       # iOS simulator
npm run android   # Android emulator
npm run web       # Web browser
```

## Available Scripts

- `npm start` - Start Expo development server
- `npm run ios` - Run on iOS simulator
- `npm run android` - Run on Android emulator
- `npm run web` - Run in web browser
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting
- `npm run type-check` - Run TypeScript compiler checks

## Configuration Files

### ESLint (.eslintrc.js)

Configured with:

- Expo preset
- TypeScript support
- React and React Hooks rules
- Prettier integration

### Prettier (.prettierrc.js)

Configured with:

- Single quotes
- 2-space indentation
- Semicolons
- 100 character line width

### TypeScript (tsconfig.json)

Standard Expo TypeScript configuration with strict mode.

## Design Decisions

### 1. Theme System

- Centralized theme management for consistency
- Automatic dark mode support using system preferences
- Easy color customization

### 2. Folder Structure

- Organized by feature type for scalability
- Clear separation of concerns
- Ready for state management and API integration

### 3. Navigation

- React Navigation for robust routing
- Type-safe navigation with TypeScript
- Theme-aware navigation components

### 4. Code Quality

- ESLint for code consistency
- Prettier for formatting
- TypeScript for type safety
- Pre-configured with sensible defaults

## Next Steps

This foundation is ready for:

- Adding screens and components
- Implementing state management (Redux, Zustand, etc.)
- Integrating messaging features
- Connecting to backend services
- Adding animations and gestures
- Implementing real-time communication

## Notes

- The app is configured for the new React Native architecture
- Automatic UI style switching (light/dark)
- Cross-platform splash screen with brand color
- Edge-to-edge support on Android
