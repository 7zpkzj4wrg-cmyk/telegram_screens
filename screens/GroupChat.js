import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  FlatList,
  Image,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppearance } from '../AppearanceContext';

const PARTICIPANT_COLORS = ['#E53935', '#8E24AA', '#00897B'];

const DEFAULT_PARTICIPANTS = [
  {
    id: 'p1',
    name: 'Nadia',
    role: 'Admin',
    status: 'online',
    color: PARTICIPANT_COLORS[0],
    avatar: require('../assets/user1.jpeg'),
  },
  {
    id: 'p2',
    name: 'Tariq',
    role: 'Member',
    status: 'last seen recently',
    color: PARTICIPANT_COLORS[1],
    avatar: require('../assets/user2.jpeg'),
  },
  {
    id: 'p3',
    name: 'Amira',
    role: 'Member',
    status: 'last seen 15m ago',
    color: PARTICIPANT_COLORS[2],
    avatar: require('../assets/user3.jpeg'),
  },
  {
    id: 'p-you',
    name: 'You',
    role: 'Member',
    status: 'online',
    color: '#517DA2',
    avatar: null,
  },
];

const buildGroupMediaList = (groupName = '') => {
  const lower = String(groupName).trim().toLowerCase();
  const isUiUx =
    lower.includes('ui') || lower.includes('ux') || lower.includes('design');
  const isMobileDev = lower.includes('mobile') || lower.includes('dev');

  if (isUiUx) {
    return [
      {
        id: 'gm1',
        sender: 'Tariq',
        date: 'Yesterday • 04:25 PM',
        caption: 'Spacing & header alignment',
        source: require('../assets/uiUx.jpg'),
      },
      {
        id: 'gm2',
        sender: 'Nadia',
        date: 'Yesterday • 04:10 PM',
        caption: 'Color palette & typography preview',
        source: require('../assets/user1.jpeg'),
      },
      {
        id: 'gm3',
        sender: 'Amira',
        date: 'Yesterday • 04:40 PM',
        caption: '',
        source: require('../assets/user3.jpeg'),
      },
    ];
  }

  if (isMobileDev) {
    return [
      {
        id: 'gm1',
        sender: 'Tariq',
        date: 'Today • 11:15 AM',
        caption: 'Group screen test',
        source: require('../assets/dev.png'),
      },
      {
        id: 'gm2',
        sender: 'Nadia',
        date: 'Today • 11:10 AM',
        caption: 'Screen 4 layout preview',
        source: require('../assets/user1.jpeg'),
      },
      {
        id: 'gm3',
        sender: 'Amira',
        date: 'Today • 11:20 AM',
        caption: '',
        source: require('../assets/user3.jpeg'),
      },
    ];
  }

  return [];
};

const buildMessagesForChatListGroups = (group) => {
  const rawName = (group?.name || 'Mobile Dev Group').trim();
  const lower = rawName.toLowerCase();
  const isUiUx =
    lower.includes('ui') || lower.includes('ux') || lower.includes('design');
  const isMobileDev =
    lower.includes('mobile') ||
    lower.includes('dev') ||
    rawName === 'Mobile Dev Group';

  if (!isUiUx && !isMobileDev) {
    return [];
  }

  const participants =
    Array.isArray(group?.members) && group.members.length > 0
      ? group.members
      : DEFAULT_PARTICIPANTS;

  const p1 = participants[0] || DEFAULT_PARTICIPANTS[0];
  const p2 = participants[1] || DEFAULT_PARTICIPANTS[1];
  const p3 = participants[2] || DEFAULT_PARTICIPANTS[2];

  if (isUiUx) {
    return [
      {
        id: 'sep-1',
        type: 'date',
        label: 'Yesterday',
      },
      {
        id: 'm-1',
        type: 'message',
        incoming: true,
        senderName: p1.name || 'Nadia',
        senderColor: p1.color || PARTICIPANT_COLORS[0],
        avatar: p1.avatar || require('../assets/user1.jpeg'),
        text: 'شو رأيكم بتناسق الألوان وحجم الخطوط في الواجهات الجديدة؟ 🎨',
        time: '04:10 PM',
      },
      {
        id: 'm-2',
        type: 'message',
        incoming: true,
        senderName: p2.name || 'Tariq',
        senderColor: p2.color || PARTICIPANT_COLORS[1],
        avatar: p2.avatar || require('../assets/user2.jpeg'),
        text: 'عدّلت تباعد الأزرار والبطاقات لتكون أوضح على أندرويد، شوفوا اللقطة:',
        time: '04:25 PM',
        imageSource: require('../assets/uiUx.jpg'),
        caption: 'Android spacing preview',
      },
      {
        id: 'm-3',
        type: 'message',
        incoming: true,
        senderName: p3.name || 'Amira',
        senderColor: p3.color || PARTICIPANT_COLORS[2],
        avatar: p3.avatar || require('../assets/user3.jpeg'),
        text: group?.lastMessage || 'New Android theme guidelines posted',
        time: group?.time || 'Yesterday',
      },
    ];
  }

  return [
    {
      id: 'sep-1',
      type: 'date',
      label: 'Today',
    },
    {
      id: 'm-1',
      type: 'message',
      incoming: true,
      senderName: p1.name || 'Nadia',
      senderColor: p1.color || PARTICIPANT_COLORS[0],
      avatar: p1.avatar || require('../assets/user1.jpeg'),
      text: 'أهلاً يا جماعة 💻 كيف ماشي معكم الكود والتنقل بين الشاشات؟',
      time: '11:10 AM',
    },
    {
      id: 'm-2',
      type: 'message',
      incoming: true,
      senderName: p2.name || 'Tariq',
      senderColor: p2.color || PARTICIPANT_COLORS[1],
      avatar: p2.avatar || require('../assets/user2.jpeg'),
      text: 'ظبطت ربط القروبات والوسائط، شوفوا لقطة الاختبار:',
      time: '11:15 AM',
      imageSource: require('../assets/dev.png'),
      caption: 'Group screen test',
    },
    {
      id: 'm-3',
      type: 'message',
      incoming: true,
      senderName: p3.name || 'Amira',
      senderColor: p3.color || PARTICIPANT_COLORS[2],
      avatar: p3.avatar || require('../assets/user3.jpeg'),
      text: group?.lastMessage || 'Nadia: Did you finish screen 4?',
      time: group?.time || '11:20 AM',
    },
  ];
};

export default function GroupChat({ navigation, route }) {
  const { appearance } = useAppearance();

  const isDark = appearance?.theme === 'dark';
  const accentColor = appearance?.accentColor || '#517DA2';
  const messageFontSize =
    appearance?.textSize === 'small'
      ? 13
      : appearance?.textSize === 'large'
      ? 17
      : 14.5;

  const palette = {
    chatBg: isDark ? '#0E161E' : '#E6EBEE',
    incomingBubble: isDark ? '#182533' : '#FFFFFF',
    outgoingBubble: isDark ? accentColor : '#EFFDDE',
    incomingText: isDark ? '#E9EDEF' : '#1A1A1A',
    outgoingText: isDark ? '#FFFFFF' : '#1A1A1A',
    incomingTime: isDark ? '#9BA7B0' : '#8E959E',
    outgoingTime: isDark ? 'rgba(255,255,255,0.82)' : '#6B8E5B',
    outgoingSender: isDark ? '#FFFFFF' : '#3B6E4C',
    datePillBg: isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(65, 85, 105, 0.45)',
    composerBg: isDark ? '#17212B' : '#FFFFFF',
    composerBorder: isDark ? '#23303D' : '#D5DCE2',
    inputText: isDark ? '#E9EDEF' : '#1A1A1A',
    placeholder: isDark ? '#8696A0' : '#8E959E',
    sendIdleBg: isDark ? '#23303D' : '#EEF2F5',
    sendIdleIcon: isDark ? '#9BA7B0' : '#8E959E',
    mediaPlaceholderBg: isDark ? '#23303D' : '#ECEFF1',
    avatarPlaceholderBg: isDark ? '#23303D' : '#CFD8DC',
  };

  const incomingGroup = route?.params?.group;
  const incomingMembers = route?.params?.members;

  const isUiUxGroup =
    Boolean(incomingGroup?.name) &&
    (incomingGroup.name.toLowerCase().includes('ui') ||
      incomingGroup.name.toLowerCase().includes('ux') ||
      incomingGroup.name.toLowerCase().includes('design'));

  const group =
    incomingGroup && incomingGroup.name
      ? {
          avatarText: incomingGroup.name.slice(0, 2).toUpperCase(),
          avatarColor: accentColor,
          avatarSource: null,
          description: 'Group conversation.',
          ...incomingGroup,
          members:
            Array.isArray(incomingGroup.members) &&
            incomingGroup.members.length > 0
              ? incomingGroup.members
              : Array.isArray(incomingMembers) && incomingMembers.length > 0
              ? incomingMembers
              : DEFAULT_PARTICIPANTS,
        }
      : isUiUxGroup
      ? {
          id: '5',
          name: 'UI/UX Design Hub',
          lastMessage: 'New Android theme guidelines posted',
          time: 'Yesterday',
          avatarText: 'UI',
          avatarColor: '#AB47BC',
          avatarSource: null,
          membersCount: 4,
          description: 'Android UI/UX layouts, colors, and component reviews.',
          members: DEFAULT_PARTICIPANTS,
        }
      : {
          id: '2',
          name: 'Mobile Dev Group',
          lastMessage: 'Nadia: Did you finish screen 4?',
          time: '11:20 AM',
          avatarText: 'MD',
          avatarColor: '#5B8DEF',
          avatarSource: null,
          membersCount: 4,
          description: 'React Native & Expo Telegram clone project discussions.',
          members: DEFAULT_PARTICIPANTS,
        };

  const groupName = group.name;
  const groupAvatarSource = group.avatarSource || group.avatar || null;

  const rawMembers =
    Array.isArray(group.members) && group.members.length > 0
      ? group.members
      : DEFAULT_PARTICIPANTS;

  const hasYou = rawMembers.some(
    (m) => (m?.name || '').trim().toLowerCase() === 'you'
  );

  const membersList = hasYou
    ? rawMembers
    : [
        ...rawMembers,
        {
          id: 'p-you',
          name: 'You',
          role: 'Member',
          status: 'online',
          color: accentColor,
          avatar: null,
        },
      ];

  const membersCount = membersList.length;

  const mediaList = buildGroupMediaList(groupName);

  const [messages, setMessages] = useState(() =>
    buildMessagesForChatListGroups({ ...group, members: membersList })
  );
  const [inputText, setInputText] = useState('');

  const handleBack = () => {
    if (
      navigation &&
      typeof navigation.canGoBack === 'function' &&
      navigation.canGoBack()
    ) {
      navigation.goBack();
    } else if (navigation && typeof navigation.navigate === 'function') {
      navigation.navigate('ChatList');
    }
  };

  const handleOpenGroupInfo = () => {
    const payload = {
      group: {
        ...group,
        name: groupName,
        membersCount,
        members: membersList,
      },
    };

    if (navigation && typeof navigation.navigate === 'function') {
      try {
        navigation.navigate('GroupInfo', payload);
      } catch (e) {
        Alert.alert('Navigation Error', 'Check GroupInfo route name in App.js.');
      }
    } else {
      Alert.alert(groupName, `${membersCount} members`);
    }
  };

  const handleOpenMediaViewer = (selectedItem) => {
    if (!Array.isArray(mediaList) || mediaList.length === 0) {
      Alert.alert('No Media', 'There are no media items in this group yet.');
      return;
    }

    const foundIndex = selectedItem?.imageSource
      ? mediaList.findIndex((m) => m.source === selectedItem.imageSource)
      : 0;

    const initialIndex = foundIndex >= 0 ? foundIndex : 0;
    const contactParam = {
      name: groupName,
    };

    if (navigation && typeof navigation.navigate === 'function') {
      navigation.navigate('MediaViewer', {
        contact: contactParam,
        group: { ...group, name: groupName },
        isGroup: true,
        mediaList,
        initialIndex,
        media: mediaList[initialIndex],
      });
    }
  };

  const handleOpenSharedMedia = () => {
    const galleryRoute = route?.params?.sharedMediaRoute || 'ShardMedia';
    if (navigation && typeof navigation.navigate === 'function') {
      navigation.navigate(galleryRoute, {
        contact: { name: groupName },
        group: { ...group, name: groupName },
        isGroup: true,
        mediaList,
      });
    }
  };

  const handleSendMessage = () => {
    const trimmed = inputText.trim();
    if (!trimmed) return;

    const nowTime = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    const newMessage = {
      id: `gmsg-${Date.now()}`,
      type: 'message',
      incoming: false,
      senderName: 'You',
      text: trimmed,
      time: nowTime,
      read: false,
    };

    setMessages((prev) => [...prev, newMessage]);
    setInputText('');
  };

  const renderGroupAvatar = () => {
    if (groupAvatarSource) {
      return <Image source={groupAvatarSource} style={styles.headerAvatar} />;
    }
    return (
      <View
        style={[
          styles.headerAvatarCircle,
          { backgroundColor: group.avatarColor || accentColor },
        ]}
      >
        <Text style={styles.headerAvatarText}>
          {group.avatarText || groupName.slice(0, 2).toUpperCase()}
        </Text>
      </View>
    );
  };

  const renderItem = ({ item }) => {
    if (item.type === 'date') {
      return (
        <View style={styles.dateSeparatorContainer}>
          <View
            style={[styles.datePill, { backgroundColor: palette.datePillBg }]}
          >
            <Text style={styles.datePillText}>{item.label}</Text>
          </View>
        </View>
      );
    }

    if (item.incoming) {
      return (
        <View style={styles.incomingRow}>
          {item.avatar ? (
            <Image
              source={item.avatar}
              style={[
                styles.senderAvatar,
                { backgroundColor: palette.avatarPlaceholderBg },
              ]}
            />
          ) : (
            <View
              style={[
                styles.senderAvatarCircle,
                { backgroundColor: item.senderColor || accentColor },
              ]}
            >
              <Text style={styles.senderAvatarText}>
                {(item.senderName || 'M').slice(0, 2).toUpperCase()}
              </Text>
            </View>
          )}

          <View
            style={[
              styles.bubble,
              styles.incomingBubble,
              { backgroundColor: palette.incomingBubble },
            ]}
          >
            <Text
              style={[
                styles.senderNameText,
                { color: item.senderColor || accentColor },
              ]}
              numberOfLines={1}
            >
              {item.senderName}
            </Text>

            {item.imageSource && (
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => handleOpenMediaViewer(item)}
                style={styles.attachedImageBox}
              >
                <Image
                  source={item.imageSource}
                  style={[
                    styles.attachedImage,
                    { backgroundColor: palette.mediaPlaceholderBg },
                  ]}
                  resizeMode="cover"
                />
                <View style={styles.imageBadge}>
                  <Ionicons name="expand-outline" size={14} color="#FFFFFF" />
                  <Text style={styles.imageBadgeText}>View</Text>
                </View>
              </TouchableOpacity>
            )}

            <Text
              style={[
                styles.incomingText,
                {
                  color: palette.incomingText,
                  fontSize: messageFontSize,
                  lineHeight: Math.round(messageFontSize * 1.38),
                },
              ]}
            >
              {item.text}
            </Text>
            <Text style={[styles.incomingTime, { color: palette.incomingTime }]}>
              {item.time}
            </Text>
          </View>
        </View>
      );
    }

    return (
      <View style={styles.outgoingRow}>
        <View
          style={[
            styles.bubble,
            styles.outgoingBubble,
            { backgroundColor: palette.outgoingBubble },
          ]}
        >
          {item.senderName ? (
            <Text
              style={[
                styles.outgoingSenderName,
                { color: palette.outgoingSender },
              ]}
              numberOfLines={1}
            >
              {item.senderName}
            </Text>
          ) : null}

          <Text
            style={[
              styles.outgoingText,
              {
                color: palette.outgoingText,
                fontSize: messageFontSize,
                lineHeight: Math.round(messageFontSize * 1.38),
              },
            ]}
          >
            {item.text}
          </Text>

          <View style={styles.outgoingMeta}>
            <Text style={[styles.outgoingTime, { color: palette.outgoingTime }]}>
              {item.time}
            </Text>
            <Ionicons
              name={item.read ? 'checkmark-done' : 'checkmark'}
              size={15}
              color={isDark ? '#FFFFFF' : '#4CAF50'}
            />
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: palette.chatBg }]}
    >
      <StatusBar barStyle="light-content" backgroundColor={accentColor} />

      <View style={[styles.header, { backgroundColor: accentColor }]}>
        <TouchableOpacity
          style={styles.backBtn}
          activeOpacity={0.75}
          onPress={handleBack}
        >
          <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.headerInfoBtn}
          activeOpacity={0.75}
          onPress={handleOpenGroupInfo}
        >
          {renderGroupAvatar()}

          <View style={styles.headerTextBox}>
            <Text style={styles.headerTitle} numberOfLines={1}>
              {groupName}
            </Text>
            <Text style={styles.headerSubtitle} numberOfLines={1}>
              {membersCount} members
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.headerActionBtn}
          activeOpacity={0.75}
          onPress={handleOpenSharedMedia}
        >
          <Ionicons name="images-outline" size={21} color="#FFFFFF" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.headerActionBtn}
          activeOpacity={0.75}
          onPress={handleOpenGroupInfo}
        >
          <Ionicons name="information-circle-outline" size={22} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        style={styles.chatBody}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.messagesList}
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
            style={styles.composerIconBtn}
            activeOpacity={0.75}
            onPress={() =>
              handleOpenMediaViewer(messages.find((m) => m.imageSource))
            }
          >
            <Ionicons name="image-outline" size={22} color={accentColor} />
          </TouchableOpacity>

          <TextInput
            style={[styles.input, { color: palette.inputText }]}
            placeholder="Message..."
            placeholderTextColor={palette.placeholder}
            value={inputText}
            onChangeText={setInputText}
            multiline
          />

          <TouchableOpacity
            style={[
              styles.sendBtn,
              { backgroundColor: palette.sendIdleBg },
              inputText.trim().length > 0 && { backgroundColor: accentColor },
            ]}
            activeOpacity={0.75}
            onPress={handleSendMessage}
          >
            <Ionicons
              name="send"
              size={18}
              color={
                inputText.trim().length > 0 ? '#FFFFFF' : palette.sendIdleIcon
              }
            />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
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
  headerInfoBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 4,
  },
  headerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#D6E6F2',
  },
  headerAvatarCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerAvatarText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  headerTextBox: {
    flex: 1,
    marginLeft: 10,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  headerSubtitle: {
    color: '#D6E6F2',
    fontSize: 12,
    marginTop: 1,
  },
  headerActionBtn: {
    padding: 6,
    marginLeft: 2,
  },
  chatBody: {
    flex: 1,
  },
  messagesList: {
    paddingHorizontal: 10,
    paddingVertical: 12,
    gap: 8,
  },
  dateSeparatorContainer: {
    alignItems: 'center',
    marginVertical: 6,
  },
  datePill: {
    backgroundColor: 'rgba(65, 85, 105, 0.45)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  datePillText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  incomingRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginRight: 44,
  },
  senderAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 2,
    backgroundColor: '#CFD8DC',
  },
  senderAvatarCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  senderAvatarText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  bubble: {
    maxWidth: '88%',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 6,
    elevation: 1,
  },
  incomingBubble: {
    backgroundColor: '#FFFFFF',
    borderBottomLeftRadius: 3,
  },
  senderNameText: {
    fontSize: 12.5,
    fontWeight: '700',
    marginBottom: 3,
  },
  attachedImageBox: {
    position: 'relative',
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 6,
  },
  attachedImage: {
    width: 210,
    height: 135,
    backgroundColor: '#ECEFF1',
  },
  imageBadge: {
    position: 'absolute',
    right: 8,
    bottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(18, 22, 26, 0.72)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    gap: 4,
  },
  imageBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
  },
  incomingText: {
    color: '#1A1A1A',
    fontSize: 14.5,
    lineHeight: 20,
  },
  incomingTime: {
    color: '#8E959E',
    fontSize: 11,
    alignSelf: 'flex-end',
    marginTop: 4,
  },
  outgoingRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginLeft: 44,
  },
  outgoingBubble: {
    backgroundColor: '#EFFDDE',
    borderBottomRightRadius: 3,
  },
  outgoingSenderName: {
    fontSize: 12,
    fontWeight: '700',
    color: '#3B6E4C',
    marginBottom: 2,
  },
  outgoingText: {
    color: '#1A1A1A',
    fontSize: 14.5,
    lineHeight: 20,
  },
  outgoingMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 4,
    gap: 4,
  },
  outgoingTime: {
    color: '#6B8E5B',
    fontSize: 11,
  },
  composerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderTopWidth: 0.6,
    borderTopColor: '#D5DCE2',
  },
  composerIconBtn: {
    padding: 4,
    marginRight: 6,
  },
  input: {
    flex: 1,
    maxHeight: 100,
    fontSize: 15,
    color: '#1A1A1A',
    paddingVertical: 4,
  },
  sendBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#EEF2F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  sendBtnActive: {
    backgroundColor: '#517DA2',
  },
});