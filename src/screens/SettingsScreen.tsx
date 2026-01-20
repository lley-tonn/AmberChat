import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme';
import Avatar from '../components/Avatar';
import { currentUser } from '../utils/mockData';

interface SettingsScreenProps {
  navigation: any;
}

const SettingsScreen: React.FC<SettingsScreenProps> = ({ navigation }) => {
  const { theme, isDark, themeMode, setThemeMode } = useTheme();

  const handleThemeToggle = (value: boolean) => {
    setThemeMode(value ? 'dark' : 'light');
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.background, borderBottomColor: theme.border }]}>
        <Text style={[styles.title, { color: theme.text }]}>Settings</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Section */}
        <View style={[styles.profileSection, { backgroundColor: theme.surface }]}>
          <Avatar
            name={currentUser.name}
            avatar={currentUser.avatar}
            size={80}
            isOnline={currentUser.isOnline}
          />
          <View style={styles.profileInfo}>
            <Text style={[styles.profileName, { color: theme.text }]}>
              {currentUser.name}
            </Text>
            <Text style={[styles.profileBio, { color: theme.textSecondary }]}>
              {currentUser.bio}
            </Text>
          </View>
          <TouchableOpacity style={styles.editButton}>
            <Ionicons name="create-outline" size={24} color={theme.primary} />
          </TouchableOpacity>
        </View>

        {/* Account Settings */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
            ACCOUNT
          </Text>

          <SettingItem
            icon="mail-outline"
            title="Email"
            value={currentUser.email}
            theme={theme}
            onPress={() => {}}
          />
          <SettingItem
            icon="call-outline"
            title="Phone"
            value={currentUser.phone}
            theme={theme}
            onPress={() => {}}
          />
          <SettingItem
            icon="lock-closed-outline"
            title="Privacy"
            theme={theme}
            showArrow
            onPress={() => {}}
          />
          <SettingItem
            icon="shield-checkmark-outline"
            title="Security"
            theme={theme}
            showArrow
            onPress={() => {}}
          />
        </View>

        {/* Appearance */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
            APPEARANCE
          </Text>

          <View
            style={[
              styles.settingItem,
              { backgroundColor: theme.surface, borderBottomColor: theme.border },
            ]}
          >
            <View style={styles.settingLeft}>
              <Ionicons name="moon-outline" size={22} color={theme.textSecondary} style={styles.settingIcon} />
              <Text style={[styles.settingTitle, { color: theme.text }]}>
                Dark Mode
              </Text>
            </View>
            <Switch
              value={isDark}
              onValueChange={handleThemeToggle}
              trackColor={{ false: theme.border, true: theme.primaryLight }}
              thumbColor={isDark ? theme.primary : theme.textTertiary}
            />
          </View>

          <SettingItem
            icon="color-palette-outline"
            title="Theme Color"
            value="Orange"
            theme={theme}
            onPress={() => {}}
          />
        </View>

        {/* Notifications */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
            NOTIFICATIONS
          </Text>

          <SettingItem
            icon="notifications-outline"
            title="Message Notifications"
            theme={theme}
            showArrow
            onPress={() => {}}
          />
          <SettingItem
            icon="volume-high-outline"
            title="Notification Sound"
            theme={theme}
            showArrow
            onPress={() => {}}
          />
        </View>

        {/* Chat Settings */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
            CHAT
          </Text>

          <SettingItem
            icon="image-outline"
            title="Chat Wallpaper"
            theme={theme}
            showArrow
            onPress={() => {}}
          />
          <SettingItem
            icon="cloud-upload-outline"
            title="Chat Backup"
            theme={theme}
            showArrow
            onPress={() => {}}
          />
        </View>

        {/* About */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
            ABOUT
          </Text>

          <SettingItem
            icon="help-circle-outline"
            title="Help & Support"
            theme={theme}
            showArrow
            onPress={() => {}}
          />
          <SettingItem
            icon="document-text-outline"
            title="Terms & Conditions"
            theme={theme}
            showArrow
            onPress={() => navigation.navigate('Terms')}
          />
          <SettingItem
            icon="star-outline"
            title="Rate Us"
            theme={theme}
            showArrow
            onPress={() => {}}
          />
          <SettingItem
            icon="phone-portrait-outline"
            title="App Version"
            value="1.0.0"
            theme={theme}
          />
        </View>

        {/* Logout */}
        <View style={styles.section}>
          <TouchableOpacity
            style={[styles.logoutButton, { backgroundColor: theme.error }]}
            onPress={() => navigation.replace('Welcome')}
          >
            <Text style={styles.logoutText}>Sign Out</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: theme.textTertiary }]}>
            Amber Chat v1.0.0
          </Text>
          <Text style={[styles.footerText, { color: theme.textTertiary }]}>
            Made with 🧡
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

interface SettingItemProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  value?: string;
  theme: any;
  showArrow?: boolean;
  onPress?: () => void;
}

const SettingItem: React.FC<SettingItemProps> = ({
  icon,
  title,
  value,
  theme,
  showArrow,
  onPress,
}) => (
  <TouchableOpacity
    style={[
      styles.settingItem,
      { backgroundColor: theme.surface, borderBottomColor: theme.border },
    ]}
    onPress={onPress}
    disabled={!onPress}
  >
    <View style={styles.settingLeft}>
      <Ionicons name={icon} size={22} color={theme.textSecondary} style={styles.settingIcon} />
      <Text style={[styles.settingTitle, { color: theme.text }]}>{title}</Text>
    </View>
    <View style={styles.settingRight}>
      {value && (
        <Text style={[styles.settingValue, { color: theme.textSecondary }]}>
          {value}
        </Text>
      )}
      {showArrow && (
        <Ionicons name="chevron-forward" size={20} color={theme.textTertiary} />
      )}
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    marginVertical: 16,
    marginHorizontal: 16,
    borderRadius: 16,
  },
  profileInfo: {
    flex: 1,
    marginLeft: 16,
  },
  profileName: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 4,
  },
  profileBio: {
    fontSize: 14,
  },
  editButton: {
    padding: 8,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    marginLeft: 16,
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    marginHorizontal: 16,
    borderBottomWidth: 1,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    marginRight: 12,
  },
  settingTitle: {
    fontSize: 16,
  },
  settingRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingValue: {
    fontSize: 14,
    marginRight: 8,
  },
  arrow: {
    fontSize: 24,
  },
  logoutButton: {
    marginHorizontal: 16,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  logoutText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  footerText: {
    fontSize: 13,
    marginBottom: 4,
  },
});

export default SettingsScreen;
