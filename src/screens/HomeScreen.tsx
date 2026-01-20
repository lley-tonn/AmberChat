import React from 'react';
import { View, Text, StyleSheet, StatusBar } from 'react-native';
import { useTheme } from '../theme';

const HomeScreen: React.FC = () => {
  const { theme, isDark } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <View style={styles.content}>
        <Text style={[styles.title, { color: theme.primary }]}>Welcome to Amber Chat</Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
          Your messaging app foundation is ready!
        </Text>
        <View style={styles.infoContainer}>
          <Text style={[styles.infoText, { color: theme.text }]}>Built with:</Text>
          <Text style={[styles.bulletPoint, { color: theme.textSecondary }]}>
            • React Native (Expo)
          </Text>
          <Text style={[styles.bulletPoint, { color: theme.textSecondary }]}>• TypeScript</Text>
          <Text style={[styles.bulletPoint, { color: theme.textSecondary }]}>
            • React Navigation
          </Text>
          <Text style={[styles.bulletPoint, { color: theme.textSecondary }]}>
            • Theme System (Light/Dark Mode)
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 40,
    textAlign: 'center',
  },
  infoContainer: {
    alignItems: 'flex-start',
  },
  infoText: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  bulletPoint: {
    fontSize: 14,
    marginBottom: 8,
    paddingLeft: 8,
  },
});

export default HomeScreen;
