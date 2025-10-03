import React, { ReactNode } from "react";
import { LinearGradient } from "expo-linear-gradient";
import { useColorScheme, StyleProp, ViewStyle } from "react-native";

interface ThemedLinearGradientProps {
  lightColors: readonly [string, string, ...string[]]; // Tuple with at least two strings
  darkColors: readonly [string, string, ...string[]]; // Tuple with at least two strings
  style?: StyleProp<ViewStyle>; // Optional style for the gradient container
  children?: ReactNode; // Optional children to render inside the gradient
}

const ThemedLinearGradient: React.FC<ThemedLinearGradientProps> = ({
  lightColors,
  darkColors,
  style,
  children,
}) => {
  const colorScheme = useColorScheme();
  const colors = colorScheme === "light" ? lightColors : darkColors;

  return (
    <LinearGradient
      colors={colors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={style}
    >
      {children}
    </LinearGradient>
  );
};

export default ThemedLinearGradient;
