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
  Dimensions,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppearance } from '../AppearanceContext';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const GRID_GAP = 3;
const THUMB_SIZE = (SCREEN_WIDTH - GRID_GAP * 2) / 3;

const MOBILE_DEV_MEDIA = [
  {
    id: 'dev-1',
    title: 'Mobile Dev Screen Preview',
    sender: 'Tariq Mansour',
    date: 'Dec 11, 2026 • 11:15 AM',
    caption: 'Mobile Dev Group — screen and navigation preview.',
    source: require('../assets/dev.png'),
  },
];

const UI_UX_MEDIA = [
  {
    id: 'ui-1',
    title: 'UI/UX Layout & Spacing',
    sender: 'Layla Hassan',
    date: 'Dec 11, 2026 • 04:25 PM',
    caption: 'UI/UX Design Hub — layout, colors, and spacing.',
    source: require('../assets/uiUx.jpg'),
  },
];

const SAMPLE_MEDIA = [
  {
    id: 'm1',
    title: 'Android UI Wireframe',
    sender: 'Layla Hassan',
    date: 'Dec 08, 2026 • 11:20 AM',
    caption: 'Android UI wireframe for the course project.',
    source: require('../assets/user1.jpeg'),
  },
  {
    id: 'm2',
    title: 'Navigation Flow Diagram',
    sender: 'Tariq Mansour',
    date: 'Dec 09, 2026 • 02:15 PM',
    caption: 'Stack navigation flow across chat and profile screens.',
    source: require('../assets/user2.jpeg'),
  },
  {
    id: 'm3',
    title: 'Profile Screen Mockup',
    sender: 'Layla Hassan',
    date: 'Dec 09, 2026 • 06:45 PM',
    caption: 'Profile layout with shared media and notification switch.',
    source: require('../assets/user1.jpeg'),
  },
  {
    id: 'm4',
    title: 'Color Palette #517DA2',
    sender: 'Tariq Mansour',
    date: 'Dec 10, 2026 • 09:10 AM',
    caption: '',
    source: require('../assets/user2.jpeg'),
  },
  {
    id: 'm5',
    title: 'Chat Bubble Spacing',
    sender: 'Layla Hassan',
    date: 'Dec 10, 2026 • 04:30 PM',
    caption: 'Incoming and outgoing message bubble spacing check.',
    source: require('../assets/user1.jpeg'),
  },
  {
    id: 'm6',
    title: 'Expo Build Screenshot',
    sender: 'Tariq Mansour',
    date: 'Dec 11, 2026 • 01:05 PM',
    caption: 'Testing screens on Android layout.',
    source: require('../assets/user2.jpeg'),
  },
];

const SAMPLE_FILES = [
  {
    id: 'f1',
    name: 'Telegram_Clone_Screens_1_to_10.pdf',
    size: '2.4 MB',
    date: 'Dec 08, 2026',
    icon: 'document-text-outline',
  },
  {
    id: 'f2',
    name: 'navigation_routes_notes.docx',
    size: '410 KB',
    date: 'Dec 09, 2026',
    icon: 'document-outline',
  },
  {
    id: 'f3',
    name: 'local_mock_contacts_data.json',
    size: '68 KB',
    date: 'Dec 10, 2026',
    icon: 'code-slash-outline',
  },
  {
    id: 'f4',
    name: 'course_presentation_draft.pptx',
    size: '5.1 MB',
    date: 'Dec 11, 2026',
    icon: 'easel-outline',
  },
];

const SAMPLE_LINKS = [
  {
    id: 'l1',
    title: 'React Navigation - Native Stack Guide',
    url: 'https://reactnavigation.org/docs/native-stack',
    description:
      'Configure stack screens, route parameters, and navigation transitions.',
  },
  {
    id: 'l2',
    title: 'Expo Vector Icons Directory',
    url: 'https://icons.expo.fyi',
    description: 'Browse Ionicons and MaterialIcons used across the Android UI.',
  },
  {
    id: 'l3',
    title: 'React Native FlatList Performance',
    url: 'https://reactnative.dev/docs/flatlist',
    description: 'Rendering structured lists smoothly with local sample datasets.',
  },
];

const getMediaByContext = (group, contact, isGroupParam, passedMediaList) => {
  if (Array.isArray(passedMediaList)) {
    return passedMediaList;
  }

  const targetName = (group?.name || contact?.name || '').trim().toLowerCase();
  const isUiUx =
    targetName.includes('ui') ||
    targetName.includes('ux') ||
    targetName.includes('design');
  const isMobileDev =
    targetName.includes('mobile') || targetName.includes('dev');

  if (isUiUx) {
    return UI_UX_MEDIA;
  }

  if (isMobileDev) {
    return MOBILE_DEV_MEDIA;
  }

  const isGroup =
    Boolean(isGroupParam) || Boolean(group) || targetName.includes('group');
  if (isGroup) {
    return [];
  }

  return SAMPLE_MEDIA;
};

const getFilesByContext = (isEmptyNewGroup) => {
  return isEmptyNewGroup ? [] : SAMPLE_FILES;
};

const getLinksByContext = (isEmptyNewGroup) => {
  return isEmptyNewGroup ? [] : SAMPLE_LINKS;
};

export default function SharedMedia({ navigation, route }) {
  const { appearance } = useAppearance();

  const isDark = appearance?.theme === 'dark';
  const accentColor = appearance?.accentColor || '#517DA2';
  const listFontSize =
    appearance?.textSize === 'small'
      ? 13.5
      : appearance?.textSize === 'large'
      ? 17
      : 15;

  const palette = {
    bg: isDark ? '#0E161E' : '#FFFFFF',
    rowBorder: isDark ? '#23303D' : '#ECEFF1',
    title: isDark ? '#E9EDEF' : '#1A1A1A',
    subtitle: isDark ? '#9BA7B0' : '#707579',
    muted: isDark ? '#8696A0' : '#8E959E',
    iconBoxBg: isDark ? '#182533' : '#EEF4FA',
    thumbBg: isDark ? '#17212B' : '#ECEFF1',
    emptyIcon: isDark ? '#6C7A89' : '#9AA5B1',
    emptyText: isDark ? '#9BA7B0' : '#707579',
    tabInactive: isDark ? 'rgba(255,255,255,0.72)' : '#D6E6F2',
    tabActive: '#FFFFFF',
  };

  const group = route?.params?.group || null;
  const isGroupParam = Boolean(route?.params?.isGroup);
  const passedMediaList = route?.params?.mediaList;

  const contact = route?.params?.contact || {
    name: group?.name || 'Layla Hassan',
  };
  const displayName = group?.name || contact.name || 'Layla Hassan';

  const mediaData = getMediaByContext(
    group,
    contact,
    isGroupParam,
    passedMediaList
  );

  const lowerName = String(displayName).trim().toLowerCase();
  const isKnownGroup =
    lowerName.includes('ui') ||
    lowerName.includes('ux') ||
    lowerName.includes('design') ||
    lowerName.includes('mobile') ||
    lowerName.includes('dev');

  const isNewEmptyGroup =
    (isGroupParam || Boolean(group) || lowerName.includes('group')) &&
    !isKnownGroup &&
    mediaData.length === 0;

  const filesData = getFilesByContext(isNewEmptyGroup);
  const linksData = getLinksByContext(isNewEmptyGroup);

  const [activeTab, setActiveTab] = useState('Media');

  const handleSelectMedia = (item, index) => {
    const formattedMediaList = mediaData.map((mediaItem) => ({
      ...mediaItem,
      sender: mediaItem.sender || displayName,
    }));

    if (navigation) {
      navigation.navigate('MediaViewer', {
        media: {
          ...item,
          sender: item.sender || displayName,
        },
        mediaList: formattedMediaList,
        initialIndex: index,
        contact: { name: displayName },
        group,
        isGroup: isGroupParam || Boolean(group),
      });
    } else {
      Alert.alert('Media Viewer', `Opening ${item.title}`);
    }
  };

  const renderMediaItem = ({ item, index }) => (
    <TouchableOpacity
      style={[styles.gridItem, { backgroundColor: palette.thumbBg }]}
      activeOpacity={0.85}
      onPress={() => handleSelectMedia(item, index)}
    >
      <Image source={item.source} style={styles.thumbnail} resizeMode="cover" />
    </TouchableOpacity>
  );

  const renderFileItem = ({ item }) => (
    <TouchableOpacity
      style={[styles.fileRow, { borderBottomColor: palette.rowBorder }]}
      activeOpacity={0.75}
      onPress={() =>
        Alert.alert(
          'File Preview',
          `${item.name}\nSize: ${item.size} • ${item.date}`
        )
      }
    >
      <View
        style={[styles.fileIconBox, { backgroundColor: palette.iconBoxBg }]}
      >
        <Ionicons name={item.icon} size={24} color={accentColor} />
      </View>

      <View style={styles.fileInfo}>
        <Text
          style={[
            styles.fileName,
            { color: palette.title, fontSize: listFontSize },
          ]}
          numberOfLines={1}
        >
          {item.name}
        </Text>
        <Text style={[styles.fileMeta, { color: palette.muted }]}>
          {item.size} • {item.date}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const renderLinkItem = ({ item }) => (
    <TouchableOpacity
      style={[styles.linkCard, { borderBottomColor: palette.rowBorder }]}
      activeOpacity={0.75}
      onPress={() => Alert.alert(item.title, item.url)}
    >
      <View
        style={[styles.linkIconBox, { backgroundColor: palette.iconBoxBg }]}
      >
        <Ionicons name="link-outline" size={22} color={accentColor} />
      </View>

      <View style={styles.linkContent}>
        <Text
          style={[
            styles.linkTitle,
            { color: palette.title, fontSize: listFontSize },
          ]}
          numberOfLines={1}
        >
          {item.title}
        </Text>
        <Text style={[styles.linkUrl, { color: accentColor }]} numberOfLines={1}>
          {item.url}
        </Text>
        <Text
          style={[styles.linkDescription, { color: palette.subtitle }]}
          numberOfLines={2}
        >
          {item.description}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const renderEmptyState = (label) => (
    <View style={styles.emptyContainer}>
      <Ionicons
        name="folder-open-outline"
        size={44}
        color={palette.emptyIcon}
      />
      <Text style={[styles.emptyText, { color: palette.emptyText }]}>
        {label}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: palette.bg }]}>
      <StatusBar barStyle="light-content" backgroundColor={accentColor} />

      {/* الهيدير العلوي */}
      <View style={[styles.header, { backgroundColor: accentColor }]}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => {
            if (navigation && navigation.canGoBack()) {
              navigation.goBack();
            } else if (navigation) {
              navigation.navigate('ContactProfile', { contact });
            }
          }}
        >
          <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
        </TouchableOpacity>

        <View style={styles.headerTitleBox}>
          <Text style={styles.headerTitle}>Shared Media</Text>
          <Text style={styles.headerSubtitle} numberOfLines={1}>
            {displayName}
          </Text>
        </View>
      </View>

      <View style={[styles.tabsBar, { backgroundColor: accentColor }]}>
        {['Media', 'Files', 'Links'].map((tab) => {
          const isActive = activeTab === tab;
          return (
            <TouchableOpacity
              key={tab}
              style={[styles.tabBtn, isActive && styles.activeTabBtn]}
              activeOpacity={0.75}
              onPress={() => setActiveTab(tab)}
            >
              <Text
                style={[
                  styles.tabText,
                  { color: isActive ? palette.tabActive : palette.tabInactive },
                  isActive && styles.activeTabText,
                ]}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {activeTab === 'Media' && (
        <FlatList
          key="media-grid"
          data={mediaData}
          keyExtractor={(item) => item.id}
          numColumns={3}
          columnWrapperStyle={mediaData.length > 0 ? styles.gridRow : undefined}
          renderItem={renderMediaItem}
          contentContainerStyle={styles.gridContent}
          ListEmptyComponent={renderEmptyState('No shared media yet')}
        />
      )}

      {activeTab === 'Files' && (
        <FlatList
          key="files-list"
          data={filesData}
          keyExtractor={(item) => item.id}
          renderItem={renderFileItem}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={renderEmptyState('No shared files yet')}
        />
      )}

      {activeTab === 'Links' && (
        <FlatList
          key="links-list"
          data={linksData}
          keyExtractor={(item) => item.id}
          renderItem={renderLinkItem}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={renderEmptyState('No shared links yet')}
        />
      )}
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
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 12,
    elevation: 4,
  },
  backBtn: {
    padding: 6,
  },
  headerTitleBox: {
    flex: 1,
    marginLeft: 10,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  headerSubtitle: {
    color: '#D6E6F2',
    fontSize: 12,
    marginTop: 1,
  },
  tabsBar: {
    flexDirection: 'row',
    backgroundColor: '#517DA2',
    elevation: 3,
  },
  tabBtn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  activeTabBtn: {
    borderBottomColor: '#FFFFFF',
  },
  tabText: {
    color: '#D6E6F2',
    fontSize: 14,
    fontWeight: '600',
  },
  activeTabText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  gridContent: {
    paddingTop: GRID_GAP,
    paddingBottom: 20,
    flexGrow: 1,
  },
  gridRow: {
    gap: GRID_GAP,
    marginBottom: GRID_GAP,
  },
  gridItem: {
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    backgroundColor: '#ECEFF1',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  listContent: {
    paddingVertical: 8,
    flexGrow: 1,
  },
  fileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.6,
    borderBottomColor: '#ECEFF1',
  },
  fileIconBox: {
    width: 46,
    height: 46,
    borderRadius: 10,
    backgroundColor: '#EEF4FA',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  fileInfo: {
    flex: 1,
  },
  fileName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  fileMeta: {
    fontSize: 12,
    color: '#8E959E',
    marginTop: 3,
  },
  linkCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 0.6,
    borderBottomColor: '#ECEFF1',
  },
  linkIconBox: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#EEF4FA',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  linkContent: {
    flex: 1,
  },
  linkTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  linkUrl: {
    fontSize: 12,
    color: '#24A1DE',
    marginTop: 2,
  },
  linkDescription: {
    fontSize: 13,
    color: '#707579',
    marginTop: 4,
    lineHeight: 18,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    gap: 10,
  },
  emptyText: {
    fontSize: 14,
    color: '#707579',
    fontWeight: '500',
  },
});