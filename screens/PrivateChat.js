import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Image,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppearance } from '../AppearanceContext';

const INITIAL_MESSAGES = [
  {
    id: 'msg-1',
    text: 'Hi',
    time: '10:01 AM',
    isOutgoing: false,
    isRead: true,
  },
  {
    id: 'msg-2',
    text: 'Hi, how are you?',
    time: '10:02 AM',
    isOutgoing: true,
    isRead: true,
  },
];

const formatCurrentTime = () => {
  const now = new Date();
  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;
  return `${hours}:${minutes} ${ampm}`;
};

export default function PrivateChat({ navigation, route }) {
  const { appearance } = useAppearance();

  const isDark = appearance?.theme === 'dark';
  const accentColor = appearance?.accentColor || '#517DA2';
  const messageFontSize =
    appearance?.textSize === 'small'
      ? 13
      : appearance?.textSize === 'large'
      ? 17.5
      : 15;

  const palette = {
    chatBg: isDark ? '#0E161E' : '#E6EBEE',
    incomingBubble: isDark ? '#182533' : '#FFFFFF',
    outgoingBubble: isDark ? accentColor : '#EFFDDE',
    incomingText: isDark ? '#E9EDEF' : '#1A1A1A',
    outgoingText: isDark ? '#FFFFFF' : '#1A1A1A',
    incomingTime: isDark ? '#9BA7B0' : '#707579',
    outgoingTime: isDark ? 'rgba(255, 255, 255, 0.82)' : '#707579',
    composerBg: isDark ? '#17212B' : '#FFFFFF',
    composerBorder: isDark ? '#23303D' : '#D6DCE0',
    inputText: isDark ? '#E9EDEF' : '#1A1A1A',
    placeholder: isDark ? '#8696A0' : '#9AA0A6',
    iconMuted: isDark ? '#9BA7B0' : '#707579',
  };

  const chat = route?.params?.chat || {
    id: 'c3',
    name: 'Layla Hassan',
    status: 'online',
    avatarSource: require('../assets/user1.jpeg'),
    avatarColor: '#5B8DEF',
  };

  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [draftText, setDraftText] = useState('');
  const flatListRef = useRef(null);

  const handleSendMessage = () => {
    const trimmed = draftText.trim();
    if (!trimmed) return;

    const newMessage = {
      id: `msg-${Date.now()}`,
      text: trimmed,
      time: formatCurrentTime(),
      isOutgoing: true,
      isRead: true,
    };

    setMessages((prev) => [...prev, newMessage]);
    setDraftText('');

    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 80);
  };

  const openContactProfile = () => {
    if (navigation) {
      navigation.navigate('ContactProfile', { contact: chat });
    } else {
      Alert.alert(chat.name, `Status: ${chat.status || 'online'}`);
    }
  };

  const renderMessageBubble = ({ item }) => {
    return (
      <View
        style={[
          styles.messageWrapper,
          item.isOutgoing ? styles.outgoingWrapper : styles.incomingWrapper,
        ]}
      >
        <View
          style={[
            styles.bubble,
            item.isOutgoing
              ? [
                  styles.outgoingBubble,
                  { backgroundColor: palette.outgoingBubble },
                ]
              : [
                  styles.incomingBubble,
                  { backgroundColor: palette.incomingBubble },
                ],
          ]}
        >
          <Text
            style={[
              styles.messageText,
              {
                color: item.isOutgoing
                  ? palette.outgoingText
                  : palette.incomingText,
                fontSize: messageFontSize,
                lineHeight: Math.round(messageFontSize * 1.35),
              },
            ]}
          >
            {item.text}
          </Text>

          <View style={styles.metaRow}>
            <Text
              style={[
                styles.timeText,
                {
                  color: item.isOutgoing
                    ? palette.outgoingTime
                    : palette.incomingTime,
                },
              ]}
            >
              {item.time}
            </Text>
            {item.isOutgoing && (
              <Ionicons
                name="checkmark-done"
                size={15}
                color={
                  isDark
                    ? '#FFFFFF'
                    : item.isRead
                    ? '#4FAE4E'
                    : '#8E959E'
                }
                style={styles.readIcon}
              />
            )}
          </View>
        </View>
      </View>
    );
  };

  const initials = (chat.name || 'U')
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: palette.chatBg }]}
    >
      <StatusBar barStyle="light-content" backgroundColor={accentColor} />

      <View style={[styles.header, { backgroundColor: accentColor }]}>
        <TouchableOpacity
          style={styles.backBtn}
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

        <TouchableOpacity
          style={styles.headerProfileTouch}
          activeOpacity={0.75}
          onPress={openContactProfile}
        >
          {chat.avatarSource ? (
            <Image
              source={chat.avatarSource}
              style={styles.headerAvatar}
              resizeMode="cover"
            />
          ) : (
            <View
              style={[
                styles.headerAvatarFallback,
                { backgroundColor: chat.avatarColor || '#24A1DE' },
              ]}
            >
              <Text style={styles.headerAvatarText}>{initials}</Text>
            </View>
          )}

          <View style={styles.headerTextBox}>
            <Text style={styles.headerName} numberOfLines={1}>
              {chat.name}
            </Text>
            <Text style={styles.headerStatus} numberOfLines={1}>
              {chat.status || 'online'}
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.headerActionBtn}
          onPress={openContactProfile}
        >
          <Ionicons name="ellipsis-vertical" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        style={styles.flexOne}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderMessageBubble}
          contentContainerStyle={styles.messagesList}
          onContentSizeChange={() =>
            flatListRef.current?.scrollToEnd({ animated: false })
          }
        />

        <View
          style={[
            styles.composerBar,
            {
              backgroundColor: palette.composerBg,
              borderTopColor: palette.composerBorder,
            },
          ]}
        >
          <TouchableOpacity
            style={styles.attachBtn}
            onPress={() =>
              Alert.alert('Attachments', 'Local media attachment prototype.')
            }
          >
            <Ionicons name="attach" size={22} color={palette.iconMuted} />
          </TouchableOpacity>

          <TextInput
            style={[styles.composerInput, { color: palette.inputText }]}
            value={draftText}
            onChangeText={setDraftText}
            placeholder="Message"
            placeholderTextColor={palette.placeholder}
            multiline
          />

          <TouchableOpacity
            style={styles.sendBtn}
            activeOpacity={0.8}
            onPress={handleSendMessage}
          >
            <Ionicons
              name={draftText.trim() ? 'send' : 'mic-outline'}
              size={22}
              color={draftText.trim() ? accentColor : palette.iconMuted}
            />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flexOne: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: '#E6EBEE',
  },
  header: {
    backgroundColor: '#517DA2',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 10,
    elevation: 4,
  },
  backBtn: {
    padding: 6,
  },
  headerProfileTouch: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 4,
  },
  headerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
    marginRight: 10,
  },
  headerAvatarFallback: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  headerAvatarText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  headerTextBox: {
    flex: 1,
  },
  headerName: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
  headerStatus: {
    color: '#D6E6F2',
    fontSize: 12,
    marginTop: 1,
  },
  headerActionBtn: {
    padding: 6,
  },
  messagesList: {
    paddingHorizontal: 12,
    paddingVertical: 14,
  },
  messageWrapper: {
    marginBottom: 8,
    flexDirection: 'row',
  },
  incomingWrapper: {
    justifyContent: 'flex-start',
  },
  outgoingWrapper: {
    justifyContent: 'flex-end',
  },
  bubble: {
    maxWidth: '78%',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 6,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 1,
  },
  incomingBubble: {
    backgroundColor: '#FFFFFF',
    borderBottomLeftRadius: 3,
  },
  outgoingBubble: {
    backgroundColor: '#EFFDDE',
    borderBottomRightRadius: 3,
  },
  messageText: {
    fontSize: 15,
    color: '#1A1A1A',
    lineHeight: 20,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 4,
  },
  timeText: {
    fontSize: 11,
    color: '#707579',
  },
  readIcon: {
    marginLeft: 4,
  },
  composerBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderTopWidth: 0.6,
    borderTopColor: '#D6DCE0',
  },
  attachBtn: {
    padding: 8,
  },
  composerInput: {
    flex: 1,
    fontSize: 15,
    color: '#1A1A1A',
    maxHeight: 110,
    paddingHorizontal: 8,
    paddingVertical: 8,
  },
  sendBtn: {
    padding: 8,
  },
});