import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Image,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const SAMPLE_CHATS = [
  {
    id: '1',
    name: 'Saved Messages',
    lastMessage: 'Course project notes & Expo links',
    time: '12:45 PM',
    avatarText: 'SM',
    avatarColor: '#24A1DE',
    avatarSource: null,
  },
  {
    id: '2',
    name: 'Mobile Dev Group',
    lastMessage: 'Nadia: Did you finish screen 4?',
    time: '11:20 AM',
    avatarText: 'MD',
    avatarColor: '#5B8DEF',
    avatarSource: null,
  },
  {
    id: '3',
    name: 'Layla Hassan',
    lastMessage: 'See you at the lab tomorrow!',
    time: '10:05 AM',
    avatarText: 'LH',
    avatarColor: '#E57373',
    avatarSource: null,
  },
  {
    id: '4',
    name: 'Tariq Mansour',
    lastMessage: 'Thanks for sharing the sample data.',
    time: 'Yesterday',
    avatarText: 'TM',
    avatarColor: '#66BB6A',
    avatarSource: null,
  },
  {
    id: '5',
    name: 'UI/UX Design Hub',
    lastMessage: 'New Android theme guidelines posted',
    time: 'Yesterday',
    avatarText: 'UI',
    avatarColor: '#AB47BC',
    avatarSource: null,
  },
];

const SAMPLE_MESSAGES = [
  {
    id: 'm1',
    chatId: '2',
    chatName: 'Mobile Dev Group',
    sender: 'Nadia',
    text: 'Did you finish screen 4 and start global search?',
    time: '11:20 AM',
    avatarText: 'MD',
    avatarColor: '#5B8DEF',
  },
  {
    id: 'm2',
    chatId: '3',
    chatName: 'Layla Hassan',
    sender: 'Layla',
    text: 'See you at the lab tomorrow to test navigation!',
    time: '10:05 AM',
    avatarText: 'LH',
    avatarColor: '#E57373',
  },
  {
    id: 'm3',
    chatId: '1',
    chatName: 'Saved Messages',
    sender: 'You',
    text: 'Remember to push the 20 screens prototype to GitHub.',
    time: 'Yesterday',
    avatarText: 'SM',
    avatarColor: '#24A1DE',
  },
  {
    id: 'm4',
    chatId: '4',
    chatName: 'Tariq Mansour',
    sender: 'Tariq',
    text: 'Thanks for sharing the sample data for local chats.',
    time: 'Yesterday',
    avatarText: 'TM',
    avatarColor: '#66BB6A',
  },
  {
    id: 'm5',
    chatId: '5',
    chatName: 'UI/UX Design Hub',
    sender: 'Admin',
    text: 'New Android theme guidelines posted for message bubbles.',
    time: 'Yesterday',
    avatarText: 'UI',
    avatarColor: '#AB47BC',
  },
];

export default function GlobalSearch({ navigation }) {
  const [query, setQuery] = useState('');

  const trimmedQuery = query.trim().toLowerCase();

  const matchingChats = trimmedQuery
    ? SAMPLE_CHATS.filter(
        (chat) =>
          chat.name.toLowerCase().includes(trimmedQuery) ||
          chat.lastMessage.toLowerCase().includes(trimmedQuery)
      )
    : SAMPLE_CHATS;

  const matchingMessages = trimmedQuery
    ? SAMPLE_MESSAGES.filter(
        (msg) =>
          msg.text.toLowerCase().includes(trimmedQuery) ||
          msg.chatName.toLowerCase().includes(trimmedQuery) ||
          msg.sender.toLowerCase().includes(trimmedQuery)
      )
    : SAMPLE_MESSAGES;

  const openChatById = (chatId, fallbackName, highlightedMessage = null) => {
    const foundChat = SAMPLE_CHATS.find((c) => c.id === chatId) || {
      id: chatId,
      name: fallbackName,
    };

    if (navigation) {
      navigation.navigate('ChatRoom', {
        chat: foundChat,
        highlightedMessage,
      });
    } else {
      Alert.alert(
        foundChat.name,
        highlightedMessage || `Opening ${foundChat.name}...`
      );
    }
  };

  const renderChatItem = ({ item }) => (
    <TouchableOpacity
      style={styles.resultRow}
      activeOpacity={0.7}
      onPress={() => openChatById(item.id, item.name)}
    >
      {item.avatarSource ? (
        <Image
          source={item.avatarSource}
          style={styles.avatarImage}
          resizeMode="cover"
        />
      ) : (
        <View style={[styles.avatarCircle, { backgroundColor: item.avatarColor }]}>
          <Text style={styles.avatarText}>{item.avatarText}</Text>
        </View>
      )}

      <View style={styles.resultInfo}>
        <Text style={styles.resultTitle} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={styles.resultSubtitle} numberOfLines={1}>
          {item.lastMessage}
        </Text>
      </View>

      <Text style={styles.timeText}>{item.time}</Text>
    </TouchableOpacity>
  );

  const renderMessageItem = ({ item }) => (
    <TouchableOpacity
      style={styles.resultRow}
      activeOpacity={0.7}
      onPress={() => openChatById(item.chatId, item.chatName, item.text)}
    >
      <View style={[styles.avatarCircle, { backgroundColor: item.avatarColor }]}>
        <Text style={styles.avatarText}>{item.avatarText}</Text>
      </View>

      <View style={styles.resultInfo}>
        <View style={styles.messageTopRow}>
          <Text style={styles.resultTitle} numberOfLines={1}>
            {item.chatName}
          </Text>
          <Text style={styles.timeText}>{item.time}</Text>
        </View>
        <Text style={styles.resultSubtitle} numberOfLines={2}>
          {item.sender}: {item.text}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const hasNoResults =
    trimmedQuery.length > 0 &&
    matchingChats.length === 0 &&
    matchingMessages.length === 0;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#517DA2" />

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.iconBtn}
          onPress={() => {
            if (navigation && navigation.canGoBack()) {
              navigation.goBack();
            } else if (navigation) {
              navigation.navigate('ChatList');
            }
          }}
        >
          <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
        </TouchableOpacity>

        <TextInput
          style={styles.searchInput}
          value={query}
          onChangeText={setQuery}
          placeholder="Search chats and messages..."
          placeholderTextColor="#D6E6F2"
          autoFocus
        />

        {query.length > 0 && (
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => setQuery('')}
          >
            <Ionicons name="close" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={[{ key: 'sections' }]}
        renderItem={() => (
          <View style={styles.contentContainer}>
            {hasNoResults ? (
              <View style={styles.emptyState}>
                <Ionicons name="search-outline" size={44} color="#B0BEC5" />
                <Text style={styles.emptyTitle}>No results found</Text>
                <Text style={styles.emptySubtitle}>
                  Try searching for another chat name or message keyword.
                </Text>
              </View>
            ) : (
              <>

                <View style={styles.sectionHeader}>
                  <Text style={styles.sectionTitle}>Chats</Text>
                  <Text style={styles.sectionCount}>{matchingChats.length}</Text>
                </View>

                {matchingChats.length > 0 ? (
                  matchingChats.map((chat) => (
                    <React.Fragment key={`chat-${chat.id}`}>
                      {renderChatItem({ item: chat })}
                    </React.Fragment>
                  ))
                ) : (
                  <Text style={styles.noSectionItemText}>No matching chats</Text>
                )}
                <View style={[styles.sectionHeader, styles.messagesSectionHeader]}>
                  <Text style={styles.sectionTitle}>Messages</Text>
                  <Text style={styles.sectionCount}>
                    {matchingMessages.length}
                  </Text>
                </View>

                {matchingMessages.length > 0 ? (
                  matchingMessages.map((msg) => (
                    <React.Fragment key={`msg-${msg.id}`}>
                      {renderMessageItem({ item: msg })}
                    </React.Fragment>
                  ))
                ) : (
                  <Text style={styles.noSectionItemText}>
                    No matching messages
                  </Text>
                )}
              </>
            )}
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    backgroundColor: '#517DA2',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 10,
    elevation: 4,
  },
  iconBtn: {
    padding: 6,
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 16,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  contentContainer: {
    paddingBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F4F6F8',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 0.6,
    borderBottomColor: '#E0E4E8',
  },
  messagesSectionHeader: {
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#517DA2',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  sectionCount: {
    fontSize: 12,
    fontWeight: '600',
    color: '#707579',
  },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderBottomWidth: 0.6,
    borderBottomColor: '#ECEFF1',
  },
  avatarImage: {
    width: 46,
    height: 46,
    borderRadius: 23,
    overflow: 'hidden',
    marginRight: 12,
  },
  avatarCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  resultInfo: {
    flex: 1,
  },
  messageTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  resultTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 2,
  },
  resultSubtitle: {
    fontSize: 13,
    color: '#707579',
  },
  timeText: {
    fontSize: 12,
    color: '#8E959E',
    marginLeft: 8,
  },
  noSectionItemText: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 13,
    color: '#8E959E',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 64,
    paddingHorizontal: 28,
  },
  emptyTitle: {
    marginTop: 12,
    fontSize: 17,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  emptySubtitle: {
    marginTop: 6,
    fontSize: 14,
    color: '#707579',
    textAlign: 'center',
  },
});