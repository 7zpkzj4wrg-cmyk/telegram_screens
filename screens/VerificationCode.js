import React, { useState, useRef } from 'react';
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

const DEMO_CODE = '12345';

export default function VerificationCodeScreen({ navigation, route }) {
  const phoneNumber = route?.params?.phoneNumber || '+970 599123456';
  const [code, setCode] = useState(['', '', '', '', '']);
  const [errorMessage, setErrorMessage] = useState('');
  const inputRefs = useRef([]);

  const verifyEnteredCode = (enteredCode) => {
    if (enteredCode === DEMO_CODE) {
      setErrorMessage('');
      if (navigation) {
        navigation.navigate('ChatList');
      } else {
        Alert.alert('Verified successfully', 'Navigating to the chat list');
      }
    } else {
      setErrorMessage('Invalid code. Please enter the demo code: 12345');
    }
  };

  const handleChangeText = (text, index) => {
    const digit = text.replace(/\D/g, '').slice(-1);
    const updatedCode = [...code];
    updatedCode[index] = digit;
    setCode(updatedCode);
    setErrorMessage('');

    if (digit && index < 4) {
      inputRefs.current[index + 1]?.focus();
    }

    const fullCode = updatedCode.join('');
    if (fullCode.length === 5) {
      verifyEnteredCode(fullCode);
    }
  };

  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyButton = () => {
    const fullCode = code.join('');
    if (fullCode.length < 5) {
      setErrorMessage('Please enter all 5 digits.');
      return;
    }
    verifyEnteredCode(fullCode);
  };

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
        <Text style={styles.title}>Enter Code</Text>

        <Text style={styles.subtitle}>
          We've sent an SMS with an activation code to your phone{' '}
          <Text style={styles.phoneHighlight}>{phoneNumber}</Text>.
        </Text>

        <TouchableOpacity
          style={styles.editNumberButton}
          onPress={() => {
            if (navigation && navigation.canGoBack()) {
              navigation.goBack();
            } else if (navigation) {
              navigation.navigate('PhoneNumber');
            }
          }}
        >
          <Text style={styles.editNumberText}>Wrong number? Edit phone</Text>
        </TouchableOpacity>

        <View style={styles.codeRow}>
          {code.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => (inputRefs.current[index] = ref)}
              style={[
                styles.codeBox,
                digit ? styles.codeBoxFilled : null,
                errorMessage ? styles.codeBoxError : null,
              ]}
              value={digit}
              onChangeText={(text) => handleChangeText(text, index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
              keyboardType="number-pad"
              maxLength={1}
              autoFocus={index === 0}
              textAlign="center"
            />
          ))}
        </View>

        {errorMessage ? (
          <Text style={styles.errorText}>{errorMessage}</Text>
        ) : (
          <Text style={styles.demoHint}>
            Demo verification code: <Text style={styles.demoCodeBold}>12345</Text>
          </Text>
        )}
      </View>

      <View style={styles.footerContainer}>
        <TouchableOpacity
          style={styles.verifyButton}
          activeOpacity={0.85}
          onPress={handleVerifyButton}
        >
          <Text style={styles.verifyButtonText}>→</Text>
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
  },
  phoneHighlight: {
    fontWeight: '700',
    color: '#1A1A1A',
  },
  editNumberButton: {
    marginTop: 10,
    marginBottom: 28,
    alignSelf: 'flex-start',
  },
  editNumberText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#24A1DE',
  },
  codeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  codeBox: {
    flex: 1,
    height: 54,
    borderWidth: 1.5,
    borderColor: '#D0D5DD',
    borderRadius: 10,
    fontSize: 22,
    fontWeight: '700',
    color: '#1A1A1A',
    backgroundColor: '#F8FAFC',
  },
  codeBoxFilled: {
    borderColor: '#24A1DE',
    backgroundColor: '#FFFFFF',
  },
  codeBoxError: {
    borderColor: '#E53935',
  },
  demoHint: {
    marginTop: 16,
    fontSize: 13,
    color: '#707579',
  },
  demoCodeBold: {
    fontWeight: '700',
    color: '#24A1DE',
  },
  errorText: {
    marginTop: 16,
    fontSize: 13,
    color: '#E53935',
    fontWeight: '500',
  },
  footerContainer: {
    paddingHorizontal: 24,
    paddingBottom: 28,
    alignItems: 'flex-end',
  },
  verifyButton: {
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
  verifyButtonText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '700',
  },
});