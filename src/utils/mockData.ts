/**
 * Mock data for Amber Chat
 * Used for UI development and testing
 */

export interface User {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  avatar?: string;
  bio?: string;
  lastSeen?: Date;
  isOnline?: boolean;
}

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  text: string;
  timestamp: Date;
  isRead: boolean;
}

export interface Chat {
  id: string;
  userId: string;
  lastMessage?: Message;
  unreadCount: number;
  isPinned?: boolean;
}

// Current user
export const currentUser: User = {
  id: 'user-0',
  name: 'You',
  email: 'you@amberchat.com',
  phone: '+1 234 567 8900',
  bio: 'Hey there! I am using Amber Chat.',
  isOnline: true,
};

// Mock users
export const mockUsers: User[] = [
  {
    id: 'user-1',
    name: 'Sarah Johnson',
    email: 'sarah.j@example.com',
    phone: '+1 234 567 8901',
    avatar: 'https://i.pravatar.cc/150?img=1',
    bio: 'Coffee lover ☕ | Developer',
    lastSeen: new Date(Date.now() - 5 * 60 * 1000), // 5 mins ago
    isOnline: true,
  },
  {
    id: 'user-2',
    name: 'Michael Chen',
    email: 'michael.c@example.com',
    phone: '+1 234 567 8902',
    avatar: 'https://i.pravatar.cc/150?img=12',
    bio: 'Designer & Creative',
    lastSeen: new Date(Date.now() - 30 * 60 * 1000), // 30 mins ago
    isOnline: false,
  },
  {
    id: 'user-3',
    name: 'Emma Williams',
    email: 'emma.w@example.com',
    phone: '+1 234 567 8903',
    bio: 'Traveler 🌍',
    lastSeen: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    isOnline: false,
  },
  {
    id: 'user-4',
    name: 'James Rodriguez',
    email: 'james.r@example.com',
    phone: '+1 234 567 8904',
    avatar: 'https://i.pravatar.cc/150?img=33',
    bio: 'Fitness enthusiast 💪',
    lastSeen: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
    isOnline: false,
  },
  {
    id: 'user-5',
    name: 'Sophia Martinez',
    email: 'sophia.m@example.com',
    phone: '+1 234 567 8905',
    avatar: 'https://i.pravatar.cc/150?img=5',
    bio: 'Artist 🎨',
    lastSeen: new Date(),
    isOnline: true,
  },
  {
    id: 'user-6',
    name: 'David Kim',
    email: 'david.k@example.com',
    phone: '+1 234 567 8906',
    bio: 'Tech enthusiast',
    lastSeen: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    isOnline: false,
  },
  {
    id: 'user-7',
    name: 'Olivia Brown',
    email: 'olivia.b@example.com',
    phone: '+1 234 567 8907',
    avatar: 'https://i.pravatar.cc/150?img=9',
    bio: 'Foodie 🍕',
    lastSeen: new Date(Date.now() - 10 * 60 * 1000), // 10 mins ago
    isOnline: false,
  },
  {
    id: 'user-8',
    name: 'Alex Taylor',
    email: 'alex.t@example.com',
    phone: '+1 234 567 8908',
    avatar: 'https://i.pravatar.cc/150?img=14',
    bio: 'Gamer 🎮',
    lastSeen: new Date(),
    isOnline: true,
  },
];

// Mock messages
export const mockMessages: Message[] = [
  // Chat with Sarah Johnson (user-1)
  {
    id: 'msg-1',
    chatId: 'chat-1',
    senderId: 'user-1',
    text: 'Hey! How are you doing?',
    timestamp: new Date(Date.now() - 60 * 60 * 1000),
    isRead: true,
  },
  {
    id: 'msg-2',
    chatId: 'chat-1',
    senderId: 'user-0',
    text: "I'm doing great! Thanks for asking 😊",
    timestamp: new Date(Date.now() - 58 * 60 * 1000),
    isRead: true,
  },
  {
    id: 'msg-3',
    chatId: 'chat-1',
    senderId: 'user-1',
    text: 'Want to grab coffee later?',
    timestamp: new Date(Date.now() - 55 * 60 * 1000),
    isRead: true,
  },
  {
    id: 'msg-4',
    chatId: 'chat-1',
    senderId: 'user-0',
    text: 'Sure! What time works for you?',
    timestamp: new Date(Date.now() - 50 * 60 * 1000),
    isRead: true,
  },
  {
    id: 'msg-5',
    chatId: 'chat-1',
    senderId: 'user-1',
    text: 'How about 3 PM at the usual place?',
    timestamp: new Date(Date.now() - 5 * 60 * 1000),
    isRead: false,
  },

  // Chat with Michael Chen (user-2)
  {
    id: 'msg-6',
    chatId: 'chat-2',
    senderId: 'user-2',
    text: 'Did you see the new design mockups?',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    isRead: true,
  },
  {
    id: 'msg-7',
    chatId: 'chat-2',
    senderId: 'user-0',
    text: 'Yes! They look amazing 🎨',
    timestamp: new Date(Date.now() - 90 * 60 * 1000),
    isRead: true,
  },
  {
    id: 'msg-8',
    chatId: 'chat-2',
    senderId: 'user-2',
    text: "Thanks! I'll send you the final version tomorrow",
    timestamp: new Date(Date.now() - 30 * 60 * 1000),
    isRead: false,
  },

  // Chat with Emma Williams (user-3)
  {
    id: 'msg-9',
    chatId: 'chat-3',
    senderId: 'user-0',
    text: 'How was your trip to Paris?',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
    isRead: true,
  },
  {
    id: 'msg-10',
    chatId: 'chat-3',
    senderId: 'user-3',
    text: 'It was incredible! The Eiffel Tower at night is breathtaking 🗼',
    timestamp: new Date(Date.now() - 20 * 60 * 60 * 1000),
    isRead: true,
  },
  {
    id: 'msg-11',
    chatId: 'chat-3',
    senderId: 'user-3',
    text: "I'll show you the photos when we meet!",
    timestamp: new Date(Date.now() - 20 * 60 * 60 * 1000),
    isRead: true,
  },

  // Chat with James Rodriguez (user-4)
  {
    id: 'msg-12',
    chatId: 'chat-4',
    senderId: 'user-4',
    text: 'Are you coming to the gym today?',
    timestamp: new Date(Date.now() - 48 * 60 * 60 * 1000),
    isRead: true,
  },
  {
    id: 'msg-13',
    chatId: 'chat-4',
    senderId: 'user-0',
    text: "Can't make it today, maybe tomorrow!",
    timestamp: new Date(Date.now() - 47 * 60 * 60 * 1000),
    isRead: true,
  },

  // Chat with Sophia Martinez (user-5)
  {
    id: 'msg-14',
    chatId: 'chat-5',
    senderId: 'user-5',
    text: 'Check out my new painting!',
    timestamp: new Date(Date.now() - 10 * 60 * 1000),
    isRead: false,
  },
  {
    id: 'msg-15',
    chatId: 'chat-5',
    senderId: 'user-5',
    text: "It's an abstract piece with lots of orange 🧡",
    timestamp: new Date(Date.now() - 9 * 60 * 1000),
    isRead: false,
  },
  {
    id: 'msg-16',
    chatId: 'chat-5',
    senderId: 'user-5',
    text: 'Would love to get your feedback!',
    timestamp: new Date(Date.now() - 8 * 60 * 1000),
    isRead: false,
  },

  // Chat with David Kim (user-6)
  {
    id: 'msg-17',
    chatId: 'chat-6',
    senderId: 'user-0',
    text: 'Hey David, long time no chat!',
    timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    isRead: true,
  },

  // Chat with Olivia Brown (user-7)
  {
    id: 'msg-18',
    chatId: 'chat-7',
    senderId: 'user-7',
    text: 'Have you tried that new Italian restaurant?',
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
    isRead: true,
  },
  {
    id: 'msg-19',
    chatId: 'chat-7',
    senderId: 'user-0',
    text: 'Not yet! Is it good?',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    isRead: true,
  },
  {
    id: 'msg-20',
    chatId: 'chat-7',
    senderId: 'user-7',
    text: 'Amazing! Best pasta in town 🍝',
    timestamp: new Date(Date.now() - 90 * 60 * 1000),
    isRead: false,
  },

  // Chat with Alex Taylor (user-8)
  {
    id: 'msg-21',
    chatId: 'chat-8',
    senderId: 'user-8',
    text: 'Wanna play some games tonight?',
    timestamp: new Date(Date.now() - 15 * 60 * 1000),
    isRead: false,
  },
  {
    id: 'msg-22',
    chatId: 'chat-8',
    senderId: 'user-8',
    text: "I just got the new game everyone's talking about!",
    timestamp: new Date(Date.now() - 14 * 60 * 1000),
    isRead: false,
  },
];

// Mock chats
export const mockChats: Chat[] = [
  {
    id: 'chat-1',
    userId: 'user-1',
    lastMessage: mockMessages.find((m) => m.id === 'msg-5'),
    unreadCount: 1,
    isPinned: true,
  },
  {
    id: 'chat-5',
    userId: 'user-5',
    lastMessage: mockMessages.find((m) => m.id === 'msg-16'),
    unreadCount: 3,
    isPinned: false,
  },
  {
    id: 'chat-8',
    userId: 'user-8',
    lastMessage: mockMessages.find((m) => m.id === 'msg-22'),
    unreadCount: 2,
    isPinned: false,
  },
  {
    id: 'chat-7',
    userId: 'user-7',
    lastMessage: mockMessages.find((m) => m.id === 'msg-20'),
    unreadCount: 1,
    isPinned: false,
  },
  {
    id: 'chat-2',
    userId: 'user-2',
    lastMessage: mockMessages.find((m) => m.id === 'msg-8'),
    unreadCount: 1,
    isPinned: false,
  },
  {
    id: 'chat-3',
    userId: 'user-3',
    lastMessage: mockMessages.find((m) => m.id === 'msg-11'),
    unreadCount: 0,
    isPinned: false,
  },
  {
    id: 'chat-4',
    userId: 'user-4',
    lastMessage: mockMessages.find((m) => m.id === 'msg-13'),
    unreadCount: 0,
    isPinned: false,
  },
  {
    id: 'chat-6',
    userId: 'user-6',
    lastMessage: mockMessages.find((m) => m.id === 'msg-17'),
    unreadCount: 0,
    isPinned: false,
  },
];

// Helper function to get user by ID
export const getUserById = (userId: string): User | undefined => {
  if (userId === currentUser.id) return currentUser;
  return mockUsers.find((user) => user.id === userId);
};

// Helper function to get messages for a chat
export const getMessagesByChatId = (chatId: string): Message[] => {
  return mockMessages
    .filter((msg) => msg.chatId === chatId)
    .sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
};

// Helper function to format time ago
export const formatTimeAgo = (date: Date): string => {
  const now = new Date();
  const diffInMs = now.getTime() - date.getTime();
  const diffInMins = Math.floor(diffInMs / (1000 * 60));
  const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

  if (diffInMins < 1) return 'Just now';
  if (diffInMins < 60) return `${diffInMins}m ago`;
  if (diffInHours < 24) return `${diffInHours}h ago`;
  if (diffInDays === 1) return 'Yesterday';
  if (diffInDays < 7) return `${diffInDays}d ago`;

  return date.toLocaleDateString();
};

// Helper function to format message time
export const formatMessageTime = (date: Date): string => {
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
};
