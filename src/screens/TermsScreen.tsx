import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme';
import Button from '../components/Button';

interface TermsScreenProps {
  navigation: any;
}

const TermsScreen: React.FC<TermsScreenProps> = ({ navigation }) => {
  const { theme, isDark } = useTheme();
  const [agreed, setAgreed] = useState(false);

  const handleAccept = () => {
    // In a real app, save acceptance and proceed with signup
    navigation.replace('MainTabs');
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color={theme.primary} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: theme.text }]}>Terms & Conditions</Text>
        <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
          Please read and accept our terms
        </Text>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.scrollContent}
      >
        <Section
          title="1. Acceptance of Terms"
          content="By accessing and using Amber Chat, you accept and agree to be bound by the terms and provision of this agreement."
          theme={theme}
        />

        <Section
          title="2. Use of Service"
          content="Amber Chat provides a messaging platform for personal and professional communication. You agree to use the service responsibly and in compliance with all applicable laws."
          theme={theme}
        />

        <Section
          title="3. Privacy Policy"
          content="We respect your privacy. Your personal information is collected and used in accordance with our Privacy Policy. We do not share your data with third parties without your consent."
          theme={theme}
        />

        <Section
          title="4. User Conduct"
          content="You agree not to use Amber Chat to transmit harmful, offensive, or illegal content. We reserve the right to terminate accounts that violate our community guidelines."
          theme={theme}
        />

        <Section
          title="5. Intellectual Property"
          content="All content, features, and functionality of Amber Chat are owned by us and are protected by international copyright, trademark, and other intellectual property laws."
          theme={theme}
        />

        <Section
          title="6. Limitation of Liability"
          content="Amber Chat is provided 'as is' without warranties of any kind. We are not liable for any damages arising from the use of our service."
          theme={theme}
        />

        <Section
          title="7. Changes to Terms"
          content="We reserve the right to modify these terms at any time. Continued use of the service constitutes acceptance of any changes."
          theme={theme}
        />

        <Section
          title="8. Contact Us"
          content="If you have any questions about these Terms, please contact us at legal@amberchat.com"
          theme={theme}
        />

        <View style={styles.lastUpdated}>
          <Text style={[styles.lastUpdatedText, { color: theme.textTertiary }]}>
            Last updated: January 2026
          </Text>
        </View>
      </ScrollView>

      <View style={[styles.footer, { backgroundColor: theme.background, borderTopColor: theme.border }]}>
        <TouchableOpacity
          style={styles.checkboxContainer}
          onPress={() => setAgreed(!agreed)}
        >
          <View
            style={[
              styles.checkbox,
              {
                borderColor: theme.border,
                backgroundColor: agreed ? theme.primary : 'transparent',
              },
            ]}
          >
            {agreed && (
              <Ionicons name="checkmark" size={16} color={theme.primaryContrast} />
            )}
          </View>
          <Text style={[styles.checkboxLabel, { color: theme.text }]}>
            I have read and agree to the Terms & Conditions
          </Text>
        </TouchableOpacity>

        <Button
          title="Accept & Continue"
          onPress={handleAccept}
          disabled={!agreed}
          size="large"
          fullWidth
        />
      </View>
    </View>
  );
};

interface SectionProps {
  title: string;
  content: string;
  theme: any;
}

const Section: React.FC<SectionProps> = ({ title, content, theme }) => (
  <View style={styles.section}>
    <Text style={[styles.sectionTitle, { color: theme.text }]}>{title}</Text>
    <Text style={[styles.sectionContent, { color: theme.textSecondary }]}>
      {content}
    </Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 20,
  },
  backButton: {
    marginBottom: 16,
  },
  backText: {
    fontSize: 16,
    fontWeight: '600',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '600',
    marginBottom: 8,
  },
  sectionContent: {
    fontSize: 15,
    lineHeight: 22,
  },
  lastUpdated: {
    marginTop: 20,
    paddingTop: 20,
    alignItems: 'center',
  },
  lastUpdatedText: {
    fontSize: 13,
    fontStyle: 'italic',
  },
  footer: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 40,
    borderTopWidth: 1,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  checkmark: {
    fontSize: 16,
    fontWeight: '700',
  },
  checkboxLabel: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
});

export default TermsScreen;
