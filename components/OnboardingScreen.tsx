import { Image, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowRight } from 'lucide-react-native';

export default function OnboardingScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.illustration}>
        <Image
          source={require('@/assets/images/illustration.png')}
          style={styles.illustrationImage}
          resizeMode="cover"
        />
      </View>

      <View style={styles.copy}>
        <Text style={styles.heading}>Your Credit Score</Text>
        <Text style={styles.description}>
          We provide you with the tools to monitor, understand, and improve your credit score.
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push('/(auth)/login')}
        activeOpacity={0.8}
      >
        <ArrowRight size={26} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 24,
    paddingTop: 34,
    paddingBottom: 22,
  },
  illustration: {
    flex: 1,
    marginHorizontal: -24,
    marginTop: -18,
    overflow: 'hidden',
  },
  illustrationImage: {
    width: '100%',
    height: '100%',
  },
  copy: {
    marginTop: 18,
    marginBottom: 58,
  },
  heading: {
    fontSize: 30,
    fontWeight: '600',
    color: '#111111',
    marginBottom: 10,
  },
  description: {
    fontSize: 15,
    color: '#1F2937',
    lineHeight: 21,
    maxWidth: 330,
  },
  button: {
    position: 'absolute',
    right: 24,
    bottom: 22,
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#4078FF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: '#DCE6FF',
  },
});
