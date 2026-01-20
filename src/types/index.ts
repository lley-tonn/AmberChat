/**
 * Common TypeScript types for Amber Chat
 */

// Navigation types will be defined here when implementing navigation
export type RootStackParamList = {
  Home: undefined;
  // Add more screens as needed
};

// Placeholder for future types
export interface User {
  id: string;
  name: string;
  avatar?: string;
}

export interface Message {
  id: string;
  text: string;
  timestamp: Date;
  userId: string;
}

export interface Chat {
  id: string;
  name: string;
  lastMessage?: Message;
  unreadCount: number;
}
