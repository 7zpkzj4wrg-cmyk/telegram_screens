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
  Switch,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const DEFAULT_MEMBERS = [
  {
    id: 'm1',
    name: 'Nadia Mansour',
    role: 'Admin',
    status: 'online',
    color: '#E53935',
    avatar: require('../assets/user1.jpeg'),
  },
  {
    id: 'm2',
    name: 'Tariq Haddad',
    role: 'Member',
    status: 'last seen recently',
    color: '#8E24AA',
    avatar: require('../assets/user2.jpeg'),
  },
  {
    id: 'm3',
    name: 'Amira Saleh',
    role: 'Member',
    status: 'last seen 15m ago',
    color: '#00897B',
    avatar: require('../assets/user3.jpeg'),
  },
  {
    id: 'm4',
    name: 'You',
    role: 'Member',
    status: 'online',
    color: '#517DA2',
    avatar: null,
  },
];

const getGroupMediaForInfo = (groupName = '') => {
  const lower = groupName.toLowerCase();
  const isUiUx =
    lower.includes('ui') || lower.includes('ux') || lower.includes('design');

  if (isUiUx) {
    return [
      {
        id: 'ui-info-1',
        title: 'UI/UX Layout & Spacing',
        sender: 'Tariq Haddad',
        date: 'Yesterday • 04:25 PM',
        caption: 'UI/UX Design Hub — layout & spacing preview',
        source: require('../assets/uiUx.jpg'),
      },
    ];
  }

  return [
    {
      id: 'dev-info-1',
      title: 'Mobile Dev Screen Preview',
      sender: 'Tariq Haddad',
      date: 'Today • 11:15 AM',
      caption: 'Mobile Dev Group — screen & navigation preview',
      source: require('../assets/dev.png'),
    },
  ];
};

export default function GroupInfo({ navigation, route }) {
  const incomingGroup = route?.params?.group || {};
  const groupName = (incomingGroup.name || 'Mobile Dev Group').trim();
  const lower = groupName.toLowerCase();
  const isUiUx =
    lower.includes('ui') || lower.includes('ux') || lower.includes('design');

  const group = {
    id: incomingGroup.id || (isUiUx ? '5' : '2'),
    name: groupName,
    description:
      incomingGroup.description ||
      (isUiUx
        ? 'Android UI/UX design system, color palette, typography, and component reviews.'
        : 'React Native & Expo Telegram clone development, stack navigation, and screen testing.'),
    avatarSource: incomingGroup.avatarSource || incomingGroup.avatar || null,
    avatarText: incomingGroup.avatarText || (isUiUx ? 'UI' : 'MD'),
    avatarColor: incomingGroup.avatarColor || (isUiUx ? '#AB47BC' : '#517DA2'),
    members:
      Array.isArray(incomingGroup.members) && incomingGroup.members.length > 0
        ? incomingGroup.members
        : DEFAULT_MEMBERS,
  };

  const membersList = group.members;
  const membersCount = incomingGroup.membersCount || membersList.length;

  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const handleBack = () => {
    if (navigation?.canGoBack?.()) {
      navigation.goBack();
    } else if (navigation?.navigate) {
      navigation.navigate('GroupChat', { group });
    }
  };

  const handleOpenSharedMedia = () => {
    const groupMediaList = getGroupMediaForInfo(groupName);
    if (navigation?.navigate) {
      navigation.navigate('ShardMedia', {
        contact: { name: groupName },
        group,
        isGroup: true,
        mediaList: groupMediaList,
      });
    }
  };

  const renderGroupPhoto = () => {
    if (group.avatarSource) {
      return (
        <Image
          source={group.avatarSource}
          style={styles.groupPhoto}
          resizeMode="cover"
        />
      );
    }

    return (
      <View
        style={[
          styles.groupPhotoPlaceholder,
          { backgroundColor: group.avatarColor || '#517DA2' },
        ]}
      >
        <Text style={styles.groupPhotoText}>{group.avatarText}</Text>
      </View>
    );
  };

  const renderMemberItem = ({ item }) => {
    const isAdmin = (item.role || '').toLowerCase() === 'admin';

    return (
      <View style={styles.memberRow}>
        {item.avatar ? (
          <Image
            source={item.avatar}
            style={styles.memberAvatar}
            resizeMode="cover"
          />
        ) : (
          <View
            style={[
              styles.memberAvatarCircle,
              { backgroundColor: item.color || '#517DA2' },
            ]}
          >
            <Text style={styles.memberAvatarInitials}>
              {(item.name || 'M').slice(0, 2).toUpperCase()}
            </Text>
          </View>
        )}

        <View style={styles.memberInfo}>
          <View style={styles.memberNameLine}>
            <Text style={styles.memberName} numberOfLines={1}>
              {item.name}
            </Text>
            {isAdmin && (
              <View style={styles.adminBadge}>
                <Text style={styles.adminBadgeText}>Admin</Text>
              </View>
            )}
          </View>
          <Text style={styles.memberStatus} numberOfLines={1}>
            {item.status || 'member'}
          </Text>
        </View>
      </View>
    );
  };

  const renderHeaderSection = () => (
    <View>
      <View style={styles.heroCard}>
        {renderGroupPhoto()}
        <Text style={styles.groupName}>{group.name}</Text>
        <Text style={styles.groupMembersSubtitle}>
          {membersCount} {membersCount === 1 ? 'member' : 'members'}
        </Text>
      </View>

      <View style={styles.sectionCard}>
        <Text style={styles.sectionLabel}>Description</Text>
        <Text style={styles.descriptionText}>{group.description}</Text>
      </View>

      <View style={styles.sectionCard}>
        <View style={styles.optionRow}>
          <View style={styles.optionLeft}>
            <Ionicons
              name={
                notificationsEnabled
                  ? 'notifications-outline'
                  : 'notifications-off-outline'
              }
              size={22}
              color="#517DA2"
            />
            <Text style={styles.optionTitle}>Notifications</Text>
          </View>
          <Switch
            value={notificationsEnabled}
            onValueChange={setNotificationsEnabled}
            trackColor={{ false: '#CFD8DC', true: '#90CAF9' }}
            thumbColor={notificationsEnabled ? '#517DA2' : '#F4F6F8'}
          />
        </View>

        <View style={styles.divider} />

        <TouchableOpacity
          style={styles.optionRow}
          activeOpacity={0.75}
          onPress={handleOpenSharedMedia}
        >
          <View style={styles.optionLeft}>
            <Ionicons name="images-outline" size={22} color="#517DA2" />
            <Text style={styles.optionTitle}>Shared Media</Text>
          </View>
          <View style={styles.optionRight}>
            <Text style={styles.optionHint}>Photos, Files, Links</Text>
            <Ionicons name="chevron-forward" size={20} color="#8E959E" />
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.membersHeaderRow}>
        <Text style={styles.membersSectionTitle}>Members</Text>
        <Text style={styles.membersCountBadge}>{membersCount}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#517DA2" />

      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.backBtn}
          activeOpacity={0.75}
          onPress={handleBack}
        >
          <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.topBarTitle}>Group Info</Text>
      </View>

      <FlatList
        data={membersList}
        keyExtractor={(item, index) => item.id || `member-${index}`}
        ListHeaderComponent={renderHeaderSection}
        renderItem={renderMemberItem}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F3F6',
  },
  topBar: {
    backgroundColor: '#517DA2',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 12,
    elevation: 4,
  },
  backBtn: {
    padding: 6,
  },
  topBarTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginLeft: 10,
  },
  listContent: {
    paddingBottom: 24,
  },
  heroCard: {
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 16,
    borderBottomWidth: 0.6,
    borderBottomColor: '#E1E6EB',
  },
  groupPhoto: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: '#E1E6EB',
  },
  groupPhotoPlaceholder: {
    width: 92,
    height: 92,
    borderRadius: 46,
    alignItems: 'center',
    justifyContent: 'center',
  },
  groupPhotoText: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '700',
  },
  groupName: {
    color: '#1A1A1A',
    fontSize: 20,
    fontWeight: '700',
    marginTop: 14,
    textAlign: 'center',
  },
  groupMembersSubtitle: {
    color: '#707579',
    fontSize: 13.5,
    marginTop: 4,
  },
  sectionCard: {
    backgroundColor: '#FFFFFF',
    marginTop: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 0.6,
    borderBottomWidth: 0.6,
    borderColor: '#E1E6EB',
  },
  sectionLabel: {
    color: '#517DA2',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 6,
  },
  descriptionText: {
    color: '#222222',
    fontSize: 14.5,
    lineHeight: 21,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  optionTitle: {
    color: '#1A1A1A',
    fontSize: 15,
    fontWeight: '600',
  },
  optionRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  optionHint: {
    color: '#8E959E',
    fontSize: 12.5,
  },
  divider: {
    height: 0.6,
    backgroundColor: '#ECEFF1',
    marginVertical: 4,
  },
  membersHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 8,
  },
  membersSectionTitle: {
    color: '#517DA2',
    fontSize: 13.5,
    fontWeight: '700',
  },
  membersCountBadge: {
    color: '#707579',
    fontSize: 13,
    fontWeight: '600',
  },
  memberRow: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderBottomWidth: 0.6,
    borderBottomColor: '#ECEFF1',
  },
  memberAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#ECEFF1',
  },
  memberAvatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  memberAvatarInitials: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  memberInfo: {
    flex: 1,
    marginLeft: 12,
  },
  memberNameLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  memberName: {
    color: '#1A1A1A',
    fontSize: 15,
    fontWeight: '600',
    flexShrink: 1,
  },
  adminBadge: {
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  adminBadgeText: {
    color: '#1976D2',
    fontSize: 11,
    fontWeight: '700',
  },
  memberStatus: {
    color: '#707579',
    fontSize: 12.5,
    marginTop: 2,
  },
});