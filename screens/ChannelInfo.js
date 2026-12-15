import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Image,
  Switch,
  ScrollView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const DEFAULT_CHANNEL = {
  id: 'ch-1',
  name: 'Mobile Course — UI Lab',
  subscribersCount: 1248,
  avatarText: 'MC',
  avatarColor: '#517DA2',
  avatarSource: null,
  description:
    'Course announcements, UI/UX guidelines, and React Native lab updates.',
  publicLink: 'https://t.me/mobile_course_ui_lab',
};

const buildSlugLink = (name) => {
  const slug = String(name || 'channel')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
  return `https://t.me/${slug || 'course_channel'}`;
};

export default function ChannelInformation({ navigation, route }) {
  const incomingChannel = route?.params?.channel;
  const initialMuted = Boolean(route?.params?.isMuted);

  const channel = {
    ...DEFAULT_CHANNEL,
    ...(incomingChannel || {}),
    name: incomingChannel?.name || DEFAULT_CHANNEL.name,
    subscribersCount:
      typeof incomingChannel?.subscribersCount === 'number'
        ? incomingChannel.subscribersCount
        : DEFAULT_CHANNEL.subscribersCount,
    description:
      incomingChannel?.description || DEFAULT_CHANNEL.description,
    publicLink:
      incomingChannel?.publicLink ||
      buildSlugLink(incomingChannel?.name || DEFAULT_CHANNEL.name),
  };

  const [notificationsEnabled, setNotificationsEnabled] = useState(!initialMuted);

  const handleBackToFeed = () => {
    if (navigation?.navigate) {
      navigation.navigate('ChannelFeed', {
        channel,
        isMuted: !notificationsEnabled,
      });
    } else if (navigation?.canGoBack?.()) {
      navigation.goBack();
    }
  };

  const handleCopyOrInspectLink = () => {
    Alert.alert('Public Link', channel.publicLink);
  };

  const renderChannelAvatar = () => {
    if (channel.avatarSource) {
      return (
        <Image
          source={channel.avatarSource}
          style={styles.profileAvatar}
          resizeMode="cover"
        />
      );
    }

    return (
      <View
        style={[
          styles.profileAvatarCircle,
          { backgroundColor: channel.avatarColor || '#517DA2' },
        ]}
      >
        <Text style={styles.profileAvatarText}>
          {channel.avatarText || channel.name.slice(0, 2).toUpperCase()}
        </Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#517DA2" />
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerBtn}
          activeOpacity={0.75}
          onPress={handleBackToFeed}
        >
          <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
        </TouchableOpacity>

        <Text style={styles.headerTitle} numberOfLines={1}>
          Channel Info
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.heroCard}>
          {renderChannelAvatar()}

          <Text style={styles.channelName}>{channel.name}</Text>

          <Text style={styles.subscribersText}>
            {channel.subscribersCount.toLocaleString()} subscribers
          </Text>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>INFO</Text>

          <View style={styles.infoRow}>
            <Ionicons
              name="document-text-outline"
              size={21}
              color="#517DA2"
              style={styles.infoIcon}
            />
            <View style={styles.infoTextBox}>
              <Text style={styles.infoLabel}>Description</Text>
              <Text style={styles.infoValue}>{channel.description}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <TouchableOpacity
            style={styles.infoRow}
            activeOpacity={0.75}
            onPress={handleCopyOrInspectLink}
          >
            <Ionicons
              name="link-outline"
              size={21}
              color="#517DA2"
              style={styles.infoIcon}
            />
            <View style={styles.infoTextBox}>
              <Text style={styles.infoLabel}>Public Link</Text>
              <Text style={styles.linkValue}>{channel.publicLink}</Text>
            </View>
            <Ionicons name="open-outline" size={18} color="#8E959E" />
          </TouchableOpacity>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <Ionicons
              name="people-outline"
              size={21}
              color="#517DA2"
              style={styles.infoIcon}
            />
            <View style={styles.infoTextBox}>
              <Text style={styles.infoLabel}>Subscribers</Text>
              <Text style={styles.infoValue}>
                {channel.subscribersCount.toLocaleString()} members
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>SETTINGS</Text>

          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <Ionicons
                name={
                  notificationsEnabled
                    ? 'notifications-outline'
                    : 'notifications-off-outline'
                }
                size={21}
                color="#517DA2"
              />
              <View style={styles.infoTextBox}>
                <Text style={styles.settingTitle}>Notifications</Text>
                <Text style={styles.settingSubtitle}>
                  {notificationsEnabled
                    ? 'Channel alerts are enabled'
                    : 'Channel notifications are muted'}
                </Text>
              </View>
            </View>

            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: '#CFD8DC', true: '#90B8D8' }}
              thumbColor={notificationsEnabled ? '#517DA2' : '#F4F6F8'}
            />
          </View>
        </View>

        <TouchableOpacity
          style={styles.returnFeedBtn}
          activeOpacity={0.8}
          onPress={handleBackToFeed}
        >
          <Ionicons name="megaphone-outline" size={20} color="#FFFFFF" />
          <Text style={styles.returnFeedText}>Return to Channel Feed</Text>
        </TouchableOpacity>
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
  heroCard: {
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 16,
    borderBottomWidth: 0.6,
    borderBottomColor: '#E1E6EB',
  },
  profileAvatar: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: '#D6E6F2',
  },
  profileAvatarCircle: {
    width: 84,
    height: 84,
    borderRadius: 42,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileAvatarText: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '700',
  },
  channelName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A1A',
    marginTop: 12,
    textAlign: 'center',
  },
  subscribersText: {
    fontSize: 13.5,
    color: '#707579',
    marginTop: 4,
  },
  sectionCard: {
    backgroundColor: '#FFFFFF',
    marginTop: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: 0.6,
    borderBottomWidth: 0.6,
    borderColor: '#E1E6EB',
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#517DA2',
    letterSpacing: 0.5,
    marginBottom: 10,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 6,
  },
  infoIcon: {
    marginTop: 2,
    marginRight: 14,
  },
  infoTextBox: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    color: '#8E959E',
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 14.5,
    color: '#1A1A1A',
    lineHeight: 20,
  },
  linkValue: {
    fontSize: 14.5,
    color: '#24A1DE',
    fontWeight: '500',
  },
  divider: {
    height: 0.6,
    backgroundColor: '#ECEFF1',
    marginVertical: 8,
    marginLeft: 35,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 12,
    gap: 14,
  },
  settingTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  settingSubtitle: {
    fontSize: 12.5,
    color: '#707579',
    marginTop: 2,
  },
  returnFeedBtn: {
    backgroundColor: '#517DA2',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 16,
    marginTop: 18,
    paddingVertical: 13,
    borderRadius: 10,
    gap: 8,
    elevation: 2,
  },
  returnFeedText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});