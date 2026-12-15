import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppearance } from '../AppearanceContext';

const ACCENT_COLORS = [
  { id: 'steel', name: 'Telegram Blue', hex: '#517DA2' },
  { id: 'sky', name: 'Sky Cyan', hex: '#24A1DE' },
  { id: 'teal', name: 'Teal', hex: '#00897B' },
  { id: 'purple', name: 'Amethyst', hex: '#8E24AA' },
  { id: 'coral', name: 'Coral', hex: '#E57373' },
];

const TEXT_SIZE_OPTIONS = [
  { id: 'small', label: 'Small', fontSize: 13 },
  { id: 'medium', label: 'Medium', fontSize: 15 },
  { id: 'large', label: 'Large', fontSize: 17.5 },
];
export default function ChatAppearance({ navigation, route }) {
  const { appearance, updateAppearance } = useAppearance();
  const initialFromRoute = route?.params?.appearance || {};
  const theme =
    appearance?.theme === 'dark' || initialFromRoute.theme === 'dark'
      ? 'dark'
      : 'light';
  const accentColor =
    appearance?.accentColor || initialFromRoute.accentColor || '#517DA2';
  const textSize = ['small', 'medium', 'large'].includes(appearance?.textSize)
    ? appearance.textSize
    : ['small', 'medium', 'large'].includes(initialFromRoute.textSize)
    ? initialFromRoute.textSize
    : 'medium';
  const isDark = theme === 'dark';
  const currentSizeObj =
    TEXT_SIZE_OPTIONS.find((item) => item.id === textSize) ||
    TEXT_SIZE_OPTIONS[1];
  const currentAppearancePayload = {
    theme,
    accentColor,
    textSize,
  };
  const handleSelectTheme = (nextTheme) => {
    updateAppearance({ theme: nextTheme });
  };
  const handleSelectAccentColor = (hex) => {
    updateAppearance({ accentColor: hex });
  };
  const handleSelectTextSize = (sizeId) => {
    updateAppearance({ textSize: sizeId });
  };

  const handleSaveAndReturn = () => {
    updateAppearance(currentAppearancePayload);

    if (navigation?.navigate) {
      navigation.navigate({
        name: 'ChatList',
        params: { appearance: currentAppearancePayload },
        merge: true,
      });
    } else if (navigation?.canGoBack?.()) {
      navigation.goBack();
    }
  };
  const previewBg = isDark ? '#121B22' : '#E6EBEE';
  const incomingBubbleBg = isDark ? '#202C33' : '#FFFFFF';
  const incomingTextColor = isDark ? '#E9EDEF' : '#1A1A1A';
  const outgoingBubbleBg = isDark ? accentColor : '#E3F2FD';
  const outgoingTextColor = isDark ? '#FFFFFF' : '#1A1A1A';
  const metaColor = isDark ? '#9BA7B0' : '#707579';

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={accentColor} />

      <View style={[styles.header, { backgroundColor: accentColor }]}>
        <TouchableOpacity
          style={styles.headerBtn}
          activeOpacity={0.75}
          onPress={handleSaveAndReturn}>
          <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
        </TouchableOpacity>

        <Text style={styles.headerTitle} numberOfLines={1}>
          Chat Appearance
        </Text>

        <TouchableOpacity
          style={styles.applyBtn}
          activeOpacity={0.75}
          onPress={handleSaveAndReturn}>
          <Text style={[styles.applyBtnText, { color: accentColor }]}>
            Save
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.sectionCard}>
          <Text style={[styles.sectionTitle, { color: accentColor }]}>
            PREVIEW
          </Text>

          <View style={[styles.previewCanvas, { backgroundColor: previewBg }]}>
            <View
              style={[
                styles.datePill,
                {
                  backgroundColor: isDark
                    ? 'rgba(255,255,255,0.12)'
                    : 'rgba(0,0,0,0.08)',
                },
              ]}>
              <Text style={[styles.datePillText, { color: metaColor }]}>
                Today
              </Text>
            </View>
            <View
              style={[
                styles.incomingBubble,
                { backgroundColor: incomingBubbleBg },
              ]}>
              <Text
                style={[
                  styles.bubbleText,
                  {
                    color: incomingTextColor,
                    fontSize: currentSizeObj.fontSize,
                    lineHeight: Math.round(currentSizeObj.fontSize * 1.4),
                  },
                ]}>
                Switch theme, accent color, or text size to preview right here.
              </Text>
              <Text style={[styles.bubbleTime, { color: metaColor }]}>
                12:30 PM
              </Text>
            </View>
            <View
              style={[
                styles.outgoingBubble,
                { backgroundColor: outgoingBubbleBg },
              ]}>
              <Text
                style={[
                  styles.bubbleText,
                  {
                    color: outgoingTextColor,
                    fontSize: currentSizeObj.fontSize,
                    lineHeight: Math.round(currentSizeObj.fontSize * 1.4),
                  },
                ]}>
                Looks super clean! Everything updates in real time.
              </Text>
              <View style={styles.outgoingMetaRow}>
                <Text style={[styles.bubbleTime, { color: metaColor }]}>
                  12:31 PM
                </Text>
                <Ionicons
                  name="checkmark-done"
                  size={14}
                  color={isDark ? '#FFFFFF' : accentColor}
                />
              </View>
            </View>
          </View>
        </View>
        <View style={styles.sectionCard}>
          <Text style={[styles.sectionTitle, { color: accentColor }]}>
            COLOR THEME
          </Text>

          <View style={styles.themeRow}>
            <TouchableOpacity
              style={[
                styles.themeOption,
                theme === 'light' && {
                  borderColor: accentColor,
                  backgroundColor: '#F3F8FC',
                },
              ]}
              activeOpacity={0.75}
              onPress={() => handleSelectTheme('light')}>
              <Ionicons
                name="sunny-outline"
                size={20}
                color={theme === 'light' ? accentColor : '#707579'}
              />
              <Text
                style={[
                  styles.themeOptionText,
                  theme === 'light' && {
                    color: accentColor,
                    fontWeight: '700',
                  },
                ]}>
                Light
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.themeOption,
                theme === 'dark' && {
                  borderColor: accentColor,
                  backgroundColor: '#F3F8FC',
                },
              ]}
              activeOpacity={0.75}
              onPress={() => handleSelectTheme('dark')}>
              <Ionicons
                name="moon-outline"
                size={20}
                color={theme === 'dark' ? accentColor : '#707579'}
              />
              <Text
                style={[
                  styles.themeOptionText,
                  theme === 'dark' && {
                    color: accentColor,
                    fontWeight: '700',
                  },
                ]}>
                Dark
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.sectionCard}>
          <Text style={[styles.sectionTitle, { color: accentColor }]}>
            ACCENT COLOR
          </Text>

          <View style={styles.colorsRow}>
            {ACCENT_COLORS.map((item) => {
              const isSelected = accentColor === item.hex;
              return (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.colorCircle,
                    { backgroundColor: item.hex },
                    isSelected && styles.colorCircleSelected,
                  ]}
                  activeOpacity={0.8}
                  onPress={() => handleSelectAccentColor(item.hex)}>
                  {isSelected && (
                    <Ionicons name="checkmark" size={20} color="#FFFFFF" />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
        <View style={styles.sectionCard}>
          <Text style={[styles.sectionTitle, { color: accentColor }]}>
            MESSAGE TEXT SIZE ({currentSizeObj.label.toUpperCase()})
          </Text>

          <View style={styles.sizesRow}>
            {TEXT_SIZE_OPTIONS.map((opt) => {
              const isSelected = textSize === opt.id;
              return (
                <TouchableOpacity
                  key={opt.id}
                  style={[
                    styles.sizeChip,
                    isSelected && {
                      borderColor: accentColor,
                      backgroundColor: '#F3F8FC',
                    },
                  ]}
                  activeOpacity={0.75}
                  onPress={() => handleSelectTextSize(opt.id)}>
                  <Text
                    style={[
                      styles.sizeChipText,
                      isSelected && {
                        color: accentColor,
                        fontWeight: '700',
                      },
                    ]}>
                    {opt.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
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
  applyBtn: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
  },
  applyBtnText: {
    fontSize: 13.5,
    fontWeight: '700',
  },
  scrollContent: {
    paddingBottom: 28,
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
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  previewCanvas: {
    borderRadius: 12,
    padding: 12,
    gap: 8,
  },
  datePill: {
    alignSelf: 'center',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 10,
    marginBottom: 4,
  },
  datePillText: {
    fontSize: 11,
    fontWeight: '600',
  },
  incomingBubble: {
    alignSelf: 'flex-start',
    maxWidth: '84%',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    borderBottomLeftRadius: 3,
  },
  outgoingBubble: {
    alignSelf: 'flex-end',
    maxWidth: '84%',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    borderBottomRightRadius: 3,
  },
  bubbleText: {
    fontWeight: '400',
  },
  bubbleTime: {
    fontSize: 11,
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  outgoingMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 4,
    gap: 4,
  },
  themeRow: {
    flexDirection: 'row',
    gap: 12,
  },
  themeOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1.4,
    borderColor: '#DCE2E8',
    backgroundColor: '#FFFFFF',
    gap: 8,
  },
  themeOptionText: {
    fontSize: 14.5,
    color: '#455A64',
    fontWeight: '600',
  },
  colorsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  colorCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  colorCircleSelected: {
    borderWidth: 3,
    borderColor: '#1A1A1A',
  },
  sizesRow: {
    flexDirection: 'row',
    gap: 10,
  },
  sizeChip: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1.4,
    borderColor: '#DCE2E8',
    backgroundColor: '#FFFFFF',
  },
  sizeChipText: {
    fontSize: 14,
    color: '#455A64',
    fontWeight: '600',
  },
});
