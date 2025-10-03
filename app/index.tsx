import React, { useEffect, useRef } from 'react';
import {
  StyleSheet,
  View,
  Image,
  StatusBar,
  TouchableOpacity,
  Dimensions,
  useColorScheme,
  Animated,
  Easing,
} from 'react-native';
import { Redirect, router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import ThemedText from '../components/ThemedText';
import ThemedLinearGradient from '../components/ThemedLinearGradient';
import ThemedView from '../components/ThemedView';
import { useAuth, useUser } from '@clerk/clerk-expo';

const logo = require('../assets/logo1.png');
const { width, height } = Dimensions.get('window');

export default function OpeningScreen() {
  const colorScheme = useColorScheme();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  const buttonScaleAnim = useRef(new Animated.Value(1)).current;


  

  useEffect(() => {

    // Fade in and scale up animation for content
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
        easing: Easing.out(Easing.cubic),
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
        easing: Easing.out(Easing.cubic),
      }),
    ]).start();
  }, []);

  const handlePressIn = () => {
    Animated.spring(buttonScaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
      speed: 50,
      bounciness: 5,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(buttonScaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      speed: 50,
      bounciness: 5,
    }).start();
  };

  const handlePress = () => {
    Animated.sequence([
      Animated.spring(buttonScaleAnim, {
        toValue: 0.95,
        useNativeDriver: true,
        speed: 50,
        bounciness: 5,
      }),
      Animated.spring(buttonScaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        speed: 50,
        bounciness: 5,
      }),
    ]).start(() => {
      router.push('/signup');
    });
  };

  const {isSignedIn} = useAuth()

  if (isSignedIn) {
    return <Redirect href={'/(tabs)'} />
  }


  return (
   
    <ThemedView lightColor="#FFFFFF" darkColor="#232323" style={styles.container}>
       <StatusBar 
                   barStyle={colorScheme === 'light' ? 'dark-content' : 'light-content'} 
                   backgroundColor={colorScheme === 'light' ? "white" : "#232323"} 
                 />
      <ThemedLinearGradient
        lightColors={['#FFFFFF', '#FFF8E7', '#FFEBCD']}
        darkColors={['#232323', '#1A1A1A', '#000000']}
        style={styles.background}
      />
      <Animated.View 
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          }
        ]}
      >
        <View style={styles.logoContainer}>
          <Image source={logo} style={styles.logo} resizeMode="contain" />
          <View style={styles.glowEffect} />
        </View>
        
        <ThemedText
          lightColor="#000000"
          darkColor="#FFFFFF"
          style={styles.title}
        >
          Happy Notes
        </ThemedText>
        
        <ThemedText
          lightColor="#444444"
          darkColor="#DDDDDD"
          style={styles.subtitle}
        >
          Play, Learn, and Master Guitar
        </ThemedText>
        
        <ThemedText
          lightColor="#666666"
          darkColor="#CCCCCC"
          style={styles.description}
        >
          Explore tutorials, practice chords, and track your progress with AI insights 
          tailored for every guitarist.
        </ThemedText>

        <TouchableOpacity
          activeOpacity={1}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          onPress={handlePress}
          style={styles.buttonContainer}
        >
          <Animated.View style={[styles.buttonWrapper, { transform: [{ scale: buttonScaleAnim }] }]}>
            <ThemedLinearGradient
              lightColors={['#FFD700', '#FFA500']}
              darkColors={['#FFD700', '#FFA500']}
              style={styles.buttonGradient}
            >
              <ThemedText
                lightColor="#000000"
                darkColor="#000000"
                style={styles.buttonText}
              >
                Get Started
              </ThemedText>
            </ThemedLinearGradient>
          </Animated.View>
        </TouchableOpacity>
      </Animated.View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: height,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  logoContainer: {
    position: 'relative',
    marginBottom: height * 0.04,
  },
  logo: {
    width: width * 0.5,
    height: width * 0.5,
  },
  glowEffect: {
    position: 'absolute',
    width: width * 0.6,
    height: width * 0.6,
    borderRadius: width * 0.3,
    backgroundColor: 'rgba(255, 215, 0, 0.15)',
    top: -width * 0.05,
    left: -width * 0.05,
    zIndex: -1,
  },
  title: {
    fontSize: 42,
    fontWeight: '800',
    marginBottom: 12,
    letterSpacing: 1,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.1)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 24,
    letterSpacing: 0.5,
    textAlign: 'center',
    opacity: 0.9,
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 24,
    maxWidth: width * 0.85,
    opacity: 0.8,
  },
  buttonContainer: {
    width: width * 0.7,
    height: 56,
    borderRadius: 28,
  },
  buttonWrapper: {
    width: '100%',
    height: '100%',
    borderRadius: 28,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  buttonGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 28,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 1,
  },
});

