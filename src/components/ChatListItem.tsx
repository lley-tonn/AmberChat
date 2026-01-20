import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme';
import Avatar from './Avatar';
import { User, Message, formatTimeAgo } from '../utils/mockData';

interface ChatListItemProps {
  user: User;
  lastMessage?: Message;
  unreadCount: number;
  isPinned?: boolean;
  onPress: () => void;
}

const ChatListItem: React.FC<ChatListItemProps> = ({
  user,
  lastMessage,
  unreadCount,
  isPinned,
  onPress,
}) => {
  const { theme } = useTheme();

  return (
    <TouchableOpacity
      style={[
        styles.container,
        { backgroundColor: theme.background, borderBottomColor: theme.border },
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Avatar name={user.name} avatar={user.avatar} size={56} isOnline={user.isOnline} />

      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.nameRow}>
            {isPinned && (
              <Ionicons
                name="pin"
                size={16}
                color={theme.textSecondary}
                style={styles.pin}
              />
            )}
            <Text style={[styles.name, { color: theme.text }]} numberOfLines={1}>
              {user.name}
            </Text>
          </View>
          {lastMessage && (
            <Text style={[styles.time, { color: unreadCount > 0 ? theme.primary : theme.textSecondary }]}>
              {formatTimeAgo(lastMessage.timestamp)}
            </Text>
          )}
        </View>

        <View style={styles.footer}>
          <Text
            style={[
              styles.lastMessage,
              {
                color: unreadCount > 0 ? theme.text : theme.textSecondary,
                fontWeight: unreadCount > 0 ? '600' : '400',
              },
            ]}
            numberOfLines={1}
          >
            {lastMessage?.text || 'No messages yet'}
          </Text>
          {unreadCount > 0 && (
            <View style={[styles.badge, { backgroundColor: theme.primary }]}>
              <Text style={[styles.badgeText, { color: theme.primaryContrast }]}>
                {unreadCount > 99 ? '99+' : unreadCount}
              </Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 16,
    borderBottomWidth: 1,
  },
  content: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  pin: {
    marginRight: 4,
  },
  name: {
    fontSize: 17,
    fontWeight: '600',
    flex: 1,
  },
  time: {
    fontSize: 13,
    marginLeft: 8,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  lastMessage: {
    fontSize: 15,
    flex: 1,
    marginRight: 8,
  },
  badge: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
});

export default ChatListItem;
