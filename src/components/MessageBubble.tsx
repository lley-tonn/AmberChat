import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../theme';
import { formatMessageTime } from '../utils/mockData';

interface MessageBubbleProps {
  text: string;
  timestamp: Date;
  isSent: boolean;
  isRead?: boolean;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ text, timestamp, isSent, isRead }) => {
  const { theme } = useTheme();

  return (
    <View style={[styles.container, isSent ? styles.sentContainer : styles.receivedContainer]}>
      <View
        style={[
          styles.bubble,
          {
            backgroundColor: isSent ? theme.messageSent : theme.messageReceived,
          },
          isSent ? styles.sentBubble : styles.receivedBubble,
        ]}
      >
        <Text
          style={[
            styles.text,
            {
              color: isSent ? theme.messageSentText : theme.messageReceivedText,
            },
          ]}
        >
          {text}
        </Text>
        <View style={styles.footer}>
          <Text
            style={[
              styles.timestamp,
              {
                color: isSent ? theme.messageSentText : theme.textSecondary,
              },
            ]}
          >
            {formatMessageTime(timestamp)}
          </Text>
          {isSent && (
            <Text
              style={[
                styles.checkmark,
                { color: isRead ? theme.info : theme.messageSentText },
              ]}
            >
              {isRead ? '✓✓' : '✓'}
            </Text>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginVertical: 4,
    paddingHorizontal: 16,
  },
  sentContainer: {
    justifyContent: 'flex-end',
  },
  receivedContainer: {
    justifyContent: 'flex-start',
  },
  bubble: {
    maxWidth: '75%',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
  },
  sentBubble: {
    borderBottomRightRadius: 4,
  },
  receivedBubble: {
    borderBottomLeftRadius: 4,
  },
  text: {
    fontSize: 16,
    lineHeight: 22,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    justifyContent: 'flex-end',
  },
  timestamp: {
    fontSize: 11,
    opacity: 0.7,
  },
  checkmark: {
    fontSize: 12,
    marginLeft: 4,
    fontWeight: '600',
  },
});

export default MessageBubble;
