import React, { useEffect, useState } from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity, Image, Dimensions, Animated } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import ThemedView from './ThemedView';
import ThemedText from './ThemedText';

const { width } = Dimensions.get('window');

interface Collection {
  guid: string;
  name: string;
  videoCount: number;
  totalSize: number;
  previewVideoIds: string;
}

const RecommendedCourses = () => {
  const [courses, setCourses] = useState<Collection[]>([]);
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const shimmerAnimation = new Animated.Value(0);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await fetch(
          'https://video.bunnycdn.com/library/233760/collections?page=1&itemsPerPage=100&orderBy=date&includeThumbnails=true',
          {
            method: 'GET',
            headers: {
              AccessKey: '489eda50-9b9e-4dbc-bc378cdcbbd0-9325-4992',
              Accept: 'application/json',
            },
          }
        );
        const data = await response.json();
        setCourses(data.items || []);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching courses:', error);
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  useEffect(() => {
    if (loading) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(shimmerAnimation, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(shimmerAnimation, {
            toValue: 0,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
  }, [loading]);

  const getPreviewImage = (previewVideoIds: string) => {
    return require('../assets/c1.png');
  };

  const renderSkeletonItem = () => (
    <ThemedView 
      style={styles.courseCard}
      lightColor="#F0F0F0"
      darkColor="#2A2A2A"
    >
      <Animated.View style={[
        styles.skeletonImage,
        {
          opacity: shimmerAnimation.interpolate({
            inputRange: [0, 1],
            outputRange: [0.3, 0.8],
          }),
        },
      ]} />
      <View style={styles.courseInfo}>
        <Animated.View style={[
          styles.skeletonText,
          {
            opacity: shimmerAnimation.interpolate({
              inputRange: [0, 1],
              outputRange: [0.3, 0.8],
            }),
          },
        ]} />
        <Animated.View style={[
          styles.skeletonTitle,
          {
            opacity: shimmerAnimation.interpolate({
              inputRange: [0, 1],
              outputRange: [0.3, 0.8],
            }),
          },
        ]} />
      </View>
    </ThemedView>
  );

  if (loading) {
    return (
      <View style={styles.sectionContainer}>
        <View style={styles.sectionHeader}>
          <Animated.View style={[
            styles.skeletonSectionTitle,
            {
              opacity: shimmerAnimation.interpolate({
                inputRange: [0, 1],
                outputRange: [0.3, 0.8],
              }),
            },
          ]} />
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} scrollEnabled={false} style={styles.coursesScroll}>
          {[...Array(4)].map((_, index) => (
            <View key={index} style={{ marginRight: 16 }}>
              {renderSkeletonItem()}
            </View>
          ))}
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.sectionContainer}>
      <View style={styles.sectionHeader}>
        <ThemedText 
          style={styles.sectionTitle}
          lightColor="#333"
          darkColor="#FFF"
        >
          Recommended Courses 
        </ThemedText>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.coursesScroll}>
        {courses.map((course) => (
          <ThemedView 
            key={course.guid}
            style={styles.courseCard}
            lightColor="#FFF"
            darkColor="#2A2A2A"
          >
            <Image
              source={getPreviewImage(course.previewVideoIds)}
              style={styles.courseImage}
            />
            <TouchableOpacity
              style={styles.playButton}
              onPress={() => router.push({ pathname: `collection/[id]`, params: { id: course.guid, name: course.name } })}
            >
              <Ionicons name="play" size={20} color="#FFF" />
            </TouchableOpacity>
            <View style={styles.courseInfo}>
              <ThemedText 
                style={styles.courseDuration}
                lightColor="#666"
                darkColor="#999"
              >
                {course.videoCount} Videos
              </ThemedText>
              <ThemedText 
                style={styles.courseTitle}
                lightColor="#333"
                darkColor="#FFF"
                numberOfLines={2}
              >
                {course.name}
              </ThemedText>
            </View>
          </ThemedView>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  sectionContainer: {
    padding: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  coursesScroll: {
    marginLeft: -16,
    paddingLeft: 16,
  },
  courseCard: {
    width: width / 2 - 24,
    marginRight: 16,
    borderRadius: 20,
    overflow: 'hidden',
  },
  courseImage: {
    width: '100%',
    height: 160,
    resizeMode: 'cover',
  },
  courseInfo: {
    padding: 16,
  },
  courseDuration: {
    fontSize: 12,
    marginBottom: 4,
  },
  courseTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  playButton: {
    position: 'absolute',
    right: 10,
    top: 10,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#6C5CE7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  skeletonImage: {
    width: '100%',
    height: 160,
    backgroundColor: '#E0E0E0',
  },
  skeletonText: {
    width: '50%',
    height: 12,
    backgroundColor: '#E0E0E0',
    marginBottom: 8,
    borderRadius: 4,
  },
  skeletonTitle: {
    width: '80%',
    height: 16,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
  },
  skeletonSectionTitle: {
    width: 200,
    height: 24,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
  },
});

export default RecommendedCourses;

