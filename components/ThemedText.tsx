import React, { ReactNode } from "react";
import { Text, TextStyle, useColorScheme, StyleProp } from "react-native";
import { ThemedTextProps } from "../types/types";



const ThemedText: React.FC<ThemedTextProps> = ({ lightColor, darkColor, style, children }) => {
  const colorScheme = useColorScheme();
  const color = colorScheme === "light" ? lightColor : darkColor;

  return <Text style={[style,  { color , fontFamily:'Poppins' }]}>{children}</Text>;
};

export default ThemedText;
