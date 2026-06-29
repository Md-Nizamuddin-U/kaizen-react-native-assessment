import { StyleSheet, View } from 'react-native';
import Svg, {
  Circle,
  Ellipse,
  G,
  Line,
  Path,
  Polygon,
  Rect,
} from 'react-native-svg';

export default function OnboardingIllustration() {
  return (
    <View style={styles.wrap}>
      <Svg width="100%" height="100%" viewBox="0 0 285 300">
        <Ellipse cx={200} cy={141} rx={96} ry={94} fill="#DCE6FF" />
        <Circle cx={69} cy={157} r={73} fill="#DCE6FF" />
        <Path
          d="M22 195C56 69 155 127 219 88C247 72 274 92 284 139"
          fill="none"
          stroke="#98A6C4"
          strokeWidth={1}
          strokeDasharray="4 5"
        />
        <Path
          d="M62 253C110 252 143 214 161 169C178 126 215 110 256 123"
          fill="none"
          stroke="#B1BDD5"
          strokeWidth={1}
          strokeDasharray="4 5"
        />

        <G transform="translate(51 54)">
          <Path d="M28 0C49 8 60 28 56 55L28 68L0 55C-4 28 7 8 28 0Z" fill="#FFFFFF" />
          <Path d="M28 0C43 6 53 18 56 36C37 46 19 41 2 25C6 12 15 4 28 0Z" fill="#03050A" />
          <Path d="M10 58L1 88L21 69Z" fill="#03050A" />
          <Path d="M46 58L55 88L35 69Z" fill="#03050A" />
          <Path d="M28 67L21 97L35 97Z" fill="#FF8A3D" />
          <Circle cx={28} cy={50} r={10} fill="#EEF3FF" stroke="#4078FF" strokeWidth={2} />
          <Line x1={28} y1={68} x2={28} y2={97} stroke="#111827" strokeWidth={2} />
        </G>

        <G transform="translate(95 154)">
          <Path d="M38 52C17 41 4 25 0 3C24 0 47 8 68 30L75 62Z" fill="#4B78F8" />
          <Path d="M42 48C42 23 51 8 69 3C89 18 98 38 95 65L62 72Z" fill="#668CFF" />
          <Path d="M23 59L8 102C16 112 29 105 33 94L50 63Z" fill="#FFFFFF" stroke="#111827" strokeWidth={1.2} />
          <Path d="M57 64L47 115C55 124 69 119 72 107L84 67Z" fill="#FFFFFF" stroke="#111827" strokeWidth={1.2} />
          <Path d="M20 55L8 98" stroke="#4D79EF" strokeWidth={8} strokeLinecap="round" />
          <Path d="M59 63L51 107" stroke="#4D79EF" strokeWidth={8} strokeLinecap="round" />
          <Path d="M18 102C8 113 -2 118 -13 113C-6 101 4 96 16 96Z" fill="#FFFFFF" stroke="#111827" strokeWidth={1.2} />
          <Path d="M54 116C46 127 34 131 23 124C30 112 41 108 53 109Z" fill="#FFFFFF" stroke="#111827" strokeWidth={1.2} />
          <Path d="M77 16C101 24 125 15 137-9C150 8 151 31 140 51C118 58 99 52 83 35Z" fill="#111827" />
          <Path d="M85 29C99 41 116 44 136 38" stroke="#FFFFFF" strokeOpacity={0.55} strokeWidth={1} />
          <Path d="M70 14C74 0 84-10 99-17C105-2 102 12 91 24Z" fill="#05060B" />
          <Path d="M77 22L64 41C60 47 51 45 49 39L42 18" stroke="#111827" strokeWidth={1.5} fill="none" />
          <Path d="M42 18C31 15 25 8 22-3" stroke="#111827" strokeWidth={1.5} fill="none" />
          <Path d="M25 0C20-9 21-18 27-27" stroke="#111827" strokeWidth={1.5} fill="none" />
          <Path d="M31-11L37-25" stroke="#111827" strokeWidth={1.3} />
          <Path d="M37-10L40-22" stroke="#111827" strokeWidth={1.3} />
          <Circle cx={86} cy={-4} r={2} fill="#111827" />
          <Path d="M86 4C91 8 96 8 101 3" stroke="#111827" strokeWidth={1.2} fill="none" />
        </G>

        <Polygon points="199,245 268,271 200,293" fill="#03050A" />
        <Polygon points="200,249 251,268 200,268" fill="#FFFFFF" />
        <Polygon points="200,271 250,271 200,289" fill="#FFFFFF" />
        <Rect x={0} y={0} width={285} height={300} fill="transparent" />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: '100%',
    aspectRatio: 0.95,
  },
});
