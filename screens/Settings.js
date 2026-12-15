import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ScrollView,
  Image,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppearance } from '../AppearanceContext';

const DEFAULT_USER_PROFILE = {
  name: 'Mona Azzam',
  phone: '+970 59 123 4567',
  username: '@mona_azzam',
  avatarSource: require('../assets/user1.jpeg'),
  avatarColor: '#517DA2',
};

export default function Settings({ navigation, route }) {
  const { appearance } = useAppearance();

  const isDark = appearance?.theme === 'dark';
  const accentColor = appearance?.accentColor || '#517DA2';
  const textSize = appearance?.textSize || 'medium';

  const incomingPhone = route?.params?.phoneNumber;

  const [userProfile] = useState({
    ...DEFAULT_USER_PROFILE,
    phone: incomingPhone ? String(incomingPhone) : DEFAULT_USER_PROFILE.phone,
  });

  const handleBack = () => {
    if (navigation?.canGoBack?.()) {
      navigation.goBack();
    } else if (navigation?.navigate) {
      navigation.navigate('ChatList');
    }
  };

  const handleOpenChatAppearance = () => {
    if (navigation?.navigate) {
      navigation.navigate('ChatAppearance', {
        appearance,
      });
    } else {
      Alert.alert('Chat Appearance', 'Opening Chat Appearance...');
    }
  };

  const handleInfoRow = (title, detail) => {
    Alert.alert(title, detail);
  };

  const appearanceSummary = `${isDark ? 'Dark' : 'Light'} • ${
    textSize.charAt(0).toUpperCase() + textSize.slice(1)
  }`;

  const palette = {
    screenBg: isDark ? '#0E161E' : '#F4F6F8',
    cardBg: isDark ? '#17212B' : '#FFFFFF',
    border: isDark ? '#23303D' : '#E1E6EB',
    divider: isDark ? '#23303D' : '#ECEFF1',
    title: isDark ? '#E9EDEF' : '#1A1A1A',
    subtitle: isDark ? '#9BA7B0' : '#707579',
    chevron: isDark ? '#8696A0' : '#8E959E',
    avatarPlaceholderBg: isDark ? '#23303D' : '#ECEFF1',
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: palette.screenBg }]}
    >
      <StatusBar barStyle="light-content" backgroundColor={accentColor} />

      <View style={[styles.header, { backgroundColor: accentColor }]}>
        <TouchableOpacity
          style={styles.headerBtn}
          activeOpacity={0.75}
          onPress={handleBack}
        >
          <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>
          Settings
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View
          style={[
            styles.profileCard,
            {
              backgroundColor: palette.cardBg,
              borderBottomColor: palette.border,
            },
          ]}
        >
          {userProfile.avatarSource ? (
            <Image
              source={userProfile.avatarSource}
              style={[
                styles.avatarImage,
                { backgroundColor: palette.avatarPlaceholderBg },
              ]}
              resizeMode="cover"
            />
          ) : (
            <View
              style={[
                styles.avatarCircle,
                { backgroundColor: accentColor || userProfile.avatarColor },
              ]}
            >
              <Text style={styles.avatarInitials}>MA</Text>
            </View>
          )}

          <View style={styles.profileMeta}>
            <Text
              style={[styles.userName, { color: palette.title }]}
              numberOfLines={1}
            >
              {userProfile.name}
            </Text>
            <Text style={[styles.userOnlineText, { color: accentColor }]}>
              Online
            </Text>
          </View>
        </View>

        <View
          style={[
            styles.sectionCard,
            {
              backgroundColor: palette.cardBg,
              borderColor: palette.border,
            },
          ]}
        >
          <Text style={[styles.sectionHeader, { color: accentColor }]}>
            ACCOUNT
          </Text>

          <TouchableOpacity
            style={styles.rowItem}
            activeOpacity={0.7}
            onPress={() => handleInfoRow('Phone Number', userProfile.phone)}
          >
            <Ionicons
              name="call-outline"
              size={20}
              color={accentColor}
              style={styles.rowIcon}
            />
            <View style={styles.rowTextBox}>
              <Text style={[styles.rowValue, { color: palette.title }]}>
                {userProfile.phone}
              </Text>
              <Text style={[styles.rowLabel, { color: palette.subtitle }]}>
                Tap to view phone number
              </Text>
            </View>
          </TouchableOpacity>

          <View
            style={[styles.divider, { backgroundColor: palette.divider }]}
          />

          <TouchableOpacity
            style={styles.rowItem}
            activeOpacity={0.7}
            onPress={() => handleInfoRow('Username', userProfile.username)}
          >
            <Ionicons
              name="at-outline"
              size={20}
              color={accentColor}
              style={styles.rowIcon}
            />
            <View style={styles.rowTextBox}>
              <Text style={[styles.rowValue, { color: palette.title }]}>
                {userProfile.username}
              </Text>
              <Text style={[styles.rowLabel, { color: palette.subtitle }]}>
                Username
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        <View
          style={[
            styles.sectionCard,
            {
              backgroundColor: palette.cardBg,
              borderColor: palette.border,
            },
          ]}
        >
          <Text style={[styles.sectionHeader, { color: accentColor }]}>
            SETTINGS
          </Text>

          <TouchableOpacity
            style={styles.rowItem}
            activeOpacity={0.7}
            onPress={handleOpenChatAppearance}
          >
            <View
              style={[
                styles.accentDotIcon,
                { backgroundColor: accentColor },
              ]}
            >
              <Ionicons name="color-palette-outline" size={18} color="#FFFFFF" />
            </View>
            <View style={styles.rowTextBox}>
              <Text style={[styles.rowValue, { color: palette.title }]}>
                Chat Appearance
              </Text>
              <Text style={[styles.rowLabel, { color: palette.subtitle }]}>
                {appearanceSummary}
              </Text>
            </View>
            <Ionicons
              name="chevron-forward"
              size={18}
              color={palette.chevron}
            />
          </TouchableOpacity>

          <View
            style={[styles.divider, { backgroundColor: palette.divider }]}
          />

          <TouchableOpacity
            style={styles.rowItem}
            activeOpacity={0.7}
            onPress={() =>
              handleInfoRow(
                'Notifications and Sounds',
                'Message and channel notifications are active.'
              )
            }
          >
            <Ionicons
              name="notifications-outline"
              size={20}
              color={accentColor}
              style={styles.rowIcon}
            />
            <View style={styles.rowTextBox}>
              <Text style={[styles.rowValue, { color: palette.title }]}>
                Notifications and Sounds
              </Text>
              <Text style={[styles.rowLabel, { color: palette.subtitle }]}>
                Enabled
              </Text>
            </View>
            <Ionicons
              name="chevron-forward"
              size={18}
              color={palette.chevron}
            />
          </TouchableOpacity>

          <View
            style={[styles.divider, { backgroundColor: palette.divider }]}
          />

          <TouchableOpacity
            style={styles.rowItem}
            activeOpacity={0.7}
            onPress={() =>
              handleInfoRow(
                'Privacy and Security',
                'Standard local sample privacy settings enabled.'
              )
            }
          >
            <Ionicons
              name="lock-closed-outline"
              size={20}
              color={accentColor}
              style={styles.rowIcon}
            />
            <View style={styles.rowTextBox}>
              <Text style={[styles.rowValue, { color: palette.title }]}>
                Privacy and Security
              </Text>
              <Text style={[styles.rowLabel, { color: palette.subtitle }]}>
                Last seen & calls
              </Text>
            </View>
            <Ionicons
              name="chevron-forward"
              size={18}
              color={palette.chevron}
            />
          </TouchableOpacity>
        </View>

        <View
          style={[
            styles.sectionCard,
            {
              backgroundColor: palette.cardBg,
              borderColor: palette.border,
            },
          ]}
        >
          <Text style={[styles.sectionHeader, { color: accentColor }]}>
            ABOUT
          </Text>

          <TouchableOpacity
            style={styles.rowItem}
            activeOpacity={0.7}
            onPress={() =>
              handleInfoRow(
                'Telegram UI Lab',
                'React Native & Expo interface demonstration (Screens 1–20).'
              )
            }
          >
            <Ionicons
              name="information-circle-outline"
              size={20}
              color={accentColor}
              style={styles.rowIcon}
            />
            <View style={styles.rowTextBox}>
              <Text style={[styles.rowValue, { color: palette.title }]}>
                App Information
              </Text>
              <Text style={[styles.rowLabel, { color: palette.subtitle }]}>
                Screens 1–20 • Expo Lab
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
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
    paddingVertical: 12,
    elevation: 4,
  },
  headerBtn: {
    padding: 6,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginLeft: 10,
  },
  scrollContent: {
    paddingBottom: 28,
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 18,
    borderBottomWidth: 0.6,
    borderBottomColor: '#E1E6EB',
  },
  avatarImage: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#ECEFF1',
  },
  avatarCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitials: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
  },
  profileMeta: {
    flex: 1,
    marginLeft: 14,
  },
  userName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  userOnlineText: {
    fontSize: 13,
    color: '#24A1DE',
    marginTop: 3,
    fontWeight: '500',
  },
  sectionCard: {
    backgroundColor: '#FFFFFF',
    marginTop: 12,
    paddingVertical: 12,
    borderTopWidth: 0.6,
    borderBottomWidth: 0.6,
    borderColor: '#E1E6EB',
  },
  sectionHeader: {
    fontSize: 12,
    fontWeight: '700',
    color: '#517DA2',
    letterSpacing: 0.5,
    paddingHorizontal: 16,
    marginBottom: 6,
  },
  rowItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  rowIcon: {
    marginRight: 14,
    width: 24,
    textAlign: 'center',
  },
  accentDotIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  rowTextBox: {
    flex: 1,
  },
  rowValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  rowLabel: {
    fontSize: 12.5,
    color: '#707579',
    marginTop: 2,
  },
  divider: {
    height: 0.6,
    backgroundColor: '#ECEFF1',
    marginVertical: 4,
    marginLeft: 54,
  },
});