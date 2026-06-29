import { StyleSheet, Text, View } from 'react-native';
import { WalletCards } from 'lucide-react-native';

export default function FinanceScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.iconWrap}>
        <WalletCards size={24} color="#4078FF" />
      </View>
      <Text style={styles.title}>Finance Hub</Text>
      <Text style={styles.copy}>Static preview screen ready for your asset and content pass.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    backgroundColor: '#F2F5FF',
  },
  iconWrap: {
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    marginBottom: 14,
  },
  title: {
    color: '#111827',
    fontSize: 20,
    fontWeight: '800',
  },
  copy: {
    marginTop: 8,
    color: '#7A8291',
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
  },
});
