# Amber Chat - Quick Start Guide

## Installation Complete!

All dependencies have been installed and the project is ready to run.

## Run the App

### Start the development server:

```bash
npm start
```

This will open the Expo DevTools in your browser.

### Run on specific platforms:

```bash
npm run ios       # iOS Simulator (macOS only)
npm run android   # Android Emulator
npm run web       # Web Browser
```

### Scan QR code:

- Install **Expo Go** app on your phone
- Scan the QR code from the terminal
- The app will load on your device

## Project Status

✅ Expo project initialized with TypeScript
✅ Scalable folder structure created
✅ Theme system implemented (Warm Orange + Dark Mode)
✅ React Navigation configured
✅ ESLint + Prettier set up
✅ Splash screen configured
✅ Dependencies installed
✅ Type checking passed
✅ Code formatted

## Development Commands

```bash
npm start              # Start Expo dev server
npm run type-check     # Run TypeScript checks
npm run lint           # Check code quality
npm run lint:fix       # Auto-fix linting issues
npm run format         # Format code with Prettier
npm run format:check   # Check code formatting
```

## File Structure

```
AmberChat/
├── src/
│   ├── components/         # Reusable UI components
│   ├── screens/
│   │   └── HomeScreen.tsx  # Welcome screen
│   ├── navigation/
│   │   └── RootNavigator.tsx  # Navigation setup
│   ├── theme/
│   │   ├── colors.ts       # Color palette
│   │   ├── ThemeContext.tsx  # Theme provider
│   │   └── index.ts
│   ├── types/
│   │   └── index.ts        # TypeScript types
│   ├── store/              # For state management
│   ├── services/           # For API calls
│   └── utils/              # Helper functions
├── App.tsx                 # App entry point
├── package.json
├── tsconfig.json
└── app.json
```

## Theme System

Access theme colors anywhere in your app:

```tsx
import { useTheme } from '../theme';

const MyComponent = () => {
  const { theme, isDark, setThemeMode } = useTheme();

  return (
    <View style={{ backgroundColor: theme.background }}>
      <Text style={{ color: theme.text }}>Hello!</Text>
    </View>
  );
};
```

### Available Theme Colors:

- `theme.primary` - #FF8C42 (Warm Orange)
- `theme.background` - White/Dark based on mode
- `theme.text` - Text color (Dark/Light based on mode)
- `theme.surface` - Card/surface backgrounds
- And many more...

## Next Steps

1. **Add screens**: Create new screens in `src/screens/`
2. **Build components**: Add reusable components in `src/components/`
3. **State management**: Choose and implement (Redux, Zustand, Context, etc.)
4. **Backend integration**: Add API services in `src/services/`
5. **Add features**: Chat lists, message threads, profiles, etc.

## Troubleshooting

### Clear cache and restart:

```bash
npx expo start -c
```

### Reinstall dependencies:

```bash
rm -rf node_modules package-lock.json
npm install
```

### Reset Expo:

```bash
npx expo start --clear
```

## Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [React Native](https://reactnative.dev/)
- [TypeScript](https://www.typescriptlang.org/)

---

**Ready to build!** 🚀

Your Amber Chat foundation is solid and ready for feature development.
