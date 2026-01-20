import React from 'react';
import { View, Text, StyleSheet, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme';
import Button from '../components/Button';

interface WelcomeScreenProps {
  navigation: any;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ navigation }) => {
  const { theme, isDark } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <View style={[styles.logo, { backgroundColor: theme.primary }]}>
            <Ionicons name="chatbubbles" size={50} color={theme.primaryContrast} />
          </View>
          <Text style={[styles.title, { color: theme.text }]}>Amber Chat</Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            Connect with friends and family
          </Text>
        </View>

        <View style={styles.features}>
          <FeatureItem
            icon="lock-closed"
            text="Secure and private messaging"
            theme={theme}
          />
          <FeatureItem
            icon="flash"
            text="Fast and reliable"
            theme={theme}
          />
          <FeatureItem
            icon="color-palette"
            text="Beautiful and simple design"
            theme={theme}
          />
        </View>
      </View>

      <View style={styles.footer}>
        <View style={styles.buttonContainer}>
          <Button
            title="Get Started"
            onPress={() => navigation.navigate('Login')}
            size="large"
            style={styles.primaryButton}
          />
          <Button
            title="Sign In"
            onPress={() => navigation.navigate('Login')}
            variant="outline"
            size="medium"
            style={styles.secondaryButton}
          />
        </View>
        <Text style={[styles.terms, { color: theme.textTertiary }]}>
          By continuing, you agree to our{' '}
          <Text style={{ color: theme.primary }}>Terms & Conditions</Text>
        </Text>
      </View>
    </View>
  );
};

interface FeatureItemProps {
  icon: keyof typeof Ionicons.glyphMap;
  text: string;
  theme: any;
}

const FeatureItem: React.FC<FeatureItemProps> = ({ icon, text, theme }) => (
  <View style={styles.featureItem}>
    <Ionicons name={icon} size={24} color={theme.primary} style={styles.featureIcon} />
    <Text style={[styles.featureText, { color: theme.textSecondary }]}>{text}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 60,
  },
  logo: {
    width: 100,
    height: 100,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  logoText: {
    fontSize: 50,
  },
  title: {
    fontSize: 36,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 17,
    textAlign: 'center',
  },
  features: {
    marginTop: 20,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  featureIcon: {
    marginRight: 12,
  },
  featureText: {
    fontSize: 16,
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    alignItems: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  primaryButton: {
    minWidth: 140,
  },
  secondaryButton: {
    minWidth: 100,
  },
  terms: {
    fontSize: 13,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 18,
    maxWidth: 320,
  },
});

export default WelcomeScreen;
