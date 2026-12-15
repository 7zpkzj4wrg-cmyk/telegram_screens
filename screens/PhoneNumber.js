import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';
import CountryPicker from 'react-native-country-picker-modal';

export default function PhoneNumberScreen({ navigation }) {
  const [countryCode, setCountryCode] = useState('PS');
  const [country, setCountry] = useState({
    cca2: 'PS',
    name: 'Palestine',
    callingCode: ['970'],
  });
  const [callingCode, setCallingCode] = useState('970');
  const [phoneNumber, setPhoneNumber] = useState('599123456');
  const [isPickerVisible, setIsPickerVisible] = useState(false);

  const onSelectCountry = (selected) => {
    setCountryCode(selected.cca2);
    setCountry(selected);
    const nextCode = selected.callingCode?.[0] || '';
    setCallingCode(nextCode);
    setIsPickerVisible(false);
  };

  const handleContinue = () => {
    const cleanedNumber = phoneNumber.replace(/\D/g, '');
    if (cleanedNumber.length < 6) {
      Alert.alert('تنبيه', 'يرجى إدخال رقم هاتف صحيح للمتابعة.');
      return;
    }

    const fullPhone = `+${callingCode} ${cleanedNumber}`;

    if (navigation) {
      navigation.navigate('VerificationCode', { phoneNumber: fullPhone });
    } else {
      Alert.alert('Number verified', `Number used: ${fullPhone}`);
    }
  };

  const countryNameText =
    typeof country?.name === 'string'
      ? country.name
      : country?.name?.common || 'Select Country';

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => {
            if (navigation && navigation.canGoBack()) {
              navigation.goBack();
            }
          }}
        >
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.contentContainer}>
        <Text style={styles.title}>Your Phone Number</Text>
        <Text style={styles.subtitle}>
          Please confirm your country code and enter{'\n'}your phone number.
        </Text>

        <TouchableOpacity
          style={styles.countrySelector}
          activeOpacity={0.75}
          onPress={() => setIsPickerVisible(true)}
        >
          <CountryPicker
            countryCode={countryCode}
            withFilter
            withFlag
            withCallingCode
            withCountryNameButton={false}
            visible={isPickerVisible}
            onSelect={onSelectCountry}
            onClose={() => setIsPickerVisible(false)}
            renderFlagButton={() => (
              <View style={styles.flagAndNameRow}>
                <Text style={styles.countryName}>{countryNameText}</Text>
                <Text style={styles.arrowDown}>▾</Text>
              </View>
            )}
          />
        </TouchableOpacity>

        <View style={styles.phoneRow}>
          <View style={styles.dialCodeBox}>
            <Text style={styles.dialCodeText}>+{callingCode}</Text>
          </View>

          <TextInput
            style={styles.phoneInput}
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            keyboardType="phone-pad"
            placeholder="Phone number"
            placeholderTextColor="#9AA0A6"
            maxLength={15}
          />
        </View>

        <Text style={styles.hintText}>
          Sample number pre-filled for testing. You can edit it anytime.
        </Text>
      </View>

      <View style={styles.footerContainer}>
        <TouchableOpacity
          style={styles.continueButton}
          activeOpacity={0.85}
          onPress={handleContinue}
        >
          <Text style={styles.continueButtonText}>→</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  topBar: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: 24,
    color: '#1A1A1A',
    fontWeight: '600',
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 28,
    paddingTop: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 15,
    color: '#707579',
    lineHeight: 22,
    marginBottom: 26,
  },
  countrySelector: {
    borderWidth: 1.5,
    borderColor: '#24A1DE',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 13,
    marginBottom: 16,
  },
  flagAndNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  countryName: {
    flex: 1,
    fontSize: 16,
    color: '#1A1A1A',
    fontWeight: '500',
  },
  arrowDown: {
    fontSize: 16,
    color: '#707579',
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  dialCodeBox: {
    width: 82,
    borderWidth: 1.5,
    borderColor: '#D0D5DD',
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F8FAFC',
  },
  dialCodeText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  phoneInput: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: '#24A1DE',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: '#1A1A1A',
    fontWeight: '500',
  },
  hintText: {
    marginTop: 12,
    fontSize: 13,
    color: '#707579',
  },
  footerContainer: {
    paddingHorizontal: 24,
    paddingBottom: 28,
    alignItems: 'flex-end',
  },
  continueButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#24A1DE',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 4,
  },
  continueButtonText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '700',
  },
});