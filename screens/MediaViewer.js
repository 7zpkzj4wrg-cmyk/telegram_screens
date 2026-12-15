import React, { useState, useMemo } from 'react';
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
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const SAMPLE_CONTACTS = [
  {
    id: 'c1',
    name: 'Nadia Mansour',
    role: 'Admin',
    status: 'online',
    color: '#E53935',
    avatar: require('../assets/user1.jpeg'),
  },
  {
    id: 'c2',
    name: 'Tariq Haddad',
    role: 'Member',
    status: 'last seen recently',
    color: '#8E24AA',
    avatar: require('../assets/user2.jpeg'),
  },
  {
    id: 'c3',
    name: 'Amira Saleh',
    role: 'Member',
    status: 'last seen 15m ago',
    color: '#00897B',
    avatar: require('../assets/user3.jpeg'),
  },
  {
    id: 'c4',
    name: 'Karim Nassar',
    role: 'Member',
    status: 'last seen 1h ago',
    color: '#5B8DEF',
    avatar: null,
  },
  {
    id: 'c5',
    name: 'Lina Darwish',
    role: 'Member',
    status: 'online',
    color: '#AB47BC',
    avatar: null,
  },
];

export default function NewGroupSelectMembers({ navigation, route }) {
  const incomingContacts = route?.params?.contacts;
  const contactsData =
    Array.isArray(incomingContacts) && incomingContacts.length > 0
      ? incomingContacts
      : SAMPLE_CONTACTS;

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState([]);

  const filteredContacts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return contactsData;
    return contactsData.filter(
      (item) =>
        (item.name || '').toLowerCase().includes(q) ||
        (item.status || '').toLowerCase().includes(q)
    );
  }, [contactsData, searchQuery]);

  const selectedContacts = useMemo(
    () => contactsData.filter((item) => selectedIds.includes(item.id)),
    [contactsData, selectedIds]
  );

  const selectedCount = selectedIds.length;
  const isNextEnabled = selectedCount > 0;

  const toggleSelectContact = (contactId) => {
    setSelectedIds((prev) =>
      prev.includes(contactId)
        ? prev.filter((id) => id !== contactId)
        : [...prev, contactId]
    );
  };

  const handleBack = () => {
    if (navigation?.canGoBack?.()) {
      navigation.goBack();
    } else if (navigation?.navigate) {
      navigation.navigate('NewMessage');
    }
  };

  const handleNext = () => {
    if (!isNextEnabled) return;

    const membersWithYou = [
      ...selectedContacts,
      {
        id: 'p-you',
        name: 'You',
        role: 'Member',
        status: 'online',
        color: '#517DA2',
        avatar: null,
      },
    ];

    const createdGroup = {
      id: `grp-${Date.now()}`,
      name: 'New Group',
      lastMessage: 'No messages yet',
      time: 'Just now',
      avatarText: 'NG',
      avatarColor: '#517DA2',
      avatarSource: null,
      isGroup: true,
      membersCount: membersWithYou.length,
      description: 'Custom group created from selected members.',
      members: membersWithYou,
    };

    const payload = {
      selectedMembers: selectedContacts,
      members: membersWithYou,
      membersCount: membersWithYou.length,
      newGroup: createdGroup,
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
          ...payload,
        });
      } catch (e) {
        Alert.alert(
          'Selected Members',
          `${selectedCount} member(s) selected: ${selectedContacts
            .map((c) => c.name)
            .join(', ')}`
        );
      }
    }
  };

  const renderSelectedChip = ({ item }) => (
    <TouchableOpacity
      style={styles.selectedChip}
      activeOpacity={0.75}
      onPress={() => toggleSelectContact(item.id)}
    >
      <Text style={styles.selectedChipText} numberOfLines={1}>
        {item.name}
      </Text>
      <Ionicons name="close-circle" size={16} color="#517DA2" />
    </TouchableOpacity>
  );

  const renderContactItem = ({ item }) => {
    const isSelected = selectedIds.includes(item.id);

    return (
      <TouchableOpacity
        style={[styles.contactRow, isSelected && styles.contactRowSelected]}
        activeOpacity={0.75}
        onPress={() => toggleSelectContact(item.id)}
      >
        <View style={styles.avatarWrapper}>
          {item.avatar ? (
            <Image
              source={item.avatar}
              style={styles.avatar}
              resizeMode="cover"
            />
          ) : (
            <View
              style={[
                styles.avatarPlaceholder,
                { backgroundColor: item.color || '#517DA2' },
              ]}
            >
              <Text style={styles.avatarInitials}>
                {(item.name || 'C').slice(0, 2).toUpperCase()}
              </Text>
            </View>
          )}

          {isSelected && (
            <View style={styles.checkBadge}>
              <Ionicons name="checkmark" size={12} color="#FFFFFF" />
            </View>
          )}
        </View>

        <View style={styles.contactMeta}>
          <Text style={styles.contactName} numberOfLines={1}>
            {item.name}
          </Text>
          <Text style={styles.contactStatus} numberOfLines={1}>
            {item.status || 'last seen recently'}
          </Text>
        </View>

        <View style={[styles.checkbox, isSelected && styles.checkboxActive]}>
          {isSelected && (
            <Ionicons name="checkmark" size={15} color="#FFFFFF" />
          )}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#517DA2" />

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerBtn}
          activeOpacity={0.75}
          onPress={handleBack}
        >
          <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
        </TouchableOpacity>

        <View style={styles.headerTitleBox}>
          <Text style={styles.headerTitle}>New Group</Text>
          <Text style={styles.headerSubtitle}>
            {selectedCount} of {contactsData.length} selected
          </Text>
        </View>

        <TouchableOpacity
          style={[
            styles.nextBtn,
            isNextEnabled ? styles.nextBtnActive : styles.nextBtnDisabled,
          ]}
          activeOpacity={0.75}
          disabled={!isNextEnabled}
          onPress={handleNext}
        >
          <Text
            style={[
              styles.nextBtnText,
              !isNextEnabled && styles.nextBtnTextDisabled,
            ]}
          >
            Next
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.searchBarContainer}>
        <Ionicons name="search" size={19} color="#8E959E" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search contacts..."
          placeholderTextColor="#8E959E"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity
            onPress={() => setSearchQuery('')}
            activeOpacity={0.75}
          >
            <Ionicons name="close-circle" size={18} color="#8E959E" />
          </TouchableOpacity>
        )}
      </View>

      {selectedContacts.length > 0 && (
        <View style={styles.chipsStrip}>
          <FlatList
            data={selectedContacts}
            keyExtractor={(item) => `chip-${item.id}`}
            renderItem={renderSelectedChip}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipsListContent}
          />
        </View>
      )}

      <FlatList
        data={filteredContacts}
        keyExtractor={(item) => item.id}
        renderItem={renderContactItem}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>No matching contacts found</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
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
  nextBtn: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
  },
  nextBtnActive: {
    backgroundColor: '#FFFFFF',
  },
  nextBtnDisabled: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  nextBtnText: {
    color: '#517DA2',
    fontSize: 14,
    fontWeight: '700',
  },
  nextBtnTextDisabled: {
    color: 'rgba(255, 255, 255, 0.6)',
  },
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 12,
    marginTop: 10,
    marginBottom: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 0.6,
    borderColor: '#DCE2E8',
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#1A1A1A',
    paddingVertical: 0,
  },
  chipsStrip: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 0.6,
    borderBottomWidth: 0.6,
    borderColor: '#E1E6EB',
    paddingVertical: 8,
  },
  chipsListContent: {
    paddingHorizontal: 12,
    gap: 8,
  },
  selectedChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F1F8',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 16,
    gap: 6,
  },
  selectedChipText: {
    color: '#1A1A1A',
    fontSize: 13,
    fontWeight: '600',
    maxWidth: 120,
  },
  listContent: {
    paddingTop: 4,
    paddingBottom: 20,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderBottomWidth: 0.6,
    borderBottomColor: '#ECEFF1',
  },
  contactRowSelected: {
    backgroundColor: '#F3F8FC',
  },
  avatarWrapper: {
    position: 'relative',
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#ECEFF1',
  },
  avatarPlaceholder: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitials: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  checkBadge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#4CAF50',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  contactMeta: {
    flex: 1,
    marginLeft: 12,
  },
  contactName: {
    color: '#1A1A1A',
    fontSize: 15,
    fontWeight: '600',
  },
  contactStatus: {
    color: '#707579',
    fontSize: 12.5,
    marginTop: 2,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.6,
    borderColor: '#B0BEC5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxActive: {
    backgroundColor: '#517DA2',
    borderColor: '#517DA2',
  },
  emptyBox: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    color: '#707579',
    fontSize: 14,
  },
});