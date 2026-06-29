import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Bell, BotMessageSquare, CreditCard, HandCoins, Landmark, Plus } from 'lucide-react-native';
import Svg, { G, Line, Path, Text as SvgText } from 'react-native-svg';
import CreditScoreGauge from '@/components/CreditScoreGauge';
import { useUser } from '@/contexts/UserContext';

const chartData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  values: [662, 704, 698, 718, 672, 710, 711, 706, 699, 746, 722, 731, 726],
};

const actions = [
  { icon: CreditCard, label: 'Pay\nMoney', color: '#4078FF', bg: '#EEF3FF' },
  { icon: HandCoins, label: 'Loan\nRequest', color: '#20C997', bg: '#E9FBF5' },
  { icon: BotMessageSquare, label: 'Chat\nSupport', color: '#FF9D3D', bg: '#FFF3E8' },
  { icon: Landmark, label: 'Finance\nHub', color: '#9A78FF', bg: '#F1EDFF' },
];

function CreditHistoryChart() {
  const width = 330;
  const height = 178;
  const left = 36;
  const right = 14;
  const top = 16;
  const bottom = 32;
  const min = 650;
  const max = 850;
  const chartWidth = width - left - right;
  const chartHeight = height - top - bottom;

  const points = chartData.values.map((value, index) => {
    const x = left + (index / (chartData.values.length - 1)) * chartWidth;
    const y = top + ((max - value) / (max - min)) * chartHeight;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  const path = points
    .map((point, index) => `${index === 0 ? 'M' : 'L'}${point}`)
    .join(' ');

  return (
    <Svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`}>
      {[850, 800, 750, 700, 650].map((value) => {
        const y = top + ((max - value) / (max - min)) * chartHeight;
        return (
          <G key={value}>
            <SvgText x={10} y={y + 4} fill="#9EA5B3" fontSize={11}>
              {value}
            </SvgText>
            <Line x1={left} y1={y} x2={width - right} y2={y} stroke="#F0F2F7" strokeWidth={1} />
          </G>
        );
      })}

      <Path d={path} stroke="#4078FF" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" fill="none" />

      {chartData.labels.map((label, index) => {
        const x = left + (index / (chartData.labels.length - 1)) * chartWidth;
        return (
          <SvgText key={label} x={x} y={height - 9} fill="#9EA5B3" fontSize={11} textAnchor="middle">
            {label}
          </SvgText>
        );
      })}
    </Svg>
  );
}

export default function HomeScreen() {
  const { fullName } = useUser();
  const displayName = fullName || 'User';

  return (
    <View style={styles.page}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hi, {displayName}</Text>
            <Text style={styles.subtitle}>Your credit in excellent shape!</Text>
          </View>
          <TouchableOpacity style={styles.bellButton} activeOpacity={0.7}>
            <Bell size={17} color="#222733" />
            <View style={styles.badge} />
          </TouchableOpacity>
        </View>

        <CreditScoreGauge score={704} maxScore={850} label="Good" date="02 Oct 2024" />

        <View style={styles.actionsCard}>
          {actions.map((action) => (
            <TouchableOpacity key={action.label} style={styles.actionButton} activeOpacity={0.75}>
              <View style={[styles.actionIcon, { backgroundColor: action.bg }]}>
                <action.icon size={18} color={action.color} strokeWidth={2} />
              </View>
              <Text style={styles.actionLabel}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Credit Score History</Text>
        <View style={styles.chartCard}>
          <CreditHistoryChart />
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.fab} activeOpacity={0.82}>
        <Plus size={23} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#F2F5FF',
  },
  container: {
    flex: 1,
  },
  content: {
    paddingTop: 73,
    paddingBottom: 126,
  },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 13,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  greeting: {
    color: '#111827',
    fontSize: 25,
    fontWeight: '800',
  },
  subtitle: {
    color: '#969CA8',
    fontSize: 15,
    marginTop: 3,
  },
  bellButton: {
    width: 38,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 11,
    backgroundColor: '#FFFFFF',
  },
  badge: {
    position: 'absolute',
    top: 9,
    right: 10,
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#FF6B6B',
  },
  actionsCard: {
    marginHorizontal: 16,
    marginTop: 13,
    paddingVertical: 11,
    paddingHorizontal: 9,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    width: '24%',
    alignItems: 'center',
  },
  actionIcon: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    marginBottom: 5,
  },
  actionLabel: {
    color: '#5C6472',
    fontSize: 12,
    lineHeight: 15,
    textAlign: 'center',
    fontWeight: '600',
  },
  sectionTitle: {
    marginHorizontal: 16,
    marginTop: 17,
    marginBottom: 8,
    color: '#222733',
    fontSize: 16,
    fontWeight: '800',
  },
  chartCard: {
    marginHorizontal: 16,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
    paddingTop: 6,
    paddingHorizontal: 4,
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 71,
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    backgroundColor: '#4078FF',
  },
});
