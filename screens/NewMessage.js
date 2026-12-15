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

const CONTACTS_LIST = [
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

export default function NewMessage({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const filteredContacts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return [...CONTACTS_LIST]
      .sort((a, b) => a.name.localeCompare(b.name))
      .filter(
        (person) =>
          !q ||
          person.name.toLowerCase().includes(q) ||
          person.status.toLowerCase().includes(q)
      );
  }, [searchQuery]);

  const navigateOrAlert = (routeName, params = {}, fallbackTitle = '') => {
    if (navigation) {
      navigation.navigate(routeName, params);
    } else {
      Alert.alert(fallbackTitle || routeName, `Opening ${routeName}...`);
    }
  };

  const renderContactItem = ({ item }) => {
    const isOnline = item.status.toLowerCase() === 'online';

    return (
      <TouchableOpacity
        style={styles.contactRow}
        activeOpacity={0.7}
        onPress={() =>
          navigateOrAlert(
            'ChatRoom',
            {
              chat: {
                id: item.id,
                name: item.name,
                status: item.status,
                avatarSource: item.avatarSource,
                avatarColor: item.avatarColor,
                isPrivate: true,
              },
            },
            item.name
          )
        }
      >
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
              <Text style={styles.headerTitle}>New Message</Text>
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
        data={filteredContacts}
        keyExtractor={(item) => item.id}
        renderItem={renderContactItem}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View>
            <TouchableOpacity
              style={styles.actionRow}
              activeOpacity={0.7}
              onPress={() => navigateOrAlert('NewGroup', {}, 'New Group')}
            >
              <View style={styles.actionIconCircle}>
                <Ionicons name="people-outline" size={22} color="#707579" />
              </View>
              <Text style={styles.actionTitle}>New Group</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionRow}
              activeOpacity={0.7}
              onPress={() => navigateOrAlert('NewChannel', {}, 'New Channel')}
            >
              <View style={styles.actionIconCircle}>
                <Ionicons name="megaphone-outline" size={22} color="#707579" />
              </View>
              <Text style={styles.actionTitle}>New Channel</Text>
            </TouchableOpacity>

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Contacts</Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="person-outline" size={42} color="#B0BEC5" />
            <Text style={styles.emptyText}>No matching contacts</Text>
          </View>
        }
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
    paddingBottom: 24,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 13,
  },
  actionIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F2F4F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  sectionHeader: {
    backgroundColor: '#F4F6F8',
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderTopWidth: 0.6,
    borderBottomWidth: 0.6,
    borderColor: '#E4E7EC',
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#517DA2',
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.6,
    borderBottomColor: '#ECEFF1',
  },
  avatarImage: {
    width: 48,
    height: 48,
    borderRadius: 24,
    overflow: 'hidden',
    marginRight: 14,
  },
  avatarFallback: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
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
    paddingVertical: 48,
  },
  emptyText: {
    marginTop: 10,
    fontSize: 15,
    color: '#8E959E',
  },
});