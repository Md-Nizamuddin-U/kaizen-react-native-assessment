import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import AvatarBadge from '@/components/AvatarBadge';

const messages = [
  {
    id: 1,
    name: 'Premium Credit Solutions',
    preview: 'Payment confirmed! Your receipt will arrive in your email shortly.',
    time: '2hr ago',
    status: '#64D82E',
    initials: 'PC',
    colors: ['#B8D9FF', '#1D4F7A'] as [string, string],
  },
  {
    id: 2,
    name: 'Standard Payment Services',
    preview: 'We got your request. It is under review and you will be notified once approved.',
    time: '2day ago',
    status: '#FF9F1C',
    initials: 'SP',
    colors: ['#E5ECF4', '#8797A8'] as [string, string],
  },
  {
    id: 3,
    name: 'Basic Financial Support',
    preview: 'Payment recorded successfully. A confirmation email and SMS are on the way.',
    time: '2day ago',
    status: '#CBD1DB',
    initials: 'BF',
    colors: ['#EEF2F7', '#50708F'] as [string, string],
  },
  {
    id: 4,
    name: 'Nova Finance Group',
    preview: 'Your payment went through! We have sent a confirmation email.',
    time: '',
    status: '#64D82E',
    initials: 'NF',
    colors: ['#BDE9FF', '#347AA4'] as [string, string],
  },
];

export default function MessagesScreen() {
  const router = useRouter();

  return (
    <View style={styles.page}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.navButton} onPress={() => router.back()} activeOpacity={0.75}>
          <ChevronLeft size={19} color="#222733" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Messages</Text>
        <TouchableOpacity style={styles.navButton} activeOpacity={0.75}>
          <ChevronRight size={19} color="#222733" />
        </TouchableOpacity>
      </View>

      <View style={styles.body}>
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search Your messages"
            placeholderTextColor="#B9BFCB"
          />
          <Search size={16} color="#A9B0BE" />
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.listContent}>
          <View style={styles.dateRow}>
            <Text style={styles.dateText}>Today</Text>
            <Text style={styles.dateText}>12/10/24</Text>
          </View>

          {messages.slice(0, 3).map((msg) => (
            <TouchableOpacity key={msg.id} style={styles.messageCard} activeOpacity={0.75}>
              <AvatarBadge initials={msg.initials} colors={msg.colors} size={35} />
              <View style={styles.messageContent}>
                <View style={styles.messageTop}>
                  <Text style={styles.contactName} numberOfLines={1}>{msg.name}</Text>
                  <View style={[styles.statusDot, { backgroundColor: msg.status }]} />
                </View>
                <Text style={styles.previewText} numberOfLines={2}>{msg.preview}</Text>
                <Text style={styles.timeText}>{msg.time}</Text>
              </View>
            </TouchableOpacity>
          ))}

          <Text style={[styles.dateText, styles.previousDate]}>12/10/24</Text>
          <TouchableOpacity style={styles.messageCard} activeOpacity={0.75}>
            <AvatarBadge initials={messages[3].initials} colors={messages[3].colors} size={35} />
            <View style={styles.messageContent}>
              <View style={styles.messageTop}>
                <Text style={styles.contactName} numberOfLines={1}>{messages[3].name}</Text>
                <View style={[styles.statusDot, { backgroundColor: messages[3].status }]} />
              </View>
              <Text style={styles.previewText} numberOfLines={2}>{messages[3].preview}</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.newChatButton} activeOpacity={0.82}>
            <Text style={styles.newChatText}>Start a new chat</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#EDF2FF',
  },
  header: {
    paddingTop: 70,
    paddingHorizontal: 16,
    paddingBottom: 19,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  navButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9,
    backgroundColor: '#FFFFFF',
  },
  headerTitle: {
    color: '#111827',
    fontSize: 22,
    fontWeight: '800',
  },
  body: {
    flex: 1,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingTop: 14,
  },
  searchContainer: {
    height: 38,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EEF1F6',
    borderRadius: 19,
    paddingHorizontal: 15,
  },
  searchInput: {
    flex: 1,
    color: '#1F2937',
    fontSize: 14,
  },
  listContent: {
    paddingTop: 15,
    paddingBottom: 128,
  },
  dateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 7,
  },
  dateText: {
    color: '#5D6472',
    fontSize: 12,
  },
  previousDate: {
    marginTop: 9,
    marginBottom: 7,
  },
  messageCard: {
    minHeight: 77,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    borderWidth: 1,
    borderColor: '#EEF1F6',
    borderRadius: 18,
    paddingHorizontal: 13,
    paddingVertical: 14,
    marginBottom: 11,
    backgroundColor: '#FFFFFF',
  },
  messageContent: {
    flex: 1,
  },
  messageTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  contactName: {
    flex: 1,
    color: '#222733',
    fontSize: 15,
    fontWeight: '800',
  },
  statusDot: {
    width: 9,
    height: 9,
    borderRadius: 4.5,
  },
  previewText: {
    marginTop: 3,
    color: '#A1A7B2',
    fontSize: 12,
    lineHeight: 16,
  },
  timeText: {
    alignSelf: 'flex-end',
    marginTop: 2,
    color: '#A1A7B2',
    fontSize: 12,
  },
  newChatButton: {
    height: 43,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9,
    backgroundColor: '#4078FF',
    marginTop: 0,
  },
  newChatText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
});
