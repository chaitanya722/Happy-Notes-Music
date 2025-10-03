import { StyleSheet, useColorScheme, View } from 'react-native';
import React from 'react';
import { Stack } from 'expo-router';
import { ClerkProvider, ClerkLoaded } from '@clerk/clerk-expo'
import { tokenCache } from '../cache';
const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!

if (!publishableKey) {
  throw new Error(
    'Missing Publishable Key. Please set EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY in your .env',
  )
}



export default function RootLayout() {
  const colorScheme = useColorScheme();
    const colors = colorScheme === "light" ? 'white' : '#232323';
  return (
    <View style={styles.container}>
              <ClerkProvider tokenCache={tokenCache} publishableKey={publishableKey}>

      <Stack screenOptions={{
        headerShown:false,
        headerStyle: {
          backgroundColor: colors,  // Header background color
        },
        headerTintColor: colorScheme === 'light' ?  'black'  : '#E2F163',     // Header text color
       
      }}>
          <ClerkLoaded>
        <Stack.Screen name='index' options={{ headerShown: false }} />
        <Stack.Screen name='(auth)' options={{ headerShown: true  , headerTitle:'Create Account' , headerTitleAlign:"center" , headerShadowVisible:false   }} />

        <Stack.Screen name='(tabs)' options={{ headerShown: false , headerTitle:'Home'   , headerTitleAlign:"center" , headerShadowVisible:false  }} />
        <Stack.Screen name='(screens)' options={{ headerShown: false , headerTitle:'videos'   , headerTitleAlign:"center" , headerShadowVisible:false  }} />
        </ClerkLoaded>
 

         
      </Stack>
      </ClerkProvider>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#232323', // Set the global background to black
  },
  text: {
    color: 'white', // Set global text color to white
  }
});
