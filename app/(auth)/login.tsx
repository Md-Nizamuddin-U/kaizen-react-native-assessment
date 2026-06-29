import { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Fingerprint } from 'lucide-react-native';
import { useUser } from '@/contexts/UserContext';

const india = { flag: '🇮🇳', code: '+91', name: 'India' };

export default function LoginScreen() {
  const router = useRouter();
  const { setUser } = useUser();
  const [phone, setPhone] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [keepLoggedIn, setKeepLoggedIn] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const updateField = (
    field: 'phone' | 'firstName' | 'lastName' | 'email',
    value: string,
    setter: (value: string) => void,
  ) => {
    setter(value);

    if (value.trim()) {
      setErrors((currentErrors) => {
        const nextErrors = { ...currentErrors };
        delete nextErrors[field];
        return nextErrors;
      });
    }
  };

  const handleLogin = () => {
    const nextErrors: Record<string, string> = {};

    if (!phone.trim()) nextErrors.phone = 'Phone number is required';
    if (!firstName.trim()) nextErrors.firstName = 'First name is required';
    if (!lastName.trim()) nextErrors.lastName = 'Last name is required';
    if (!email.trim()) nextErrors.email = 'Email address is required';

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    setUser({
      phone: phone.trim(),
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
    });
    router.replace('/(tabs)/home');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.logoContainer}>
        <Image
          source={require('@/assets/images/Frame.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      <View style={styles.form}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Phone Number<Text style={styles.required}>*</Text></Text>
          <View style={[styles.phoneInput, errors.phone && styles.inputError]}>
            <View style={styles.countryChip}>
              <Text style={styles.flag}>{india.flag}</Text>
              <Text style={styles.countryCode}>{india.code}</Text>
            </View>
            <TextInput
              style={styles.phoneTextInput}
              placeholder="Enter Your Phone Number"
              placeholderTextColor="#C9CDD6"
              keyboardType="phone-pad"
              value={phone}
              onChangeText={(value) => updateField('phone', value, setPhone)}
            />
          </View>
          {errors.phone ? <Text style={styles.errorText}>{errors.phone}</Text> : null}
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>First Name<Text style={styles.required}>*</Text></Text>
          <TextInput
            style={[styles.input, errors.firstName && styles.inputError]}
            placeholder="Enter Your Name"
            placeholderTextColor="#C9CDD6"
            value={firstName}
            onChangeText={(value) => updateField('firstName', value, setFirstName)}
          />
          {errors.firstName ? <Text style={styles.errorText}>{errors.firstName}</Text> : null}
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Last Name<Text style={styles.required}>*</Text></Text>
          <TextInput
            style={[styles.input, errors.lastName && styles.inputError]}
            placeholder="Enter Your Name"
            placeholderTextColor="#C9CDD6"
            value={lastName}
            onChangeText={(value) => updateField('lastName', value, setLastName)}
          />
          {errors.lastName ? <Text style={styles.errorText}>{errors.lastName}</Text> : null}
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email Address<Text style={styles.required}>*</Text></Text>
          <TextInput
            style={[styles.input, errors.email && styles.inputError]}
            placeholder="Enter Your Email"
            placeholderTextColor="#C9CDD6"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={(value) => updateField('email', value, setEmail)}
          />
          {errors.email ? <Text style={styles.errorText}>{errors.email}</Text> : null}
        </View>

        <TouchableOpacity style={styles.biometricRow} activeOpacity={0.7}>
          <Fingerprint size={15} color="#4078FF" />
          <Text style={styles.biometricText}>Use Biometric Login</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.loginButton}
          onPress={handleLogin}
          activeOpacity={0.82}
        >
          <Text style={styles.loginButtonText}>Log In</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.keepRow} onPress={() => setKeepLoggedIn(!keepLoggedIn)} activeOpacity={0.7}>
          <Text style={styles.keepText}>Keep me logged in</Text>
          <View style={[styles.switchTrack, keepLoggedIn && styles.switchTrackActive]}>
            <View style={[styles.switchThumb, keepLoggedIn && styles.switchThumbActive]} />
          </View>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.signupRow} activeOpacity={0.7}>
        <Text style={styles.signupText}>Don&apos;t have an account ? </Text>
        <Text style={styles.signupLink}>Sign Up</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    minHeight: '100%',
    paddingHorizontal: 20,
    paddingTop: 74,
    paddingBottom: 30,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 22,
  },
  logo: {
    width: 178,
    height: 133,
  },
  form: {
    gap: 12,
  },
  inputGroup: {
    gap: 7,
  },
  errorText: {
    color: '#EF4444',
    fontSize: 12,
    fontWeight: '600',
  },
  label: {
    color: '#242933',
    fontSize: 15,
    fontWeight: '600',
  },
  required: {
    color: '#F06A6A',
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: '#EEF1F6',
    borderRadius: 11,
    paddingHorizontal: 13,
    color: '#1F2937',
    fontSize: 14,
    backgroundColor: '#FFFFFF',
  },
  inputError: {
    borderColor: '#EF4444',
  },
  phoneInput: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EEF1F6',
    borderRadius: 11,
    backgroundColor: '#FFFFFF',
  },
  countryChip: {
    width: 86,
    height: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    borderRightWidth: 1,
    borderRightColor: '#EEF1F6',
  },
  flag: {
    fontSize: 17,
  },
  countryCode: {
    color: '#242933',
    fontSize: 13,
    fontWeight: '700',
  },
  phoneTextInput: {
    flex: 1,
    height: '100%',
    paddingHorizontal: 13,
    color: '#1F2937',
    fontSize: 14,
  },
  biometricRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginTop: 2,
    marginBottom: 10,
  },
  biometricText: {
    color: '#6B7280',
    fontSize: 13,
  },
  loginButton: {
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    backgroundColor: '#4078FF',
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  keepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  keepText: {
    color: '#8A8F9B',
    fontSize: 13,
  },
  switchTrack: {
    width: 38,
    height: 22,
    padding: 2,
    borderRadius: 11,
    backgroundColor: '#E4E7EE',
  },
  switchTrackActive: {
    backgroundColor: '#DCE6FF',
  },
  switchThumb: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#FFFFFF',
  },
  switchThumbActive: {
    transform: [{ translateX: 16 }],
  },
  signupRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 'auto',
  },
  signupText: {
    color: '#8A8F9B',
    fontSize: 13,
  },
  signupLink: {
    color: '#4078FF',
    fontSize: 13,
    fontWeight: '700',
  },
});
