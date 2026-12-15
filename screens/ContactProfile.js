import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Image,
  Switch,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppearance } from '../AppearanceContext';

export default function ContactProfile({ navigation, route }) {
  const { appearance } = useAppearance();

  const isDark = appearance?.theme === 'dark';
  const accentColor = appearance?.accentColor || '#517DA2';
  const infoFontSize =
    appearance?.textSize === 'small'
      ? 13.5
      : appearance?.textSize === 'large'
      ? 17
      : 15;
  const palette = {
    screenBg: isDark ? '#0E161E' : '#F2F4F7',
    cardBg: isDark ? '#17212B' : '#FFFFFF',
    bannerBorder: isDark ? '#23303D' : '#E4E7EC',
    rowBorder: isDark ? '#23303D' : '#F0F2F5',
    title: isDark ? '#E9EDEF' : '#1A1A1A',
    muted: isDark ? '#8696A0' : '#8E959E',
    rowIcon: isDark ? '#9BA7B0' : '#707579',
    chevron: isDark ? '#8696A0' : '#9AA0A6',
    quickActionBg: isDark ? '#182533' : '#F4F7FA',
    switchTrackOff: isDark ? '#2C3E50' : '#CFD8DC',
    switchThumbOff: isDark ? '#9BA7B0' : '#F4F6F8',
  };

  const contact = route?.params?.contact || {
    id: 'c3',
    name: 'Layla Hassan',
    status: 'online',
    username: '@layla_hassan',
    phone: '+970 599 482 110',
    bio: 'Mobile developer & UI enthusiast',
    avatarSource: require('../assets/user1.jpeg'),
    avatarColor: '#5B8DEF',
  };
  const derivedUsername =
    contact.username ||
    `@${(contact.name || 'user').toLowerCase().replace(/\s+/g, '_')}`;
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const initials = (contact.name || 'U')
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  const handleReturnToChat = () => {
    if (navigation) {
      if (navigation.canGoBack()) {
        navigation.goBack();
      } else {
        navigation.navigate('PrivateChat', { chat: contact });
      }
    } else {
      Alert.alert(
        'Back to Chat',
        `Returning to conversation with ${contact.name}`
      );
    }
  };

  const handleOpenSharedMedia = () => {
    if (navigation) {
      navigation.navigate('ShardMedia', { contact });
    } else {
      Alert.alert('Shared Media', `Opening shared media for ${contact.name}`);
    }
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: palette.screenBg }]}>
      <StatusBar barStyle="light-content" backgroundColor={accentColor} />

      <View style={[styles.header, { backgroundColor: accentColor }]}>
        <TouchableOpacity
          style={styles.headerIconBtn}
          onPress={handleReturnToChat}>
          <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>User Info</Text>
        <TouchableOpacity
          style={styles.headerIconBtn}
          onPress={handleReturnToChat}>
          <Ionicons
            name="chatbubble-ellipses-outline"
            size={21}
            color="#FFFFFF"
          />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View
          style={[
            styles.profileBanner,
            {
              backgroundColor: palette.cardBg,
              borderBottomColor: palette.bannerBorder,
            },
          ]}>
          {contact.avatarSource ? (
            <Image
              source={contact.avatarSource}
              style={styles.avatarImage}
              resizeMode="cover"
            />
          ) : (
            <View
              style={[
                styles.avatarFallback,
                { backgroundColor: contact.avatarColor || accentColor },
              ]}>
              <Text style={styles.avatarInitials}>{initials}</Text>
            </View>
          )}

          <Text style={[styles.contactName, { color: palette.title }]}>
            {contact.name}
          </Text>
          <Text
            style={[
              styles.contactStatus,
              { color: palette.muted },
              (contact.status || 'online').toLowerCase() === 'online' && {
                color: accentColor,
                fontWeight: '600',
              },
            ]}>
            {contact.status || 'online'}
          </Text>

          <View style={styles.quickActionsRow}>
            <TouchableOpacity
              style={[
                styles.quickActionBtn,
                { backgroundColor: palette.quickActionBg },
              ]}
              activeOpacity={0.75}
              onPress={handleReturnToChat}>
              <Ionicons
                name="chatbubble-outline"
                size={22}
                color={accentColor}
              />
              <Text style={[styles.quickActionLabel, { color: accentColor }]}>
                Message
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.quickActionBtn,
                { backgroundColor: palette.quickActionBg },
              ]}
              activeOpacity={0.75}
              onPress={handleOpenSharedMedia}>
              <Ionicons name="images-outline" size={22} color={accentColor} />
              <Text style={[styles.quickActionLabel, { color: accentColor }]}>
                Shared Media
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <View
          style={[
            styles.sectionCard,
            {
              backgroundColor: palette.cardBg,
              borderColor: palette.bannerBorder,
            },
          ]}>
          <Text style={[styles.sectionTitle, { color: accentColor }]}>
            Info
          </Text>

          <View
            style={[styles.infoRow, { borderBottomColor: palette.rowBorder }]}>
            <Ionicons
              name="at"
              size={22}
              color={palette.rowIcon}
              style={styles.rowIcon}
            />
            <View style={styles.infoTextCol}>
              <Text
                style={[
                  styles.infoPrimary,
                  { color: palette.title, fontSize: infoFontSize },
                ]}>
                {derivedUsername}
              </Text>
              <Text style={[styles.infoLabel, { color: palette.muted }]}>
                Username
              </Text>
            </View>
          </View>

          <View
            style={[styles.infoRow, { borderBottomColor: palette.rowBorder }]}>
            <Ionicons
              name="call-outline"
              size={22}
              color={palette.rowIcon}
              style={styles.rowIcon}
            />
            <View style={styles.infoTextCol}>
              <Text
                style={[
                  styles.infoPrimary,
                  { color: palette.title, fontSize: infoFontSize },
                ]}>
                {contact.phone || '+970 599 482 110'}
              </Text>
              <Text style={[styles.infoLabel, { color: palette.muted }]}>
                Mobile
              </Text>
            </View>
          </View>

          <View style={[styles.infoRow, styles.lastRow]}>
            <Ionicons
              name="information-circle-outline"
              size={22}
              color={palette.rowIcon}
              style={styles.rowIcon}
            />
            <View style={styles.infoTextCol}>
              <Text
                style={[
                  styles.infoPrimary,
                  { color: palette.title, fontSize: infoFontSize },
                ]}>
                {contact.bio || 'Available for course project discussion'}
              </Text>
              <Text style={[styles.infoLabel, { color: palette.muted }]}>
                Bio
              </Text>
            </View>
          </View>
        </View>

        <View
          style={[
            styles.sectionCard,
            {
              backgroundColor: palette.cardBg,
              borderColor: palette.bannerBorder,
            },
          ]}>
          <Text style={[styles.sectionTitle, { color: accentColor }]}>
            Settings & Media
          </Text>

          <View
            style={[
              styles.settingRow,
              { borderBottomColor: palette.rowBorder },
            ]}>
            <View style={styles.settingLeft}>
              <Ionicons
                name={
                  notificationsEnabled
                    ? 'notifications-outline'
                    : 'notifications-off-outline'
                }
                size={22}
                color={palette.rowIcon}
                style={styles.rowIcon}
              />
              <View>
                <Text
                  style={[
                    styles.infoPrimary,
                    { color: palette.title, fontSize: infoFontSize },
                  ]}>
                  Notifications
                </Text>
                <Text style={[styles.infoLabel, { color: palette.muted }]}>
                  {notificationsEnabled ? 'Enabled' : 'Muted'}
                </Text>
              </View>
            </View>

            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{
                false: palette.switchTrackOff,
                true: accentColor,
              }}
              thumbColor={
                notificationsEnabled ? '#FFFFFF' : palette.switchThumbOff
              }
            />
          </View>

          <TouchableOpacity
            style={[styles.settingRow, styles.lastRow]}
            activeOpacity={0.7}
            onPress={handleOpenSharedMedia}>
            <View style={styles.settingLeft}>
              <Ionicons
                name="folder-open-outline"
                size={22}
                color={palette.rowIcon}
                style={styles.rowIcon}
              />
              <View>
                <Text
                  style={[
                    styles.infoPrimary,
                    { color: palette.title, fontSize: infoFontSize },
                  ]}>
                  Shared Media
                </Text>
                <Text style={[styles.infoLabel, { color: palette.muted }]}>
                  Photos, files, and links
                </Text>
              </View>
            </View>

            <Ionicons
              name="chevron-forward"
              size={20}
              color={palette.chevron}
            />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F4F7',
  },
  header: {
    backgroundColor: '#517DA2',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingVertical: 12,
    elevation: 4,
  },
  headerIconBtn: {
    padding: 6,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '700',
    flex: 1,
    marginLeft: 12,
  },
  scrollContent: {
    paddingBottom: 28,
  },
  profileBanner: {
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    paddingTop: 24,
    paddingBottom: 18,
    paddingHorizontal: 20,
    borderBottomWidth: 0.6,
    borderBottomColor: '#E4E7EC',
  },
  avatarImage: {
    width: 88,
    height: 88,
    borderRadius: 44,
    overflow: 'hidden',
    marginBottom: 12,
  },
  avatarFallback: {
    width: 88,
    height: 88,
    borderRadius: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarInitials: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '700',
  },
  contactName: {
    fontSize: 21,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  contactStatus: {
    fontSize: 14,
    color: '#8E959E',
    marginTop: 4,
  },
  onlineStatus: {
    color: '#24A1DE',
    fontWeight: '600',
  },
  quickActionsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 28,
    marginTop: 18,
  },
  quickActionBtn: {
    alignItems: 'center',
    backgroundColor: '#F4F7FA',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    minWidth: 120,
  },
  quickActionLabel: {
    marginTop: 5,
    fontSize: 13,
    fontWeight: '600',
    color: '#517DA2',
  },
  sectionCard: {
    backgroundColor: '#FFFFFF',
    marginTop: 10,
    paddingTop: 12,
    borderTopWidth: 0.6,
    borderBottomWidth: 0.6,
    borderColor: '#E4E7EC',
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#517DA2',
    paddingHorizontal: 16,
    marginBottom: 6,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.6,
    borderBottomColor: '#F0F2F5',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.6,
    borderBottomColor: '#F0F2F5',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 12,
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  rowIcon: {
    marginRight: 16,
  },
  infoTextCol: {
    flex: 1,
  },
  infoPrimary: {
    fontSize: 15,
    fontWeight: '500',
    color: '#1A1A1A',
  },
  infoLabel: {
    fontSize: 12,
    color: '#8E959E',
    marginTop: 2,
  },
});
