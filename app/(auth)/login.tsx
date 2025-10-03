import React from 'react';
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
  ActivityIndicator,
  Pressable
} from 'react-native';
import { Link, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useOAuth, useSignIn, useUser } from '@clerk/clerk-expo';
import ThemedView from '../../components/ThemedView';
import ThemedText from '../../components/ThemedText';
import * as WebBrowser from 'expo-web-browser'
import * as Linking from 'expo-linking'
import Themedstatusbar from '../../components/Themedstatusbar';
export default function Login() {
  const colors = useColorScheme();
  const { signIn, setActive, isLoaded } = useSignIn();
  const [emailAddress, setEmailAddress] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [error, setError] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);
const [username , setusername] = React.useState('test')
  const onSignInPress = React.useCallback(async () => {
    if (!isLoaded) return;

    setError('');
    setIsSubmitting(true);

    try {
      const signInAttempt = await signIn.create({
        identifier: emailAddress,
        password,
      });

      if (signInAttempt.status === 'complete') {
        await setActive({ session: signInAttempt.createdSessionId });
        router.replace('/(tabs)');
      } else {
        setError('Sign in failed. Please try again.');
      }
    } catch (err: any) {
      // Handle Clerk errors
      if (err.errors && err.errors.length > 0) {
        setError(err.errors[0].message || 'Sign in failed');
      } else {
        setError('An unexpected error occurred');
      }
    } finally {
      setIsSubmitting(false);
    }
  }, [isLoaded, emailAddress, password]);


   const useWarmUpBrowser = () => {
    React.useEffect(() => {
      // Warm up the android browser to improve UX
      // https://docs.expo.dev/guides/authentication/#improving-user-experience
      void WebBrowser.warmUpAsync()
      return () => {
        void WebBrowser.coolDownAsync()
      }
    }, [])
  }

  WebBrowser.maybeCompleteAuthSession()

  useWarmUpBrowser()

  const { startOAuthFlow } = useOAuth({ strategy: 'oauth_google' })

  const onPress = React.useCallback(async () => {
    try {
      const { createdSessionId, signIn, signUp, setActive } = await startOAuthFlow({
        redirectUrl: Linking.createURL('/(tabs)', { scheme: 'happynotes' }),
      })

      // If sign in was successful, set the active session
      if (createdSessionId) {
        setActive!({ session: createdSessionId })
      } else {
        // Use signIn or signUp returned from startOAuthFlow
        // for next steps, such as MFA

//add username for better flow todo
        
     
      }
    } catch (err) {
      // See https://clerk.com/docs/custom-flows/error-handling
      // for more info on error handling
      console.error(JSON.stringify(err, null, 2))
    }
  }, [])


  

  return (
    <SafeAreaView style={styles.safeArea}>
      <Themedstatusbar darkColor='#232323' lightColor='white'/>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoid}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
        <ScrollView
          contentContainerStyle={[styles.scrollContent]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          <ThemedView darkColor='#232323' lightColor='white' style={styles.content}>
            <View style={styles.header}>
              <ThemedText lightColor='black' darkColor='white' style={styles.title}>Login</ThemedText>
              <ThemedText lightColor='black' darkColor='#9CA3AF' style={styles.subtitle}>Enter your details below to sign in</ThemedText>
            </View>

            <View style={styles.form}>
              <View style={styles.inputContainer}>
                <ThemedText lightColor='black' darkColor='#9CA3AF' style={styles.label}>Your Email</ThemedText>
                <TextInput
                  style={[
                    styles.input,
                    useColorScheme() === 'dark' ? styles.inputDark : styles.inputLight,
                    error ? styles.inputError : null
                  ]}
                  placeholder="Cooper_Kristin@gmail.com"
                  placeholderTextColor={useColorScheme() === 'dark' ? '#B0B0B0' : '#707070'}
                  value={emailAddress}
                  onChangeText={(text) => {
                    setEmailAddress(text);
                    setError('');
                  }}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  editable={!isSubmitting}
                />
              </View>

              <View style={styles.inputContainer}>
                <ThemedText lightColor='black' darkColor='#9CA3AF' style={styles.label}>Password</ThemedText>
                <View style={styles.passwordContainer}>
                  <TextInput
                    style={[
                      styles.input,
                      useColorScheme() === 'dark' ? styles.inputDark : styles.inputLight,
                      error ? styles.inputError : null
                    ]}
                    placeholder="••••••••••••"
                    placeholderTextColor={useColorScheme() === 'dark' ? '#B0B0B0' : '#707070'}
                    secureTextEntry={!showPassword}
                    value={password}
                    onChangeText={(text) => {
                      setPassword(text);
                      setError('');
                    }}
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
                <View style={styles.errorContainer}>
                  <Ionicons name="alert-circle" size={20} color="#EF4444" />
                  <Text style={styles.errorText}>{error}</Text>
                </View>
              ) : null}

              <TouchableOpacity 
                style={[
                  styles.button,
                  (!emailAddress || !password || isSubmitting) && styles.buttonDisabled
                ]}
                onPress={onSignInPress}
                disabled={!emailAddress || !password || !isLoaded || isSubmitting}
              >
                {isSubmitting ? (
                  <ActivityIndicator color="white" />
                ) : (
                  <Text style={styles.buttonText}>Sign In</Text>
                )}
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.googleButton}
                onPress={onPress}
                disabled={isSubmitting}
              >
                <Image 
                  source={require('../../assets/google1.png')}
                  style={styles.googleIcon}
                />
                <Text style={styles.googleButtonText}>Sign in with Google</Text>
              </TouchableOpacity>

              <View style={styles.footer}>
                <ThemedText lightColor='black' darkColor='#9CA3AF' style={styles.footerText}>
                  Don't have an account?{' '}
                  <TouchableOpacity style={{display:"flex" , justifyContent:"center" , alignItems:"center"}} onPress={()=>router.push('/signup')}>
                    <Text style={styles.footerLink}>Sign up</Text>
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
    justifyContent: 'flex-start',
  },
  content: {
    flex: 1,
    padding: 24,
    paddingTop: 0,
  },
  header: {
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#9CA3AF',
  },
  inputDark: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    color: '#FFFFFF',
  },
  inputLight: {
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    color: 'black',
  },
  inputError: {
    borderWidth: 1,
    borderColor: '#EF4444',
  },
  form: {
    gap: 20,
  },
  inputContainer: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    color: '#9CA3AF',
    marginBottom: 4,
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
  },
  passwordContainer: {
    position: 'relative',
  },
  passwordInput: {
    paddingRight: 50,
  },
  eyeIcon: {
    position: 'absolute',
    right: 16,
    top: '50%',
    transform: [{ translateY: -10 }],
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    padding: 12,
    borderRadius: 8,
    marginTop: -10,
  },
  errorText: {
    color: '#EF4444',
    marginLeft: 8,
    fontSize: 14,
    flex: 1,
  },
  button: {
    backgroundColor: '#4F46E5',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
    height: 50,
    justifyContent: 'center',
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    marginTop: 24,
    alignItems: 'center',
  },
  footerText: {
    color: '#9CA3AF',
    fontSize: 14,
  },
  footerLink: {
    color: '#4F46E5',
    fontWeight: '600',
    textAlign:"center"
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginTop: 8,
    height: 50,
  },
  googleIcon: {
    width: 20,
    height: 20,
    marginRight: 10,
  },
  googleButtonText: {
    color: '#1F1F1F',
    fontSize: 16,
    fontWeight: '600',
  },
});

