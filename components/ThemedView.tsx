import { useColorScheme, View } from "react-native";
import { ThemedTextProps } from "../types/types";

const ThemedView : React.FC<ThemedTextProps> = ({ lightColor="#F8F9FA" , darkColor="#1A1A1A", style, children }) => {
    const colorScheme = useColorScheme();
    const backgroundColor = colorScheme === 'light' ? lightColor : darkColor;
  
    return <View style={[style, { backgroundColor }]}>{children}</View>;
  };
  
  export default ThemedView