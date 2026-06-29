import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Wallet, CreditCard, Banknote } from 'lucide-react-native';

const transactions = [
  { id: 1, title: 'Loan Payment', amount: '-$450.00', date: 'Today, 10:30 AM', type: 'debit', icon: CreditCard },
  { id: 2, title: 'Salary Deposit', amount: '+$3,200.00', date: 'Yesterday, 9:00 AM', type: 'credit', icon: Banknote },
  { id: 3, title: 'Credit Card Bill', amount: '-$1,200.00', date: 'Jun 25, 2024', type: 'debit', icon: CreditCard },
  { id: 4, title: 'Investment Return', amount: '+$180.50', date: 'Jun 22, 2024', type: 'credit', icon: Wallet },
  { id: 5, title: 'Utility Payment', amount: '-$85.00', date: 'Jun 20, 2024', type: 'debit', icon: CreditCard },
];

export default function HistoryScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>History</Text>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Total Balance</Text>
          <Text style={styles.summaryAmount}>$12,450.00</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Transactions</Text>
        {transactions.map((tx) => (
          <View key={tx.id} style={styles.transactionItem}>
            <View style={[styles.txIcon, { backgroundColor: tx.type === 'credit' ? '#DCFCE7' : '#FEE2E2' }]}>
              <tx.icon size={20} color={tx.type === 'credit' ? '#22C55E' : '#EF4444'} />
            </View>
            <View style={styles.txContent}>
              <Text style={styles.txTitle}>{tx.title}</Text>
              <Text style={styles.txDate}>{tx.date}</Text>
            </View>
            <Text style={[styles.txAmount, { color: tx.type === 'credit' ? '#22C55E' : '#EF4444' }]}>
              {tx.amount}
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    paddingBottom: 130,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 20,
  },
  summaryCard: {
    backgroundColor: '#4A7FFF',
    borderRadius: 20,
    padding: 24,
  },
  summaryLabel: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 8,
  },
  summaryAmount: {
    fontSize: 32,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  section: {
    paddingHorizontal: 24,
    paddingTop: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 16,
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  txIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  txContent: {
    flex: 1,
  },
  txTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
  },
  txDate: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 2,
  },
  txAmount: {
    fontSize: 15,
    fontWeight: '700',
  },
});
