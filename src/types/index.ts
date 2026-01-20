/**
 * Common TypeScript types for Amber Chat
 */

import { User } from '../utils/mockData';

// Root Navigation Stack
export type RootStackParamList = {
  Welcome: undefined;
  Login: undefined;
  Signup: undefined;
  Terms: undefined;
  MainTabs: undefined;
  Chat: {
    chatId: string;
    user: User;
  };
};

// Bottom Tab Navigation
export type TabParamList = {
  Messages: undefined;
  Settings: undefined;
};
