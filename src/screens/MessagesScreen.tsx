import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, StatusBar, TextInput, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../theme';
import ChatListItem from '../components/ChatListItem';
import EmptyState from '../components/EmptyState';
import { mockChats, getUserById } from '../utils/mockData';

interface MessagesScreenProps {
  navigation: any;
}

const MessagesScreen: React.FC<MessagesScreenProps> = ({ navigation }) => {
  const { theme, isDark } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredChats = mockChats.filter((chat) => {
    const user = getUserById(chat.userId);
    if (!user) return false;
    return user.name.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const totalUnread = mockChats.reduce((sum, chat) => sum + chat.unreadCount, 0);

  const renderChatItem = ({ item }: any) => {
    const user = getUserById(item.userId);
    if (!user) return null;

    return (
      <ChatListItem
        user={user}
        lastMessage={item.lastMessage}
        unreadCount={item.unreadCount}
        isPinned={item.isPinned}
        onPress={() => navigation.navigate('Chat', { chatId: item.id, user })}
      />
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.background, borderBottomColor: theme.border }]}>
        <View style={styles.headerTop}>
          <Text style={[styles.title, { color: theme.text }]}>Messages</Text>
          {totalUnread > 0 && (
            <View style={[styles.totalBadge, { backgroundColor: theme.primary }]}>
              <Text style={[styles.totalBadgeText, { color: theme.primaryContrast }]}>
                {totalUnread > 99 ? '99+' : totalUnread}
              </Text>
            </View>
          )}
        </View>

        {/* Search Bar */}
        <View style={[styles.searchContainer, { backgroundColor: theme.surface }]}>
          <Ionicons name="search" size={20} color={theme.textSecondary} style={styles.searchIcon} />
          <TextInput
            style={[styles.searchInput, { color: theme.text }]}
            placeholder="Search conversations..."
            placeholderTextColor={theme.textTertiary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color={theme.textSecondary} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Chat List */}
      {filteredChats.length === 0 ? (
        <EmptyState
          icon={searchQuery ? 'search-outline' : 'chatbubbles-outline'}
          title={searchQuery ? 'No conversations found' : 'No messages yet'}
          message={
            searchQuery
              ? 'Try searching with a different name'
              : 'Start a conversation to see your chats here'
          }
        />
      ) : (
        <FlatList
          data={filteredChats}
          renderItem={renderChatItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
  },
  totalBadge: {
    minWidth: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 8,
    marginLeft: 12,
  },
  totalBadgeText: {
    fontSize: 14,
    fontWeight: '700',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 44,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  listContent: {
    paddingBottom: 20,
  },
});

export default MessagesScreen;
