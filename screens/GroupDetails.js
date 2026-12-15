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

const GROUP_AVATAR_COLORS = [
  '#517DA2',
  '#24A1DE',
  '#00897B',
  '#8E24AA',
  '#E53935',
  '#5B8DEF',
];

export default function NewGroupDetails({ navigation, route }) {
  const selectedMembers = route?.params?.selectedMembers || [];
  const incomingMembers = route?.params?.members || [];

  const membersWithYou =
    Array.isArray(incomingMembers) && incomingMembers.length > 0
      ? incomingMembers
      : [
          ...selectedMembers,
          {
            id: 'p-you',
            name: 'You',
            role: 'Admin',
            status: 'online',
            color: '#517DA2',
            avatar: null,
          },
        ];

  const [groupName, setGroupName] = useState('');
  const [groupDescription, setGroupDescription] = useState('');
  const [avatarColorIndex, setAvatarColorIndex] = useState(0);

  const trimmedName = groupName.trim();
  const isCreateEnabled = trimmedName.length > 0;
  const selectedColor = GROUP_AVATAR_COLORS[avatarColorIndex];

  const handleBack = () => {
    if (navigation?.canGoBack?.()) {
      navigation.goBack();
    } else if (navigation?.navigate) {
      navigation.navigate('NewGroupSelectMembers');
    }
  };

  const handleChangeAvatarColor = () => {
    setAvatarColorIndex((prev) => (prev + 1) % GROUP_AVATAR_COLORS.length);
  };

  const handleCreateGroup = () => {
    if (!isCreateEnabled) {
      Alert.alert('Group Name Required', 'Please enter a name for your group.');
      return;
    }

    const initials = trimmedName
      .split(' ')
      .filter(Boolean)
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    const createdGroup = {
      id: `grp-${Date.now()}`,
      name: trimmedName,
      lastMessage: 'No messages yet',
      time: 'Just now',
      avatarText: initials || trimmedName.slice(0, 2).toUpperCase(),
      avatarColor: selectedColor,
      avatarSource: null,
      isGroup: true,
      membersCount: membersWithYou.length,
      description:
        groupDescription.trim() ||
        'Custom group created from selected members.',
      members: membersWithYou,
    };

    if (navigation?.navigate) {
      try {
        const stateRoutes = navigation.getState?.()?.routes;
        const hasChatListInStack = Array.isArray(stateRoutes)
          ? stateRoutes.some((r) => r.name === 'ChatList')
          : false;

        if (hasChatListInStack) {
          navigation.navigate({
            name: 'ChatList',
            params: { newGroup: createdGroup },
            merge: true,
          });
        }

        navigation.navigate('GroupChat', {
          group: createdGroup,
          members: membersWithYou,
          membersCount: membersWithYou.length,
          newGroup: createdGroup,
        });
      } catch (e) {
        Alert.alert(
          'Navigation Error',
          'Check GroupChat route name in App.js.'
        );
      }
    }
  };

  const renderMemberItem = ({ item }) => {
    const isYou = (item?.name || '').trim().toLowerCase() === 'you';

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
            ]}>
            <Text style={styles.memberAvatarText}>
              {(item.name || 'M').slice(0, 2).toUpperCase()}
            </Text>
          </View>
        )}

        <View style={styles.memberInfo}>
          <Text style={styles.memberName} numberOfLines={1}>
            {item.name}
          </Text>
          <Text style={styles.memberStatus} numberOfLines={1}>
            {item.status || 'online'}
          </Text>
        </View>

        {isYou && (
          <View style={styles.roleBadge}>
            <Text style={styles.roleBadgeText}>Owner</Text>
          </View>
        )}
      </View>
    );
  };

  const initialsPreview = trimmedName
    ? trimmedName
        .split(' ')
        .filter(Boolean)
        .map((w) => w[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : '';

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#517DA2" />
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerBtn}
          activeOpacity={0.75}
          onPress={handleBack}>
          <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
        </TouchableOpacity>

        <View style={styles.headerTitleBox}>
          <Text style={styles.headerTitle}>New Group</Text>
          <Text style={styles.headerSubtitle}>Group details</Text>
        </View>

        <TouchableOpacity
          style={[
            styles.createHeaderBtn,
            isCreateEnabled
              ? styles.createHeaderBtnActive
              : styles.createHeaderBtnDisabled,
          ]}
          activeOpacity={0.75}
          disabled={!isCreateEnabled}
          onPress={handleCreateGroup}>
          <Text
            style={[
              styles.createHeaderBtnText,
              !isCreateEnabled && styles.createHeaderBtnTextDisabled,
            ]}>
            Create
          </Text>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        style={styles.flexOne}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        ={' '}
        <View style={styles.groupCard}>
          <View style={styles.avatarAndNameRow}>
            <TouchableOpacity
              style={[
                styles.groupPhotoPlaceholder,
                { backgroundColor: selectedColor },
              ]}
              activeOpacity={0.8}
              onPress={handleChangeAvatarColor}>
              {initialsPreview ? (
                <Text style={styles.groupPhotoInitials}>{initialsPreview}</Text>
              ) : (
                <Ionicons name="camera-outline" size={28} color="#FFFFFF" />
              )}
              <View style={styles.cameraMiniBadge}>
                <Ionicons name="color-palette" size={12} color="#517DA2" />
              </View>
            </TouchableOpacity>

            <View style={styles.nameInputWrapper}>
              <TextInput
                style={styles.groupNameInput}
                placeholder="Enter group name"
                placeholderTextColor="#8E959E"
                value={groupName}
                onChangeText={setGroupName}
                maxLength={50}
                autoFocus
              />
              {groupName.length > 0 && (
                <TouchableOpacity
                  onPress={() => setGroupName('')}
                  activeOpacity={0.75}>
                  <Ionicons name="close-circle" size={18} color="#8E959E" />
                </TouchableOpacity>
              )}
            </View>
          </View>

          <Text style={styles.photoHintText}>
            Tap the circle icon to switch group badge color
          </Text>

          <TextInput
            style={styles.descriptionInput}
            placeholder="Description (optional)"
            placeholderTextColor="#8E959E"
            value={groupDescription}
            onChangeText={setGroupDescription}
            maxLength={120}
          />
        </View>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionHeaderText}>
            {membersWithYou.length}{' '}
            {membersWithYou.length === 1 ? 'MEMBER' : 'MEMBERS'}
          </Text>
        </View>
        <FlatList
          data={membersWithYou}
          keyExtractor={(item, index) => item.id || `member-${index}`}
          renderItem={renderMemberItem}
          contentContainerStyle={styles.membersListContent}
        />
        <TouchableOpacity
          style={[
            styles.fabCreateBtn,
            !isCreateEnabled && styles.fabCreateBtnDisabled,
          ]}
          activeOpacity={0.85}
          disabled={!isCreateEnabled}
          onPress={handleCreateGroup}>
          <Ionicons name="checkmark" size={26} color="#FFFFFF" />
        </TouchableOpacity>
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
    backgroundColor: '#F4F6F8',
  },
  header: {
    backgroundColor: '#517DA2',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 10,
    elevation: 4,
  },
  headerBtn: {
    padding: 6,
  },
  headerTitleBox: {
    flex: 1,
    marginLeft: 8,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
  headerSubtitle: {
    color: '#D6E6F2',
    fontSize: 12,
    marginTop: 1,
  },
  createHeaderBtn: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
  },
  createHeaderBtnActive: {
    backgroundColor: '#FFFFFF',
  },
  createHeaderBtnDisabled: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  createHeaderBtnText: {
    color: '#517DA2',
    fontSize: 14,
    fontWeight: '700',
  },
  createHeaderBtnTextDisabled: {
    color: 'rgba(255, 255, 255, 0.6)',
  },
  groupCard: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 0.6,
    borderBottomColor: '#E1E6EB',
  },
  avatarAndNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  groupPhotoPlaceholder: {
    width: 62,
    height: 62,
    borderRadius: 31,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  groupPhotoInitials: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
  },
  cameraMiniBadge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    borderWidth: 0.6,
    borderColor: '#DCE2E8',
  },
  nameInputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 14,
    borderBottomWidth: 1.5,
    borderBottomColor: '#517DA2',
    paddingBottom: 6,
  },
  groupNameInput: {
    flex: 1,
    fontSize: 16,
    color: '#1A1A1A',
    paddingVertical: 2,
  },
  photoHintText: {
    fontSize: 11.5,
    color: '#8E959E',
    marginTop: 8,
  },
  descriptionInput: {
    marginTop: 12,
    fontSize: 14,
    color: '#1A1A1A',
    borderBottomWidth: 0.8,
    borderBottomColor: '#DCE2E8',
    paddingVertical: 6,
  },
  sectionHeader: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 8,
  },
  sectionHeaderText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#517DA2',
    letterSpacing: 0.4,
  },
  membersListContent: {
    paddingBottom: 90,
  },
  memberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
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
  memberAvatarText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  memberInfo: {
    flex: 1,
    marginLeft: 12,
  },
  memberName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  memberStatus: {
    fontSize: 12.5,
    color: '#707579',
    marginTop: 2,
  },
  roleBadge: {
    backgroundColor: '#E8F1F8',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 10,
  },
  roleBadgeText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#517DA2',
  },
  fabCreateBtn: {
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
  },
  fabCreateBtnDisabled: {
    backgroundColor: '#B0BEC5',
  },
});
