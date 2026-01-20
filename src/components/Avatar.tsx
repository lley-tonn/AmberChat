import React from 'react';
import { View, Text, Image, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../theme';

interface AvatarProps {
  name: string;
  avatar?: string;
  size?: number;
  isOnline?: boolean;
  style?: ViewStyle;
}

const Avatar: React.FC<AvatarProps> = ({ name, avatar, size = 50, isOnline, style }) => {
  const { theme } = useTheme();

  const getInitials = (fullName: string): string => {
    const names = fullName.trim().split(' ');
    if (names.length === 1) return names[0].charAt(0).toUpperCase();
    return (names[0].charAt(0) + names[names.length - 1].charAt(0)).toUpperCase();
  };

  return (
    <View style={[styles.container, { width: size, height: size }, style]}>
      {avatar ? (
        <Image source={{ uri: avatar }} style={[styles.image, { width: size, height: size }]} />
      ) : (
        <View
          style={[
            styles.placeholder,
            { width: size, height: size, backgroundColor: theme.primary },
          ]}
        >
          <Text style={[styles.initials, { fontSize: size * 0.4, color: theme.primaryContrast }]}>
            {getInitials(name)}
          </Text>
        </View>
      )}
      {isOnline && (
        <View
          style={[
            styles.onlineIndicator,
            { backgroundColor: theme.success, borderColor: theme.background },
          ]}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  image: {
    borderRadius: 100,
  },
  placeholder: {
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  initials: {
    fontWeight: '600',
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
  },
});

export default Avatar;
