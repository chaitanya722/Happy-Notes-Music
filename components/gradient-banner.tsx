import React from 'react';
import { StyleSheet, View, Pressable, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Path, Defs, LinearGradient, Stop, Circle } from 'react-native-svg';
import Animated, { useAnimatedProps, useSharedValue, withRepeat, withTiming, Easing, withSequence, withDelay } from 'react-native-reanimated';
import { router } from 'expo-router';
import ThemedView from './ThemedView';
import ThemedText from './ThemedText';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface GradientBannerProps {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  style?: ViewStyle;
  startColor?: string;
  endColor?: string;
  rightIcon?: {
    name: keyof typeof Ionicons.glyphMap;
    color?: string;
    size?: number;
  };
}

const BannerBackground = ({ startColor = "#4F46E5", endColor = "#4F46E5" }) => {
  const circle1Radius = useSharedValue(30);
  const circle2X = useSharedValue(850);
  const circle3Y = useSharedValue(50);
  const circle4X = useSharedValue(200);
  const circle5Scale = useSharedValue(1);
  const circle6Opacity = useSharedValue(0.1);
  const circle7Y = useSharedValue(150);

  React.useEffect(() => {
    circle1Radius.value = withRepeat(withTiming(50, { duration: 4000, easing: Easing.inOut(Easing.ease) }), -1, true);
    circle2X.value = withRepeat(withTiming(800, { duration: 6000, easing: Easing.inOut(Easing.ease) }), -1, true);
    circle3Y.value = withRepeat(withTiming(80, { duration: 3000, easing: Easing.inOut(Easing.ease) }), -1, true);
    circle4X.value = withRepeat(withTiming(250, { duration: 8000, easing: Easing.inOut(Easing.ease) }), -1, true);
    circle5Scale.value = withRepeat(
      withSequence(
        withTiming(1.5, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      false
    );
    circle6Opacity.value = withRepeat(
      withTiming(0.3, { duration: 3000, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
    circle7Y.value = withRepeat(
      withDelay(
        1000,
        withTiming(250, { duration: 5000, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );
  }, []);

  const circle1Props = useAnimatedProps(() => ({ r: circle1Radius.value }));
  const circle2Props = useAnimatedProps(() => ({ cx: circle2X.value }));
  const circle3Props = useAnimatedProps(() => ({ cy: circle3Y.value }));
  const circle4Props = useAnimatedProps(() => ({ cx: circle4X.value }));
  const circle5Props = useAnimatedProps(() => ({ 
    transform: [{ scale: circle5Scale.value }] 
  }));
  const circle6Props = useAnimatedProps(() => ({ opacity: circle6Opacity.value }));
  const circle7Props = useAnimatedProps(() => ({ cy: circle7Y.value }));

  return (
    <Svg height="100%" width="100%" style={StyleSheet.absoluteFill}>
      <Defs>
        <LinearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor={startColor} stopOpacity="0.9" />
          <Stop offset="1" stopColor={endColor} stopOpacity="1" />
        </LinearGradient>
      </Defs>
      <Path
        d="M0 0 L1000 0 L1000 1000 L0 1000 Z"
        fill="url(#grad)"
      />
      <AnimatedCircle cx="100" cy="50" fill="white" opacity="0.1" animatedProps={circle1Props} />
      <AnimatedCircle cy="200" r="40" fill="white" opacity="0.1" animatedProps={circle2Props} />
      <AnimatedCircle cx="700" r="25" fill="white" opacity="0.1" animatedProps={circle3Props} />
      <AnimatedCircle cy="300" r="60" fill="white" opacity="0.05" animatedProps={circle4Props} />
      <AnimatedCircle cx="500" cy="100" r="35" fill="white" opacity="0.08" animatedProps={circle5Props} />
      <AnimatedCircle cx="150" cy="400" r="45" fill="white" animatedProps={circle6Props} />
      <AnimatedCircle cx="800" r="30" fill="white" opacity="0.07" animatedProps={circle7Props} />
    </Svg>
  );
};

export default function GradientBanner({ 
  title, 
  subtitle, 
  onBack, 
  style,
  startColor,
  endColor,
  rightIcon
}: GradientBannerProps) {
  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      router.back();
    }
  };

  return (
    <ThemedView style={[styles.banner, style]}>
      <BannerBackground startColor={startColor} endColor={endColor} />
      <Pressable 
        style={styles.backButton}
        onPress={handleBack}
      >
        <Ionicons name="arrow-back" size={24} color="#fff" />
      </Pressable>
      <View style={styles.bannerContent}>
        <ThemedText darkColor='white' lightColor='white' style={styles.bannerTitle}>{title}</ThemedText>
        {subtitle && (
          <ThemedText style={styles.bannerSubtitle}>
            {subtitle}
          </ThemedText>
        )}
      </View>
      {rightIcon && (
        <View style={styles.bannerDecoration}>
          <Ionicons 
            name={rightIcon.name} 
            size={rightIcon.size || 40} 
            color={rightIcon.color || "#fff"} 
            style={{ opacity: 0.9 }} 
          />
        </View>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  banner: {
    height: 180,
    position: 'relative',
    overflow: 'hidden',
  },
  backButton: {
    position: 'absolute',
    top: 16,
    left: 16,
    zIndex: 10,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bannerContent: {
    position: 'absolute',
    bottom: 24,
    left: 24,
    right: 24,
    zIndex: 10,
  },
  bannerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  bannerSubtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
  },
  bannerDecoration: {
    position: 'absolute',
    right: 24,
    bottom: 24,
    zIndex: 10,
  },
});

