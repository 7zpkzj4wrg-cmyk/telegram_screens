import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  TextInput,
  Image,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const SAMPLE_CONTACTS = [
  {
    id: 'c1',
    name: 'Amira Saleh',
    status: 'online',
    avatarSource: require('../assets/user3.jpeg'),
    avatarColor: '#E57373',
  },
  {
    id: 'c2',
    name: 'Dina Khalil',
    status: 'last seen recently',
    avatarSource: require('../assets/user4.jpeg'),
    avatarColor: '#AB47BC',
  },
  {
    id: 'c3',
    name: 'Layla Hassan',
    status: 'online',
    avatarSource: require('../assets/user1.jpeg'),
    avatarColor: '#5B8DEF',
  },
  {
    id: 'c4',
    name: 'Tariq Mansour',
    status: 'last seen yesterday at 09:15 PM',
    avatarSource: require('../assets/user2.jpeg'),
    avatarColor: '#4FAE4E',
  },
];

export default function Contacts({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const sortedAndFilteredContacts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return [...SAMPLE_CONTACTS]
      .sort((a, b) => a.name.localeCompare(b.name))
      .filter(
        (person) =>
          !q ||
          person.name.toLowerCase().includes(q) ||
          person.status.toLowerCase().includes(q)
      );
  }, [searchQuery]);

  const openPrivateChat = (contact) => {
    if (navigation) {
      navigation.navigate('ChatRoom', {
        chat: {
          id: contact.id,
          name: contact.name,
          status: contact.status,
          avatarSource: contact.avatarSource,
          avatarColor: contact.avatarColor,
          isPrivate: true,
        },
      });
    } else {
      Alert.alert(contact.name, `Opening private chat (${contact.status})`);
    }
  };

  const renderContactItem = ({ item }) => {
    const isOnline = item.status.toLowerCase() === 'online';

    return (
      <TouchableOpacity
        style={styles.contactRow}
        activeOpacity={0.7}
        onPress={() => openPrivateChat(item)}
      >
        <View style={styles.avatarWrapper}>
          {item.avatarSource ? (
            <Image
              source={item.avatarSource}
              style={styles.avatarImage}
              resizeMode="cover"
            />
          ) : (
            <View
              style={[styles.avatarFallback, { backgroundColor: item.avatarColor }]}
            >
              <Text style={styles.avatarInitials}>
                {item.name
                  .split(' ')
                  .map((part) => part[0])
                  .join('')
                  .slice(0, 2)}
              </Text>
            </View>
          )}
        </View>

        <View style={styles.contactInfo}>
          <Text style={styles.contactName} numberOfLines={1}>
            {item.name}
          </Text>
          <Text
            style={[styles.contactStatus, isOnline && styles.onlineStatus]}
            numberOfLines={1}
          >
            {item.status}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#517DA2" />

      {/* الهيدير العلوي */}
      <View style={styles.header}>
        {isSearching ? (
          <View style={styles.searchBarRow}>
            <TouchableOpacity
              style={styles.headerIconBtn}
              onPress={() => {
                setIsSearching(false);
                setSearchQuery('');
              }}
            >
              <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
            </TouchableOpacity>
            <TextInput
              style={styles.searchInput}
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search contacts..."
              placeholderTextColor="#D6E6F2"
              autoFocus
            />
          </View>
        ) : (
          <View style={styles.headerRow}>
            <View style={styles.headerLeft}>
              <TouchableOpacity
                style={styles.headerIconBtn}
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
              <Text style={styles.headerTitle}>Contacts</Text>
            </View>

            <TouchableOpacity
              style={styles.headerIconBtn}
              onPress={() => setIsSearching(true)}
            >
              <Ionicons name="search" size={22} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        )}
      </View>

      <FlatList
        data={sortedAndFilteredContacts}
        keyExtractor={(item) => item.id}
        renderItem={renderContactItem}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="person-outline" size={42} color="#B0BEC5" />
            <Text style={styles.emptyText}>No matching contacts</Text>
          </View>
        }
      />

      <TouchableOpacity
        style={styles.addFab}
        activeOpacity={0.85}
        onPress={() =>
          Alert.alert('New Contact', 'Add contact feature is part of the prototype.')
        }
      >
        <Ionicons name="person-add-outline" size={22} color="#FFFFFF" />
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
  headerIconBtn: {
    paddingHorizontal: 8,
    paddingVertical: 4,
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
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.6,
    borderBottomColor: '#ECEFF1',
  },
  avatarWrapper: {
    marginRight: 14,
  },
  avatarImage: {
    width: 48,
    height: 48,
    borderRadius: 24,
    overflow: 'hidden',
  },
  avatarFallback: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitials: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 3,
  },
  contactStatus: {
    fontSize: 13,
    color: '#8E959E',
  },
  onlineStatus: {
    color: '#24A1DE',
    fontWeight: '500',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    marginTop: 10,
    fontSize: 15,
    color: '#8E959E',
  },
  addFab: {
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