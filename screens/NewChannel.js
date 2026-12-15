import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const CHANNEL_AVATAR_COLORS = [
  '#517DA2',
  '#24A1DE',
  '#00897B',
  '#8E24AA',
  '#E53935',
  '#5B8DEF',
];

export default function NewChannel({ navigation }) {
  const [channelName, setChannelName] = useState('');
  const [description, setDescription] = useState('');
  const [avatarColorIndex, setAvatarColorIndex] = useState(0);

  const trimmedName = channelName.trim();
  const trimmedDescription = description.trim();
  const isCreateEnabled = trimmedName.length > 0;
  const selectedColor = CHANNEL_AVATAR_COLORS[avatarColorIndex];

  const handleBack = () => {
    if (navigation?.canGoBack?.()) {
      navigation.goBack();
    } else if (navigation?.navigate) {
      navigation.navigate('NewMessage');
    }
  };

  const handleCycleColor = () => {
    setAvatarColorIndex((prev) => (prev + 1) % CHANNEL_AVATAR_COLORS.length);
  };

  const handleCreateChannel = () => {
    if (!isCreateEnabled) {
      Alert.alert(
        'Channel Name Required',
        'Please enter a name for your channel.'
      );
      return;
    }

    const initials = trimmedName
      .split(' ')
      .filter(Boolean)
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    const slug = trimmedName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '');

    const finalDescription =
      trimmedDescription ||
      'Course broadcast channel created in Expo React Native.';

    const createdChannel = {
      id: `ch-${Date.now()}`,
      name: trimmedName,
      lastMessage: 'No posts yet',
      time: 'Just now',
      avatarText: initials || trimmedName.slice(0, 2).toUpperCase(),
      avatarColor: selectedColor,
      avatarSource: null,
      isGroup: false,
      isChannel: true,
      isNewChannel: true,
      subscribersCount: 1,
      description: finalDescription,
      publicLink: `https://t.me/${slug || 'course_channel'}`,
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
            params: { newChannel: createdChannel },
            merge: true,
          });
        }

        navigation.navigate('ChannelFeed', {
          channel: createdChannel,
          newChannel: createdChannel,
        });
      } catch (e) {
        Alert.alert(
          'Navigation Error',
          'Check ChannelFeed route name in App.js.'
        );
      }
    }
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
          onPress={handleBack}
        >
          <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
        </TouchableOpacity>

        <Text style={styles.headerTitle} numberOfLines={1}>
          New Channel
        </Text>

        <TouchableOpacity
          style={[
            styles.headerCreateBtn,
            isCreateEnabled
              ? styles.headerCreateBtnActive
              : styles.headerCreateBtnDisabled,
          ]}
          activeOpacity={0.75}
          disabled={!isCreateEnabled}
          onPress={handleCreateChannel}
        >
          <Text
            style={[
              styles.headerCreateText,
              !isCreateEnabled && styles.headerCreateTextDisabled,
            ]}
          >
            Create
          </Text>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        style={styles.flexOne}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.card}>
            <View style={styles.photoAndNameRow}>
              <TouchableOpacity
                style={[
                  styles.channelPhotoPlaceholder,
                  { backgroundColor: selectedColor },
                ]}
                activeOpacity={0.8}
                onPress={handleCycleColor}
              >
                {initialsPreview ? (
                  <Text style={styles.channelPhotoInitials}>
                    {initialsPreview}
                  </Text>
                ) : (
                  <Ionicons name="camera-outline" size={28} color="#FFFFFF" />
                )}

                <View style={styles.colorBadge}>
                  <Ionicons name="color-palette" size={12} color="#517DA2" />
                </View>
              </TouchableOpacity>

              <View style={styles.nameInputBox}>
                <TextInput
                  style={styles.nameInput}
                  placeholder="Channel name"
                  placeholderTextColor="#8E959E"
                  value={channelName}
                  onChangeText={setChannelName}
                  maxLength={50}
                  autoFocus
                />
                {channelName.length > 0 && (
                  <TouchableOpacity
                    onPress={() => setChannelName('')}
                    activeOpacity={0.75}
                  >
                    <Ionicons
                      name="close-circle"
                      size={18}
                      color="#8E959E"
                    />
                  </TouchableOpacity>
                )}
              </View>
            </View>

            <Text style={styles.hintText}>
              Tap the circle icon to change channel badge color
            </Text>

            <Text style={styles.fieldLabel}>Description</Text>
            <TextInput
              style={styles.descriptionInput}
              placeholder="You can provide an optional description for your channel"
              placeholderTextColor="#8E959E"
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={3}
              maxLength={180}
            />
            <Text style={styles.charCounter}>{description.length}/180</Text>
          </View>

          <View style={styles.infoBanner}>
            <Ionicons
              name="megaphone-outline"
              size={20}
              color="#517DA2"
              style={styles.bannerIcon}
            />
            <Text style={styles.bannerText}>
              Channels are a tool for broadcasting your public or course
              updates to subscribers.
            </Text>
          </View>

          <TouchableOpacity
            style={[
              styles.createChannelBtn,
              !isCreateEnabled && styles.createChannelBtnDisabled,
            ]}
            activeOpacity={0.85}
            disabled={!isCreateEnabled}
            onPress={handleCreateChannel}
          >
            <Ionicons name="checkmark-circle-outline" size={20} color="#FFFFFF" />
            <Text style={styles.createChannelBtnText}>Create Channel</Text>
          </TouchableOpacity>
        </ScrollView>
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
  headerTitle: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginLeft: 8,
  },
  headerCreateBtn: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
  },
  headerCreateBtnActive: {
    backgroundColor: '#FFFFFF',
  },
  headerCreateBtnDisabled: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  headerCreateText: {
    color: '#517DA2',
    fontSize: 14,
    fontWeight: '700',
  },
  headerCreateTextDisabled: {
    color: 'rgba(255, 255, 255, 0.6)',
  },
  scrollContent: {
    paddingBottom: 30,
  },
  card: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 18,
    borderBottomWidth: 0.6,
    borderBottomColor: '#E1E6EB',
  },
  photoAndNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  channelPhotoPlaceholder: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  channelPhotoInitials: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
  },
  colorBadge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0.6,
    borderColor: '#DCE2E8',
    elevation: 2,
  },
  nameInputBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 14,
    borderBottomWidth: 1.5,
    borderBottomColor: '#517DA2',
    paddingBottom: 6,
  },
  nameInput: {
    flex: 1,
    fontSize: 16,
    color: '#1A1A1A',
    paddingVertical: 2,
  },
  hintText: {
    fontSize: 11.5,
    color: '#8E959E',
    marginTop: 8,
  },
  fieldLabel: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#517DA2',
    marginTop: 18,
    marginBottom: 8,
  },
  descriptionInput: {
    fontSize: 14.5,
    color: '#1A1A1A',
    backgroundColor: '#F8FAFC',
    borderWidth: 0.8,
    borderColor: '#DCE2E8',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    textAlignVertical: 'top',
    minHeight: 82,
  },
  charCounter: {
    fontSize: 11,
    color: '#8E959E',
    textAlign: 'right',
    marginTop: 4,
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#EBF2F7',
    marginHorizontal: 16,
    marginTop: 14,
    padding: 12,
    borderRadius: 10,
  },
  bannerIcon: {
    marginRight: 10,
    marginTop: 1,
  },
  bannerText: {
    flex: 1,
    fontSize: 13,
    color: '#455A64',
    lineHeight: 18,
  },
  createChannelBtn: {
    backgroundColor: '#517DA2',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 16,
    marginTop: 20,
    paddingVertical: 14,
    borderRadius: 10,
    gap: 8,
    elevation: 2,
  },
  createChannelBtnDisabled: {
    backgroundColor: '#B0BEC5',
  },
  createChannelBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});