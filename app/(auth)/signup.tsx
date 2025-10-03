import * as React from 'react';
import { 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  View,
  KeyboardAvoidingView,
  Platform,
  Text,
  SafeAreaView,
  ScrollView,
  useColorScheme,
  Image,
  ActivityIndicator
} from 'react-native';
import { useSignUp } from '@clerk/clerk-expo';
import { Link, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import ThemedView from '../../components/ThemedView';
import ThemedText from '../../components/ThemedText';
import Themedstatusbar from '../../components/Themedstatusbar';

export default function SignUpScreen() {
  const { isLoaded, signUp, setActive } = useSignUp();
  const router = useRouter();
  const colors = useColorScheme();

  const [emailAddress, setEmailAddress] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [username, setusername] = React.useState('');
  const [pendingVerification, setPendingVerification] = React.useState(false);
  const [code, setCode] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [error, setError] = React.useState('');

  const onSignUpPress = async () => {
    if (!isLoaded) return;
    setError('');
    setIsSubmitting(true);

    try {
      await signUp.create({
        username,
        emailAddress,
        password,
      });

      

      await signUp.prepareEmailAddressVerification({ strategy: 'email_code' });
      setPendingVerification(true);
    } catch (err: any) {
      setError(err.errors?.[0]?.message || 'Something went wrong');
    } finally {
      setIsSubmitting(false);
    }
  };

  const onVerifyPress = async () => {
    if (!isLoaded) return;
    setError('');
    setIsSubmitting(true);

    try {
      const signUpAttempt = await signUp.attemptEmailAddressVerification({
        code,
      });

      if (signUpAttempt.status === 'complete') {
        await setActive({ session: signUpAttempt.createdSessionId });
        router.replace('/(tabs)');
      } else {
        setError('Verification failed. Please try again.');
      }
    } catch (err: any) {
      setError(err.errors?.[0]?.message || 'Verification failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderVerificationScreen = () => (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoid}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <ThemedView darkColor='#232323' lightColor='white' style={styles.content}>
            <View style={styles.header}>
              <ThemedText lightColor='black' darkColor='white' style={styles.title}>
                Verify Email
              </ThemedText>
              <ThemedText lightColor='black' darkColor='#9CA3AF' style={styles.subtitle}>
                Please enter the verification code sent to {emailAddress}
              </ThemedText>
            </View>

            <View style={styles.form}>
              <View style={styles.inputContainer}>
                <ThemedText lightColor='black' darkColor='#9CA3AF' style={styles.label}>
                  Verification Code
                </ThemedText>
                <TextInput
                  style={[
                    styles.input,
                    colors === 'dark' ? styles.inputDark : styles.inputLight,
                  ]}
                  value={code}
                  placeholder="Enter verification code"
                  placeholderTextColor={colors === 'dark' ? '#9CA3AF' : '#6B7280'}
                  onChangeText={setCode}
                  keyboardType="number-pad"
                  editable={!isSubmitting}
                />
              </View>

              {error ? (
                <ThemedText lightColor='red' darkColor='#FCA5A5' style={styles.error}>
                  {error}
                </ThemedText>
              ) : null}

              <TouchableOpacity
                style={[styles.button, (!code || isSubmitting) && styles.buttonDisabled]}
                onPress={onVerifyPress}
                disabled={!code || isSubmitting}
              >
                {isSubmitting ? (
                  <ActivityIndicator color="white" />
                ) : (
                  <Text style={styles.buttonText}>Verify Email</Text>
                )}
              </TouchableOpacity>
            </View>
          </ThemedView>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );

  if (pendingVerification) {
    return renderVerificationScreen();
  }

  return (
    <SafeAreaView style={styles.safeArea}>
            <Themedstatusbar darkColor='#232323' lightColor='white'/>
      
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoid}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <ThemedView darkColor='#232323' lightColor='white' style={styles.content}>
            <View style={styles.header}>
              <ThemedText lightColor='black' darkColor='white' style={styles.title}>
                Create Account
              </ThemedText>
              <ThemedText lightColor='black' darkColor='#9CA3AF' style={styles.subtitle}>
                Sign up to get started with our app
              </ThemedText>
            </View>

            <View style={styles.form}>
            <View style={styles.inputContainer}>
                <ThemedText lightColor='black' darkColor='#9CA3AF' style={styles.label}>
                  username
                </ThemedText>
                <TextInput
                  style={[
                    styles.input,
                    colors === 'dark' ? styles.inputDark : styles.inputLight,
                  ]}
                  value={username}
                  placeholder="Enter your username"
                  placeholderTextColor={colors === 'dark' ? '#9CA3AF' : '#6B7280'}
                  onChangeText={setusername}
                  autoCapitalize="none"
                  keyboardType="email-address"
                  editable={!isSubmitting}
                />
              </View>

              <View style={styles.inputContainer}>
                <ThemedText lightColor='black' darkColor='#9CA3AF' style={styles.label}>
                  Email Address
                </ThemedText>
                <TextInput
                  style={[
                    styles.input,
                    colors === 'dark' ? styles.inputDark : styles.inputLight,
                  ]}
                  value={emailAddress}
                  placeholder="Enter your email"
                  placeholderTextColor={colors === 'dark' ? '#9CA3AF' : '#6B7280'}
                  onChangeText={setEmailAddress}
                  autoCapitalize="none"
                  keyboardType="email-address"
                  editable={!isSubmitting}
                />
              </View>

              <View style={styles.inputContainer}>
                <ThemedText lightColor='black' darkColor='#9CA3AF' style={styles.label}>
                  Password
                </ThemedText>
                <View style={styles.passwordContainer}>
                  <TextInput
                    style={[
                      styles.input,
                      colors === 'dark' ? styles.inputDark : styles.inputLight,
                    ]}
                    value={password}
                    placeholder="Create a password"
                    placeholderTextColor={colors === 'dark' ? '#9CA3AF' : '#6B7280'}
                    secureTextEntry={!showPassword}
                    onChangeText={setPassword}
                    editable={!isSubmitting}
                  />
                  <TouchableOpacity
                    style={styles.eyeIcon}
                    onPress={() => setShowPassword(!showPassword)}
                    disabled={isSubmitting}
                  >
                    <Ionicons
                      name={showPassword ? "eye-off-outline" : "eye-outline"}
                      size={20}
                      color="#9CA3AF"
                    />
                  </TouchableOpacity>
                </View>
              </View>

              {error ? (
                <ThemedText lightColor='red' darkColor='#FCA5A5' style={styles.error}>
                  {error}
                </ThemedText>
              ) : null}

              <TouchableOpacity
                style={[
                  styles.button,
                  (!emailAddress || !password || isSubmitting) && styles.buttonDisabled
                ]}
                onPress={onSignUpPress}
                disabled={!emailAddress || !password || isSubmitting}
              >
                {isSubmitting ? (
                  <ActivityIndicator color="white" />
                ) : (
                  <Text style={styles.buttonText}>Sign Up</Text>
                )}
              </TouchableOpacity>

              <TouchableOpacity style={styles.googleButton}>
                <Image
                  source={{ uri: 'https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg' }}
                  style={styles.googleIcon}
                />
                <Text style={styles.googleButtonText}>Sign up with Google</Text>
              </TouchableOpacity>

              <View style={styles.footer}>
                <ThemedText lightColor='black' darkColor='#9CA3AF' style={styles.footerText}>
                  Already have an account?{' '}
                  <TouchableOpacity onPress={()=>router.push('/login')} >
                    <Text style={styles.footerLink}>Log in</Text>
                  </TouchableOpacity>
                </ThemedText>
              </View>
            </View>
          </ThemedView>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#1E1B4B',
  },
  keyboardAvoid: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    padding: 24,
  },
  header: {
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    opacity: 0.8,
  },
  form: {
    gap: 20,
  },
  inputContainer: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
  },
  input: {
    height: 50,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    width: '100%',
  },
  inputDark: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    color: '#FFFFFF',
  },
  inputLight: {
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
    color: '#000000',
  },
  passwordContainer: {
    position: 'relative',
  },
  eyeIcon: {
    position: 'absolute',
    right: 16,
    top: '50%',
    transform: [{ translateY: -10 }],
  },
  error: {
    fontSize: 14,
    marginTop: -10,
  },
  button: {
    backgroundColor: '#4F46E5',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    height: 50,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    height: 50,
  },
  googleIcon: {
    width: 20,
    height: 20,
    marginRight: 10,
  },
  googleButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F1F1F',
  },
  footer: {
    marginTop: 24,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
  },
  footerLink: {
    color: '#4F46E5',
    fontWeight: '600',
  },
});

