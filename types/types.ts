import { ReactNode } from "react";
import { StyleProp, TextStyle } from "react-native";

 export interface ThemedTextProps {
  lightColor?: string; // Must be a valid color string
  darkColor?: string; // Must be a valid color string
  style?: StyleProp<TextStyle>; // Optional custom styles for the text
  children: ReactNode; // Children can be a string or other valid ReactNode
}