import { StyleSheet, Text, View } from 'react-native';
import { CalendarDays } from 'lucide-react-native';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';

interface CreditScoreGaugeProps {
  score: number;
  maxScore: number;
  label: string;
  date: string;
}

export default function CreditScoreGauge({ score, maxScore, label, date }: CreditScoreGaugeProps) {
  const radius = 66;
  const strokeWidth = 5;
  const circumference = 2 * Math.PI * radius;
  const arc = circumference * 0.74;
  const progress = score / maxScore;

  return (
    <View style={styles.card}>
      <View style={styles.gauge}>
        <Svg width={178} height={126} viewBox="0 0 178 126">
          <Defs>
            <LinearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <Stop offset="0%" stopColor="#FF633F" />
              <Stop offset="50%" stopColor="#FFD330" />
              <Stop offset="72%" stopColor="#BDEA18" />
              <Stop offset="100%" stopColor="#E5E7EB" />
            </LinearGradient>
          </Defs>
          <Circle
            cx={89}
            cy={91}
            r={radius}
            stroke="#E4E7ED"
            strokeWidth={strokeWidth}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={`${arc} ${circumference}`}
            transform="rotate(160 89 91)"
          />
          <Circle
            cx={89}
            cy={91}
            r={radius}
            stroke="url(#scoreGradient)"
            strokeWidth={strokeWidth}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={`${arc * progress} ${circumference}`}
            transform="rotate(160 89 91)"
          />
        </Svg>
        <View style={styles.centerContent}>
          <Text style={styles.label}>{label}</Text>
          <Text style={styles.score}>{score}</Text>
          <Text style={styles.points}>+6pts</Text>
        </View>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.bound}>400</Text>
        <View style={styles.datePill}>
          <CalendarDays size={12} color="#A0A7B2" />
          <Text style={styles.dateText}>update on {date}</Text>
        </View>
        <Text style={styles.bound}>{maxScore}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    borderRadius: 19,
    backgroundColor: '#FFFFFF',
    paddingTop: 13,
    paddingBottom: 12,
  },
  gauge: {
    height: 126,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerContent: {
    position: 'absolute',
    top: 31,
    alignItems: 'center',
  },
  label: {
    color: '#6D7280',
    fontSize: 14,
  },
  score: {
    color: '#33364C',
    fontSize: 42,
    fontWeight: '800',
    lineHeight: 48,
  },
  points: {
    color: '#2ECD70',
    fontSize: 12,
    fontWeight: '700',
  },
  infoRow: {
    marginTop: -8,
    paddingHorizontal: 29,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bound: {
    color: '#5E6675',
    fontSize: 12,
  },
  datePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  dateText: {
    color: '#A0A7B2',
    fontSize: 12,
  },
});
