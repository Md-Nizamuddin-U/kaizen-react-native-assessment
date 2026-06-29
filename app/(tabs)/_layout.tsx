import { Tabs } from 'expo-router';
import { Image, StyleSheet } from 'react-native';
import { Clock3, Home, MessageCircle, WalletCards } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const bottomPadding = Math.max(insets.bottom, 18);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          height: 70 + bottomPadding,
          paddingTop: 7,
          paddingBottom: bottomPadding,
          borderTopWidth: 1,
          borderTopColor: '#EEF1F6',
          backgroundColor: '#FFFFFF',
        },
        tabBarActiveTintColor: '#4078FF',
        tabBarInactiveTintColor: '#8E96A5',
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '800',
          marginTop: 1,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => <Home size={size - 3} color={color} />,
        }}
      />
      <Tabs.Screen
        name="messages"
        options={{
          title: 'Message',
          tabBarIcon: ({ color, size }) => <MessageCircle size={size - 3} color={color} fill={color} fillOpacity={0.08} />,
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: '',
          tabBarIcon: ({ color, size }) => <Clock3 size={size - 3} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: '',
          tabBarIcon: () => (
            <Image
              source={require('@/assets/images/Nizam.png')}
              style={styles.tabAvatar}
              resizeMode="cover"
            />
          ),
        }}
      />
      <Tabs.Screen
        name="finance"
        options={{
          title: '',
          tabBarIcon: ({ color, size }) => <WalletCards size={size - 3} color={color} />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabAvatar: {
    width: 31,
    height: 31,
    borderRadius: 15.5,
  },
});
