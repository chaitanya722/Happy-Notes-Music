import React, { useEffect, useRef } from 'react';
import {
  Pressable,
  StyleSheet,
  ViewStyle,
  StyleProp,
  Animated,
  View,
  Easing,
} from 'react-native';
import { useColorScheme } from 'react-native';
import LottieView from 'lottie-react-native';
import ThemedText from './ThemedText';

interface CelebrationRadioProps {
  checked: boolean;
  onToggle: () => void;
  label?: string;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  size?: number;
  activeColor?: string;
  inactiveColor?: string;
  celebrateOnCheck?: boolean;
}

export default function CelebrationRadio({
  checked,
  onToggle,
  label,
  disabled = false,
  style,
  size = 24,
  activeColor = '#6C5CE7',
  inactiveColor = '#D1D5DB',
  celebrateOnCheck = true,
}: CelebrationRadioProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const checkAnim = useRef(new Animated.Value(0)).current;
  const lottieRef = useRef<LottieView>(null);

  useEffect(() => {
    Animated.sequence([
      Animated.spring(checkAnim, {
        toValue: checked ? 1 : 0,
        useNativeDriver: true,
        tension: 100,
        friction: 8,
      }),
      Animated.timing(scaleAnim, {
        toValue: checked ? 1.2 : 1,
        duration: 100,
        useNativeDriver: true,
        easing: Easing.bounce,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        tension: 100,
        friction: 8,
      }),
    ]).start(() => {
      if (checked && celebrateOnCheck) {
        lottieRef.current?.play();
      }
    });
  }, [checked, celebrateOnCheck, checkAnim, scaleAnim]);

  const innerSize = size * 0.5;
  const borderWidth = size * 0.08;

  return (
    <Pressable
      onPress={onToggle}
      disabled={disabled}
      style={[styles.container, style]}
      accessibilityRole="radio"
      accessibilityState={{ checked, disabled }}
    >
      <View style={styles.radioWrapper}>
        <Animated.View
          style={[
            styles.radio,
            {
              width: size,
              height: size,
              borderRadius: size / 2,
              borderWidth,
              borderColor: checked ? activeColor : inactiveColor,
              transform: [{ scale: scaleAnim }],
              opacity: disabled ? 0.5 : 1,
            },
          ]}
        >
          <Animated.View
            style={[
              styles.dot,
              {
                width: innerSize,
                height: innerSize,
                borderRadius: innerSize / 2,
                backgroundColor: activeColor,
                transform: [
                  {
                    scale: checkAnim,
                  },
                ],
              },
            ]}
          />
        </Animated.View>
        <LottieView
          ref={lottieRef}
          source={require('../assets/celebration.json')}
          style={styles.celebration}
          loop={false}
          autoPlay={false}
        />
      </View>
      {label && (
        <ThemedText
          style={[
            styles.label,
            { color: isDark ? '#E5E7EB' : '#374151' },
            disabled && styles.disabledText,
          ]}
        >
          {label}
        </ThemedText>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  radioWrapper: {
    position: 'relative',
  },
  radio: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  dot: {
    position: 'absolute',
  },
  celebration: {
    position: 'absolute',
    width: 100,
    height: 100,
    top: -38,
    left: -38,
    pointerEvents: 'none',
  },
  label: {
    marginLeft: 12,
    fontSize: 16,
  },
  disabledText: {
    opacity: 0.5,
  },
});

