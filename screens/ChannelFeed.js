import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Image,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppearance } from '../AppearanceContext';

const DEFAULT_CHANNEL = {
  id: 'default-course-channel',
  name: 'Mobile Course — UI Lab',
  subscribersCount: 1248,
  avatarText: 'MC',
  avatarColor: '#517DA2',
  avatarSource: null,
  description:
    'Course announcements, UI/UX guidelines, and React Native lab updates.',
};

const SAMPLE_CHANNEL_POSTS = [
  {
    id: 'post-1',
    type: 'text',
    text: 'Lab announcement: Keep screen headers consistent in #517DA2 and verify navigation parameters across Chat List, Group Chat, and Shared Media.',
    time: '10:30 AM',
    views: '1.1K',
    imageSource: null,
    caption: '',
    reactions: [
      { id: 'r1', emoji: '👍', count: 42, reacted: false },
      { id: 'r2', emoji: '🔥', count: 19, reacted: false },
    ],
  },
  {
    id: 'post-2',
    type: 'image',
    text: 'Design checkpoint: Review spacing, typography hierarchy, and thumbnail grid alignment on Android screens.',
    time: 'Yesterday • 04:15 PM',
    views: '980',
    imageSource: require('../assets/dev.png'),
    caption: 'Course UI screen & spacing checkpoint',
    reactions: [
      { id: 'r1', emoji: '❤️', count: 57, reacted: false },
      { id: 'r2', emoji: '👏', count: 24, reacted: false },
    ],
  },
  {
    id: 'post-3',
    type: 'text',
    text: 'Submission note: Make sure newly created channels and groups start clean with no pre-loaded sample content.',
    time: 'Yesterday • 01:05 PM',
    views: '845',
    imageSource: null,
    caption: '',
    reactions: [
      { id: 'r1', emoji: '👍', count: 31, reacted: false },
    ],
  },
];

const formatViews = (views) => {
  if (typeof views === 'number') {
    return views >= 1000 ? `${(views / 1000).toFixed(1)}K` : String(views);
  }
  return String(views || '0');
};

export default function ChannelFeed({ navigation, route }) {
  const { appearance } = useAppearance();

  const isDark = appearance?.theme === 'dark';
  const accentColor = appearance?.accentColor || '#517DA2';
  const postFontSize =
    appearance?.textSize === 'small'
      ? 13
      : appearance?.textSize === 'large'
      ? 17
      : 14.5;

  const palette = {
    feedBg: isDark ? '#0E161E' : '#E6EBEE',
    cardBg: isDark ? '#17212B' : '#FFFFFF',
    postText: isDark ? '#E9EDEF' : '#1A1A1A',
    metaText: isDark ? '#9BA7B0' : '#8E959E',
    chipBg: isDark ? '#23303D' : '#F0F4F8',
    chipBorder: isDark ? '#324456' : '#E1E7EC',
    chipActiveBg: isDark ? 'rgba(255, 255, 255, 0.14)' : '#E3F0FA',
    chipText: isDark ? '#E9EDEF' : accentColor,
    chipActiveText: isDark ? '#FFFFFF' : accentColor,
    bottomBarBg: isDark ? '#17212B' : '#FFFFFF',
    bottomBarBorder: isDark ? '#23303D' : '#D5DCE2',
    emptyBadgeBg: isDark ? '#23303D' : '#DCE6EE',
    emptyTitle: isDark ? '#E9EDEF' : '#2C3E50',
    emptySubtitle: isDark ? '#9BA7B0' : '#707579',
    imagePlaceholderBg: isDark ? '#23303D' : '#ECEFF1',
    avatarPlaceholderBg: isDark ? '#23303D' : '#D6E6F2',
  };

  const incomingChannel = route?.params?.channel || route?.params?.newChannel;

  const isBrandNewChannel =
    Boolean(route?.params?.newChannel) ||
    Boolean(incomingChannel?.isNewChannel) ||
    (typeof incomingChannel?.id === 'string' &&
      incomingChannel.id.startsWith('ch-'));

  const channel = {
    ...DEFAULT_CHANNEL,
    ...(incomingChannel || {}),
    name: incomingChannel?.name || DEFAULT_CHANNEL.name,
    subscribersCount:
      typeof incomingChannel?.subscribersCount === 'number'
        ? incomingChannel.subscribersCount
        : isBrandNewChannel
        ? 1
        : DEFAULT_CHANNEL.subscribersCount,
  };

  const [posts, setPosts] = useState(
    isBrandNewChannel ? [] : SAMPLE_CHANNEL_POSTS
  );
  const [isMuted, setIsMuted] = useState(Boolean(route?.params?.isMuted));

  useEffect(() => {
    if (isBrandNewChannel) {
      setPosts([]);
    } else if (Array.isArray(incomingChannel?.posts)) {
      setPosts(incomingChannel.posts);
    } else {
      setPosts(SAMPLE_CHANNEL_POSTS);
    }
  }, [isBrandNewChannel, incomingChannel?.id]);

  useEffect(() => {
    if (typeof route?.params?.isMuted === 'boolean') {
      setIsMuted(route.params.isMuted);
    }
  }, [route?.params?.isMuted]);

  const handleBack = () => {
    if (navigation?.canGoBack?.()) {
      navigation.goBack();
    } else if (navigation?.navigate) {
      navigation.navigate('ChatList');
    }
  };
  const handleToggleReaction = (postId, reactionId) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id !== postId) return post;
        const updatedReactions = post.reactions.map((rec) => {
          if (rec.id !== reactionId) return rec;
          const nextReacted = !rec.reacted;
          return {
            ...rec,
            reacted: nextReacted,
            count: nextReacted ? rec.count + 1 : Math.max(0, rec.count - 1),
          };
        });
        return { ...post, reactions: updatedReactions };
      })
    );
  };

  const handleOpenImageViewer = (post) => {
    if (!post?.imageSource) return;

    const imagePosts = posts.filter((p) => p.imageSource);
    const mediaList = imagePosts.map((p, idx) => ({
      id: p.id || `ch-img-${idx}`,
      title: channel.name,
      sender: channel.name,
      date: p.time,
      caption: p.caption || p.text || '',
      source: p.imageSource,
    }));
    const foundIndex = mediaList.findIndex((m) => m.source === post.imageSource);
    const initialIndex = foundIndex >= 0 ? foundIndex : 0;

    if (navigation?.navigate) {
      navigation.navigate('MediaViewer', {
        contact: { name: channel.name },
        group: { name: channel.name },
        isGroup: true,
        mediaList,
        initialIndex,
        media: mediaList[initialIndex],
      });
    } else {
      Alert.alert(channel.name, post.caption || post.text);
    }
  };

  const handleChannelInfo = () => {
    if (navigation?.navigate) {
      try {
        navigation.navigate('ChannelInformation', {
          channel,
          isMuted,
        });
      } catch (e) {
        Alert.alert(
          channel.name,
          `${channel.subscribersCount.toLocaleString()} subscribers\n\n${channel.description}`
        );
      }
    } else {
      Alert.alert(
        channel.name,
        `${channel.subscribersCount.toLocaleString()} subscribers\n\n${channel.description}`
      );
    }
  };

  const renderChannelAvatar = () => {
    if (channel.avatarSource) {
      return (
        <Image
          source={channel.avatarSource}
          style={[
            styles.headerAvatar,
            { backgroundColor: palette.avatarPlaceholderBg },
          ]}
          resizeMode="cover"
        />
      );
    }
    return (
      <View
        style={[
          styles.headerAvatarCircle,
          { backgroundColor: channel.avatarColor || accentColor },
        ]}
      >
        <Text style={styles.headerAvatarText}>
          {channel.avatarText || channel.name.slice(0, 2).toUpperCase()}
        </Text>
      </View>
    );
  };

  const renderPostCard = ({ item }) => (
    <View style={[styles.postCard, { backgroundColor: palette.cardBg }]}>
      {item.imageSource && (
        <TouchableOpacity
          activeOpacity={0.88}
          onPress={() => handleOpenImageViewer(item)}
          style={styles.postImageContainer}
        >
          <Image
            source={item.imageSource}
            style={[
              styles.postImage,
              { backgroundColor: palette.imagePlaceholderBg },
            ]}
            resizeMode="cover"
          />
          <View style={styles.expandBadge}>
            <Ionicons name="expand-outline" size={14} color="#FFFFFF" />
            <Text style={styles.expandBadgeText}>View</Text>
          </View>
        </TouchableOpacity>
      )}

      {item.text ? (
        <Text
          style={[
            styles.postText,
            {
              color: palette.postText,
              fontSize: postFontSize,
              lineHeight: Math.round(postFontSize * 1.45),
            },
          ]}
        >
          {item.text}
        </Text>
      ) : null}

      <View style={styles.reactionsRow}>
        {item.reactions.map((rec) => (
          <TouchableOpacity
            key={rec.id}
            style={[
              styles.reactionChip,
              {
                backgroundColor: palette.chipBg,
                borderColor: palette.chipBorder,
              },
              rec.reacted && {
                backgroundColor: palette.chipActiveBg,
                borderColor: accentColor,
              },
            ]}
            activeOpacity={0.75}
            onPress={() => handleToggleReaction(item.id, rec.id)}
          >
            <Text style={styles.reactionEmoji}>{rec.emoji}</Text>
            <Text
              style={[
                styles.reactionCount,
                { color: palette.chipText },
                rec.reacted && { color: palette.chipActiveText },
              ]}
            >
              {rec.count}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.postMetaRow}>
        <View style={styles.viewsBox}>
          <Ionicons name="eye-outline" size={14} color={palette.metaText} />
          <Text style={[styles.viewsText, { color: palette.metaText }]}>
            {formatViews(item.views)}
          </Text>
        </View>
        <Text style={[styles.postTimeText, { color: palette.metaText }]}>
          {item.time}
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: palette.feedBg }]}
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

        <TouchableOpacity
          style={styles.headerInfoBtn}
          activeOpacity={0.75}
          onPress={handleChannelInfo}
        >
          {renderChannelAvatar()}

          <View style={styles.headerTextBox}>
            <Text style={styles.headerTitle} numberOfLines={1}>
              {channel.name}
            </Text>
            <Text style={styles.headerSubtitle} numberOfLines={1}>
              {channel.subscribersCount.toLocaleString()}{' '}
              {channel.subscribersCount === 1 ? 'subscriber' : 'subscribers'}
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.headerBtn}
          activeOpacity={0.75}
          onPress={handleChannelInfo}
        >
          <Ionicons name="information-circle-outline" size={22} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={renderPostCard}
        contentContainerStyle={[
          styles.feedContent,
          posts.length === 0 && styles.emptyFeedContent,
        ]}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <View
              style={[
                styles.emptyIconBadge,
                { backgroundColor: palette.emptyBadgeBg },
              ]}
            >
              <Ionicons name="megaphone-outline" size={28} color={accentColor} />
            </View>
            <Text style={[styles.emptyTitle, { color: palette.emptyTitle }]}>
              No posts yet
            </Text>
            <Text
              style={[styles.emptySubtitle, { color: palette.emptySubtitle }]}
            >
              Broadcast posts published in this channel will appear here.
            </Text>
          </View>
        }
      />

      <TouchableOpacity
        style={[
          styles.bottomBar,
          {
            backgroundColor: palette.bottomBarBg,
            borderTopColor: palette.bottomBarBorder,
          },
        ]}
        activeOpacity={0.8}
        onPress={() => setIsMuted((prev) => !prev)}
      >
        <Ionicons
          name={isMuted ? 'volume-high-outline' : 'volume-mute-outline'}
          size={20}
          color={accentColor}
        />
        <Text style={[styles.bottomBarText, { color: accentColor }]}>
          {isMuted ? 'UNMUTE CHANNEL' : 'MUTE CHANNEL'}
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E6EBEE',
  },
  header: {
    backgroundColor: '#517DA2',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 10,
    elevation: 4,
  },
  headerBtn: {
    padding: 6,
  },
  headerInfoBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 4,
  },
  headerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#D6E6F2',
  },
  headerAvatarCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerAvatarText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  headerTextBox: {
    flex: 1,
    marginLeft: 10,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  headerSubtitle: {
    color: '#D6E6F2',
    fontSize: 12,
    marginTop: 1,
  },
  feedContent: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    gap: 10,
    paddingBottom: 20,
  },
  emptyFeedContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
    paddingVertical: 40,
  },
  emptyIconBadge: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#DCE6EE',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2C3E50',
  },
  emptySubtitle: {
    fontSize: 13,
    color: '#707579',
    textAlign: 'center',
    marginTop: 4,
    lineHeight: 19,
  },
  postCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    elevation: 1,
  },
  postImageContainer: {
    position: 'relative',
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 10,
  },
  postImage: {
    width: '100%',
    height: 185,
    backgroundColor: '#ECEFF1',
  },
  expandBadge: {
    position: 'absolute',
    right: 8,
    bottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(18, 22, 26, 0.72)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    gap: 4,
  },
  expandBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
  },
  postText: {
    fontSize: 14.5,
    color: '#1A1A1A',
    lineHeight: 21,
  },
  reactionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 10,
    gap: 8,
  },
  reactionChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F4F8',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E1E7EC',
    gap: 5,
  },
  reactionChipActive: {
    backgroundColor: '#E3F0FA',
    borderColor: '#517DA2',
  },
  reactionEmoji: {
    fontSize: 14,
  },
  reactionCount: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#517DA2',
  },
  reactionCountActive: {
    color: '#2B5B84',
  },
  postMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 8,
    gap: 10,
  },
  viewsBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  viewsText: {
    fontSize: 11.5,
    color: '#8E959E',
  },
  postTimeText: {
    fontSize: 11.5,
    color: '#8E959E',
  },
  bottomBar: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    borderTopWidth: 0.6,
    borderTopColor: '#D5DCE2',
    gap: 8,
  },
  bottomBarText: {
    color: '#517DA2',
    fontSize: 13.5,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
});