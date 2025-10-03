'use client';

import React, { useRef, useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  Image, 
  TouchableOpacity, 
  Animated, 
  Pressable 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useUser } from '@clerk/clerk-expo';
import ThemedView from './ThemedView';
import ThemedText from './ThemedText';
import Themedstatusbar from './Themedstatusbar';
import { router } from 'expo-router';

function Header() {
  const { user } = useUser();
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchBarHeight = useRef(new Animated.Value(0)).current;
  const [loading, setLoading] = useState(true); // Simulate loading state

  // Simulate fetching user data
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false); // Simulate data load after 2 seconds
    }, 0);
    return () => clearTimeout(timer);
  });

  const toggleSearch = () => {
    const targetHeight = isSearchVisible ? 0 : 44;
    Animated.timing(searchBarHeight, {
      toValue: targetHeight,
      duration: 250,
      useNativeDriver: false,
    }).start(() => {
      setIsSearchVisible(!isSearchVisible);
      if (!isSearchVisible) setSearchQuery('');
    });
  };

  return (
    <ThemedView style={styles.container}>
      <Themedstatusbar darkColor="#1A1A1A" lightColor="#F8F9FA" />
      <View style={styles.headerContent}>
        {/* Left Section - Profile Image & Badge */}
        <View style={styles.leftSection}>
          <View style={styles.profileContainer}>
            {loading ? (
              <Animated.View style={[styles.skeleton, styles.skeletonProfile]} />
            ) : (
              <Pressable onPress={() => router.push('(screens)/Profile')}>
                <Image
                  source={{ uri: user?.imageUrl || '/placeholder.svg?height=48&width=48' }}
                  style={styles.profileImage}
                />
              </Pressable>
            )}
            {!loading && (
              <View style={styles.badge}>
                <Ionicons name="flash" size={12} color="white" />
              </View>
            )}
          </View>
        </View>

        {/* Middle Section - Name & Progress */}
        <View style={styles.middleSection}>
          <View style={styles.nameContainer}>
            {loading ? (
              <Animated.View style={[styles.skeleton, styles.skeletonName]} />
            ) : (
              <ThemedText darkColor="white" style={styles.nameText}>
                {user?.firstName + ' • ' || 'Rara'}
              </ThemedText>
            )}
            {!loading && <Text style={styles.levelText}>Beginner</Text>}
          </View>
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View style={styles.progressFill} />
            </View>
          </View>
        </View>

        {/* Right Section - Action Buttons */}
        <View style={styles.rightSection}>
          <TouchableOpacity style={styles.iconButton} onPress={toggleSearch}>
            <Ionicons name="search-outline" size={24} color="#6B4EFF" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Search Bar */}
      <Animated.View style={[styles.searchContainer, { height: searchBarHeight }]}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search instructor or topic"
          placeholderTextColor="#999"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <TouchableOpacity style={styles.searchButton} onPress={toggleSearch}>
          <Ionicons name="close" size={20} color="white" />
        </TouchableOpacity>
      </Animated.View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F3F0FF',
    paddingTop: 8,
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingVertical: 8,
  },
  leftSection: {
    marginRight: 4,
  },
  profileContainer: {
    position: 'relative',
  },
  profileImage: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E0E0E0',
  },
  badge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: '#6B4EFF',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#F3F0FF',
  },
  middleSection: {
    flex: 1,
  },
  nameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  nameText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  levelText: {
    fontSize: 14,
    color: '#666',
  },
  progressContainer: {
    width: '100%',
    marginTop:5
  },
  progressBar: {
    height: 4,
    backgroundColor: '#E0E0E0',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    width: '30%',
    height: '100%',
    backgroundColor: '#FFB84D',
    borderRadius: 2,
  },
  rightSection: {
    flexDirection: 'row',
    gap: 8,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 40,
    marginTop: 8,
    overflow: 'hidden',
  },
  searchInput: {
    flex: 1,
    height: '100%',
    color: '#1A1A1A',
    paddingHorizontal: 16,
    fontSize: 16,
  },
  searchButton: {
    backgroundColor: '#6B4EFF',
    height: '100%',
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  skeleton: {
    backgroundColor: '#E0E0E0',
    borderRadius: 8,
  },
  skeletonProfile: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  skeletonName: {
    width: 100,
    height: 16,
  },
});

export default Header;
