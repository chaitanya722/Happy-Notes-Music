import React from 'react';
import { View, Text, StyleSheet, useColorScheme, TextInput, TouchableOpacity, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, Tabs } from 'expo-router';
import ThemedText from '../../components/ThemedText';
import ThemedLinearGradient from '../../components/ThemedLinearGradient';
import ThemedView from '../../components/ThemedView';
import { useClerk, useUser  } from '@clerk/clerk-expo';
import Header from '../../components/header';


export default function TabLayout() {
  const colorScheme = useColorScheme();
  const backgroundColor = colorScheme === 'light' ? 'white' : '#232323';

  return (
    <Tabs
      screenOptions={{
     
        tabBarActiveTintColor: useColorScheme() === 'light' ? '#896CFE' : "#896CFE",
        tabBarInactiveTintColor: '#999',
        tabBarStyle: {
          backgroundColor : useColorScheme() === 'light' ? 'white' : "#232323",
          
       
          
        },
        header: () => <Header />, // Add the constant header here
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="learn"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="grid" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="grow"
        options={{
          title: 'grow',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="star" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="community"
        options={{
          title: 'Community',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="people" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({

  headerText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerGradient: {
    paddingTop: 45,
    paddingHorizontal: 16,
    borderBottomRightRadius:50,
    borderBottomLeftRadius:50,
    paddingBottom: 20,
    zIndex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    borderBottomLeftRadius:20
  },
  headerContent: {
    flex: 1,
   width:"100%"
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    width:"100%",
    borderRadius: 25,
    paddingHorizontal: 16,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 14,
    color: '#333',
    width:"100%"
  },
  searchIcon: {
    marginLeft: 8,
  },
});
