import { Redirect, Stack } from 'expo-router'
import { useAuth } from '@clerk/clerk-expo'
import { useColorScheme } from 'react-native';

export default function AuthRoutesLayout() {
  const { isSignedIn } = useAuth()
   const colorScheme = useColorScheme();
      const colors = colorScheme === "light" ? 'white' : '#232323';

  if (isSignedIn) {
    return <Redirect href={'/(tabs)'} />
  }

  return <Stack screenOptions={{
    headerShown:true,
    headerStyle: {
        backgroundColor: colors,  // Header background color
      },
      headerTitleAlign:"center",
      headerTintColor: colorScheme === 'light' ?  'black'  : '#E2F163',    // Header text color
  }} />
}