import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

export default function KojoLogo() {
  return (
    <View style={styles.container}>
      <Text style={styles.wordmark}>KOJO</Text>
      <Svg width={78} height={24} viewBox="0 0 78 24" style={styles.smile}>
        <Path
          d="M13 7C25 22 52 22 65 7"
          stroke="#4078FF"
          strokeWidth={5}
          strokeLinecap="round"
          fill="none"
        />
        <Circle cx={11} cy={7} r={6} fill="#4078FF" />
        <Circle cx={67} cy={7} r={6} fill="#4078FF" />
        <Circle cx={11} cy={7} r={2.5} fill="#8EB0FF" />
        <Circle cx={67} cy={7} r={2.5} fill="#8EB0FF" />
      </Svg>
      <Text style={styles.tagline}>Ally in Debt</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  wordmark: {
    color: '#4078FF',
    fontSize: 33,
    fontWeight: '800',
    letterSpacing: 1,
    lineHeight: 38,
  },
  smile: {
    marginTop: -8,
    marginBottom: -1,
  },
  tagline: {
    color: '#2563FF',
    fontSize: 15,
    fontWeight: '500',
  },
});
