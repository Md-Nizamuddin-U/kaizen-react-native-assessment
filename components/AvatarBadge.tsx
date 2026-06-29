import { StyleSheet, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface AvatarBadgeProps {
  initials: string;
  colors: [string, string];
  size?: number;
}

export default function AvatarBadge({ initials, colors, size = 42 }: AvatarBadgeProps) {
  return (
    <LinearGradient
      colors={colors}
      style={[styles.avatar, { width: size, height: size, borderRadius: size / 2 }]}
    >
      <Text style={[styles.initials, { fontSize: size * 0.34 }]}>{initials}</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  avatar: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
});
