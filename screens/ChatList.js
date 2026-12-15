import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  TextInput,
  Alert,
  Image,
} from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useAppearance } from '../AppearanceContext';

const INITIAL_CHATS = [
  {
    id: '1',
    name: 'Saved Messages',
    lastMessage: 'Course project notes & Expo links',
    time: '12:45 PM',
    avatarText: 'SM',
    avatarColor: '#24A1DE',
    avatarSource: null,
    isGroup: false,
    isChannel: false,
    pinned: true,
    muted: false,
    unreadCount: 0,
  },
  {
    id: '2',
    name: 'Mobile Dev Group',
    lastMessage: 'Nadia: Did you finish screen 4?',
    time: '11:20 AM',
    avatarText: 'MD',
    avatarColor: '#5B8DEF',
    avatarSource: null,
    isGroup: true,
    isChannel: false,
    membersCount: 4,
    description: 'React Native & Expo Telegram clone project discussions.',
    pinned: false,
    muted: true,
    unreadCount: 14,
  },
  {
    id: '3',
    name: 'Layla Hassan',
    lastMessage: 'See you at the lab tomorrow!',
    time: '10:05 AM',
    avatarText: 'LH',
    avatarColor: '#E57373',
    avatarSource: require('../assets/user1.jpeg'),
    isGroup: false,
    isChannel: false,
    pinned: false,
    muted: false,
    unreadCount: 3,
  },
  {
    id: '4',
    name: 'Tariq Mansour',
    lastMessage: 'Thanks for sharing the sample data.',
    time: 'Yesterday',
    avatarText: 'TM',
    avatarColor: '#66BB6A',
    avatarSource: require('../assets/user2.jpeg'),
    isGroup: false,
    isChannel: false,
    pinned: false,
    muted: false,
    unreadCount: 0,
  },
  {
    id: '5',
    name: 'UI/UX Design Hub',
    lastMessage: 'New Android theme guidelines posted',
    time: 'Yesterday',
    avatarText: 'UI',
    avatarColor: '#AB47BC',
    avatarSource: null,
    isGroup: true,
    isChannel: false,
    membersCount: 5,
    description: 'Android UI/UX layouts, colors, and component reviews.',
    pinned: false,
    muted: true,
    unreadCount: 0,
  },
  {
    id: '6',
    name: 'Expo & React Native Updates',
    lastMessage: 'New layout & spacing check across screens',
    time: 'Yesterday',
    avatarText: 'ER',
    avatarColor: '#517DA2',
    avatarSource: null,
    isGroup: false,
    isChannel: true,
    subscribersCount: 1248,
    description:
      'Official broadcast feed for UI screens, navigation tips, and build notes.',
    pinned: false,
    muted: false,
    unreadCount: 0,
  },
];

export default function ChatList({ navigation, route }) {
  const { appearance } = useAppearance();

  const isDark = appearance?.theme === 'dark';
  const accentColor = appearance?.accentColor || '#517DA2';
  const messageFontSize =
    appearance?.textSize === 'small'
      ? 12.5
      : appearance?.textSize === 'large'
      ? 16
      : 14;

  const palette = {
    bg: isDark ? '#0E161E' : '#FFFFFF',
    rowBorder: isDark ? '#23303D' : '#ECEFF1',
    title: isDark ? '#E9EDEF' : '#1A1A1A',
    subtitle: isDark ? '#9BA7B0' : '#707579',
    muted: isDark ? '#8696A0' : '#8E959E',
    mutedBadge: isDark ? '#3A4B5C' : '#B8C2CC',
  };

  const [chats, setChats] = useState(INITIAL_CHATS);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    const incomingNewGroup =
      route?.params?.newGroup ||
      route?.params?.createdGroup ||
      (route?.params?.group &&
      route.params.group.id &&
      !INITIAL_CHATS.some((c) => c.id === route.params.group.id)
        ? route.params.group
        : null);

    if (!incomingNewGroup || !incomingNewGroup.name) return;

    const cleanName = String(incomingNewGroup.name).trim();
    const membersList = Array.isArray(incomingNewGroup.members)
      ? incomingNewGroup.members
      : [];
    const membersCount =
      typeof incomingNewGroup.membersCount === 'number'
        ? incomingNewGroup.membersCount
        : membersList.length || 1;

    const formattedGroupChat = {
      id: incomingNewGroup.id || `grp-${Date.now()}`,
      name: cleanName,
      lastMessage: incomingNewGroup.lastMessage || 'No messages yet',
      time: incomingNewGroup.time || 'Just now',
      avatarText:
        incomingNewGroup.avatarText || cleanName.slice(0, 2).toUpperCase(),
      avatarColor: incomingNewGroup.avatarColor || accentColor,
      avatarSource:
        incomingNewGroup.avatarSource || incomingNewGroup.avatar || null,
      isGroup: true,
      isChannel: false,
      membersCount,
      members: membersList,
      description:
        incomingNewGroup.description ||
        'Custom group created from selected members.',
      pinned: false,
      muted: false,
      unreadCount: 0,
    };

    setChats((prev) => {
      const existsIndex = prev.findIndex(
        (item) =>
          item.id === formattedGroupChat.id ||
          (item.isGroup &&
            item.name.trim().toLowerCase() === cleanName.toLowerCase() &&
            !INITIAL_CHATS.some((init) => init.id === item.id))
      );

      if (existsIndex >= 0) {
        const updated = [...prev];
        updated[existsIndex] = {
          ...updated[existsIndex],
          ...formattedGroupChat,
        };
        return updated;
      }

      const pinnedChats = prev.filter((item) => item.pinned);
      const otherChats = prev.filter((item) => !item.pinned);
      return [...pinnedChats, formattedGroupChat, ...otherChats];
    });
  }, [
    route?.params?.newGroup,
    route?.params?.createdGroup,
    route?.params?.group,
    accentColor,
  ]);

  useEffect(() => {
    const incomingNewChannel = route?.params?.newChannel;
    if (!incomingNewChannel || !incomingNewChannel.name) return;

    const cleanName = String(incomingNewChannel.name).trim();
    const formattedChannelChat = {
      id: incomingNewChannel.id || `ch-${Date.now()}`,
      name: cleanName,
      lastMessage:
        incomingNewChannel.lastMessage ||
        incomingNewChannel.description ||
        'Channel created',
      time: incomingNewChannel.time || 'Just now',
      avatarText:
        incomingNewChannel.avatarText || cleanName.slice(0, 2).toUpperCase(),
      avatarColor: incomingNewChannel.avatarColor || accentColor,
      avatarSource:
        incomingNewChannel.avatarSource || incomingNewChannel.avatar || null,
      isGroup: false,
      isChannel: true,
      subscribersCount:
        typeof incomingNewChannel.subscribersCount === 'number'
          ? incomingNewChannel.subscribersCount
          : 1,
      description:
        incomingNewChannel.description ||
        'Course broadcast channel created in Expo React Native.',
      publicLink: incomingNewChannel.publicLink,
      pinned: false,
      muted: false,
      unreadCount: 0,
    };

    setChats((prev) => {
      const existsIndex = prev.findIndex(
        (item) =>
          item.id === formattedChannelChat.id ||
          (item.isChannel &&
            item.name.trim().toLowerCase() === cleanName.toLowerCase() &&
            !INITIAL_CHATS.some((init) => init.id === item.id))
      );

      if (existsIndex >= 0) {
        const updated = [...prev];
        updated[existsIndex] = {
          ...updated[existsIndex],
          ...formattedChannelChat,
        };
        return updated;
      }

      const pinnedChats = prev.filter((item) => item.pinned);
      const otherChats = prev.filter((item) => !item.pinned);
      return [...pinnedChats, formattedChannelChat, ...otherChats];
    });
  }, [route?.params?.newChannel, accentColor]);

  const filteredChats = chats.filter(
    (chat) =>
      chat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      chat.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const openChat = (chat) => {
    setChats((prev) =>
      prev.map((item) =>
        item.id === chat.id ? { ...item, unreadCount: 0 } : item
      )
    );

    const isChannelChat = Boolean(chat?.isChannel) || chat?.type === 'channel';
    const isGroupChat =
      Boolean(chat?.isGroup) ||
      chat?.type === 'group' ||
      Array.isArray(chat?.members) ||
      typeof chat?.membersCount === 'number';

    if (navigation) {
      if (isChannelChat) {
        navigation.navigate('ChannelFeed', {
          channel: {
            id: chat.id,
            name: chat.name,
            avatarSource: chat.avatarSource,
            avatarText: chat.avatarText,
            avatarColor: chat.avatarColor,
            subscribersCount: chat.subscribersCount || 1248,
            description: chat.description,
            publicLink: chat.publicLink,
          },
        });
      } else if (isGroupChat) {
        navigation.navigate('GroupChat', {
          group: {
            id: chat.id,
            name: chat.name,
            avatar: chat.avatarSource,
            avatarSource: chat.avatarSource,
            avatarText: chat.avatarText,
            avatarColor: chat.avatarColor,
            membersCount:
              chat.membersCount || (chat.members ? chat.members.length : 4),
            members: chat.members,
            description: chat.description,
          },
        });
      } else {
        navigation.navigate('PrivateChat', { chat });
      }
    } else {
      Alert.alert(chat.name, chat.lastMessage);
    }
  };

  const handleAction = (routeName, fallbackTitle) => {
    if (navigation) {
      navigation.navigate(routeName);
    } else {
      Alert.alert(fallbackTitle, `Opening ${fallbackTitle}...`);
    }
  };

  const renderChatItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.chatRow,
        { borderBottomColor: palette.rowBorder },
      ]}
      activeOpacity={0.7}
      onPress={() => openChat(item)}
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

      <View style={styles.chatInfo}>
        <View style={styles.chatTopRow}>
          <View style={styles.nameWithMute}>
            <Text
              style={[styles.chatName, { color: palette.title }]}
              numberOfLines={1}
            >
              {item.name}
            </Text>
            {item.muted && (
              <Ionicons
                name="volume-mute"
                size={15}
                color={palette.muted}
                style={styles.muteIcon}
              />
            )}
          </View>
          <Text style={[styles.chatTime, { color: palette.muted }]}>
            {item.time}
          </Text>
        </View>

        <View style={styles.chatBottomRow}>
          <Text
            style={[
              styles.lastMessage,
              { color: palette.subtitle, fontSize: messageFontSize },
            ]}
            numberOfLines={1}
          >
            {item.lastMessage}
          </Text>

          {item.unreadCount > 0 ? (
            <View
              style={[
                styles.unreadBadge,
                {
                  backgroundColor: item.muted
                    ? palette.mutedBadge
                    : accentColor,
                },
              ]}
            >
              <Text style={styles.unreadText}>{item.unreadCount}</Text>
            </View>
          ) : item.pinned ? (
            <MaterialIcons
              name="push-pin"
              size={16}
              color={palette.muted}
            />
          ) : null}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: palette.bg }]}>
      <StatusBar barStyle="light-content" backgroundColor={accentColor} />

      <View style={[styles.header, { backgroundColor: accentColor }]}>
        {isSearching ? (
          <View style={styles.searchBarRow}>
            <TouchableOpacity
              onPress={() => {
                setIsSearching(false);
                setSearchQuery('');
              }}
              style={styles.headerIconBtn}
            >
              <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
            </TouchableOpacity>
            <TextInput
              style={styles.searchInput}
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search chats..."
              placeholderTextColor="#D6E6F2"
              autoFocus
            />
          </View>
        ) : (
          <View style={styles.headerRow}>
            <View style={styles.headerLeft}>
              <TouchableOpacity
                onPress={() => handleAction('Settings', 'Settings')}
                style={styles.headerIconBtn}
              >
                <Ionicons name="menu" size={24} color="#FFFFFF" />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>Telegram</Text>
            </View>

            <View style={styles.headerRight}>
              <TouchableOpacity
                onPress={() => handleAction('Contacts', 'Contacts')}
                style={styles.headerIconBtn}
              >
                <Ionicons name="people-outline" size={22} color="#FFFFFF" />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setIsSearching(true)}
                style={styles.headerIconBtn}
              >
                <Ionicons name="search" size={22} color="#FFFFFF" />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handleAction('Settings', 'Settings')}
                style={styles.headerIconBtn}
              >
                <Ionicons name="settings-outline" size={22} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>

      <FlatList
        data={filteredChats}
        keyExtractor={(item) => item.id}
        renderItem={renderChatItem}
        contentContainerStyle={styles.listContent}
      />

      <TouchableOpacity
        style={[styles.composeFab, { backgroundColor: accentColor }]}
        activeOpacity={0.85}
        onPress={() => handleAction('NewMessage', 'New Message')}
      >
        <Ionicons name="create-outline" size={24} color="#FFFFFF" />
      </TouchableOpacity>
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
    paddingHorizontal: 12,
    paddingVertical: 12,
    elevation: 4,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIconBtn: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  headerIconText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '600',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
    marginLeft: 10,
  },
  searchBarRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 16,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  listContent: {
    paddingBottom: 90,
  },
  chatRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.6,
    borderBottomColor: '#ECEFF1',
  },
  avatarImage: {
    width: 52,
    height: 52,
    borderRadius: 26,
    overflow: 'hidden',
    marginRight: 14,
  },
  avatarCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  chatInfo: {
    flex: 1,
  },
  chatTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  nameWithMute: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  chatName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
    flexShrink: 1,
  },
  muteIcon: {
    marginLeft: 6,
  },
  chatTime: {
    fontSize: 12,
    color: '#8E959E',
  },
  chatBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  lastMessage: {
    flex: 1,
    fontSize: 14,
    color: '#707579',
    marginRight: 10,
  },
  unreadBadge: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#4FAE4E',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  mutedUnreadBadge: {
    backgroundColor: '#B8C2CC',
  },
  unreadText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  composeFab: {
    position: 'absolute',
    right: 20,
    bottom: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#517DA2',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.22,
    shadowRadius: 4,
  },
});