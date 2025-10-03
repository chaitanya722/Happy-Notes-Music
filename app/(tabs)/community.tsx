import React, { useState } from 'react';
import {
  StyleSheet,
  ScrollView,
  View,
  TouchableOpacity,
  Image,
  Dimensions,
  Text,
  useColorScheme,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ThemedView from '../../components/ThemedView';
import ThemedText from '../../components/ThemedText';
import FeaturedLesson from '../../components/featuredLesson';

const LEVELS = ['All', 'events', 'playlist' , 'discussion'];

const FEATURED_LESSON = {
  title: 'THE ART OF LEAD GUITAR',
  subtitle: 'The Art Of Lead Guitar',
  duration: '5 Minutes',
  views: '1450 Views',
  exercises: '5 Exercises',

};

const BEGINNER_LESSONS = [
  {
    id: '1',
    title: 'triads Offline Workshops at New Delhi',
    duration: '5 Min',
    views: '1,520 Views',
    tags: ['Basics', 'Tips'],
    backgroundColor: '#FFFFFF',
    darkbgcolor : "#232323",
    image: require('../../assets/com.png'),
  },
  {
    id: '2',
    title: 'triads Offline Workshops ',
    duration: '5 days',
    views: '850 Views',
    backgroundColor: '#FFFFFF',
    darkbgcolor : "#232323",
    image: require('../../assets/c1.png'),
  },
  {
    id: '3',
    title: 'Different Types Of C Major',
    duration: '12 Min',
    views: '620 Views',
    backgroundColor: '#FFFFFF',
    darkbgcolor : "#232323",
    image: require('../../assets/c3.png'),
  },
];

export default function LearnSection() {
  const [selectedLevel, setSelectedLevel] = useState('All');

  return (
    <ThemedView style={styles.container} lightColor="#F8F9FA" darkColor="#1A1A1A">
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Level Filter */}
        <View style={styles.filterContainer}>
          {LEVELS.map((level) => (
            <TouchableOpacity
              key={level}
              onPress={() => setSelectedLevel(level)}
              style={[
                styles.filterChip,
                selectedLevel === level && styles.filterChipActive,
              ]}
            >
              <ThemedText
                style={styles.filterText}
                lightColor={selectedLevel === level ? '#FFF' : '#666'}
                darkColor={selectedLevel === level ? '#FFF' : '#999'}
              >
                {level}
              </ThemedText>
            </TouchableOpacity>
          ))}
        </View>

        {/* Featured Lesson */}
        <FeaturedLesson
  title="The Art of Lead Guitar"
  subtitle="Learn lead guitar techniques"
  duration="3 days"
  views="1.2k views"
  exercises="67 people joined"
  imageSource={require('../../assets/net.png')} // Add image source
  featured="featured Event"
  onPress={() => console.log('Lesson Pressed')}
/>


        {/* Let's Go Beginner Section */}
        <View style={styles.beginnerSection}>
          <ThemedText 
            style={styles.sectionTitle}
            lightColor="#6C5CE7"
            darkColor="#A78BFA"
          >
            Upcoming Events
          </ThemedText>
          <ThemedText 
            style={styles.sectionSubtitle}
            lightColor="#666"
            darkColor="#999"
          >
            Explore Different Practice Lessons
          </ThemedText>

          {/* Lesson Cards */}
          {BEGINNER_LESSONS.map((lesson) => (
            <TouchableOpacity
              key={lesson.id}
              style={[styles.lessonCard, { backgroundColor: useColorScheme() ==='light' ? lesson.backgroundColor : lesson.darkbgcolor }]}
            >
              <View style={styles.lessonContent}>
                <View style={styles.lessonMeta}>
                  <Ionicons name="time-outline" size={12} color="#666" />
                  <ThemedText darkColor='white' lightColor='black'  style={styles.lessonMetaText}>
                    {lesson.duration}
                  </ThemedText>
                  <View style={{ width: 8 }} />
                  <Ionicons name="eye-outline" size={12} color="#666" />
                  <ThemedText darkColor='white'  lightColor='black'  style={styles.lessonMetaText}>
                    {lesson.views}
                  </ThemedText>
                </View>
                <ThemedText  style={styles.lessonTitle} lightColor="#000" darkColor="white">
                  {lesson.title}
                </ThemedText>
                {lesson.tags && (
                  <View style={styles.tagContainer}>
                    {lesson.tags.map((tag) => (
                      <View key={tag} style={styles.tag}>
                        <ThemedText darkColor='gray'  lightColor='black'  style={styles.tagText}>{tag}</ThemedText>
                      </View>
                    ))}
                  </View>
                )}
              </View>
              <Image
                source={lesson.image || require('../../assets/c1.png')}
                style={styles.lessonImage}
              />
            </TouchableOpacity>
          ))}

          {/* Ultimate Guide Section */}
          <View style={styles.guideSection}>
            <ThemedText 
              style={styles.sectionTitle}
              lightColor="#6C5CE7"
              darkColor="#A78BFA"
            >
             Recommended Events
            </ThemedText>
            <ThemedText 
              style={styles.sectionSubtitle}
              lightColor="#666"
              darkColor="#999"
            >
              Everything You Need In One Place
            </ThemedText>

            {BEGINNER_LESSONS.map((lesson) => (
            <TouchableOpacity
              key={lesson.id}
              style={[styles.lessonCard, { backgroundColor: useColorScheme() ==='light' ? lesson.backgroundColor : lesson.darkbgcolor }]}
            >
              <View style={styles.lessonContent}>
                <View style={styles.lessonMeta}>
                  <Ionicons name="time-outline" size={12} color="#666" />
                  <ThemedText darkColor='white' lightColor='black'  style={styles.lessonMetaText}>
                    {lesson.duration}
                  </ThemedText>
                  <View style={{ width: 8 }} />
                  <Ionicons name="eye-outline" size={12} color="#666" />
                  <ThemedText darkColor='white'  lightColor='black'  style={styles.lessonMetaText}>
                    {lesson.views}
                  </ThemedText>
                </View>
                <ThemedText  style={styles.lessonTitle} lightColor="#000" darkColor="white">
                  {lesson.title}
                </ThemedText>
                {lesson.tags && (
                  <View style={styles.tagContainer}>
                    {lesson.tags.map((tag) => (
                      <View key={tag} style={styles.tag}>
                        <ThemedText darkColor='gray'  lightColor='black'  style={styles.tagText}>{tag}</ThemedText>
                      </View>
                    ))}
                  </View>
                )}
              </View>
              <Image
                source={lesson.image || require('../../assets/c1.png')}
                style={styles.lessonImage}
              />
            </TouchableOpacity>
          ))}

          </View>
          
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  filterContainer: {
    flexDirection: 'row',
    gap: 2,
    marginBottom: 16,
  },
  filterChip: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 25,
    backgroundColor: 'rgba(108, 92, 231, 0.1)',
    marginRight: 8,
  },
  filterChipActive: {
    backgroundColor: '#6C5CE7',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '500',
  },
  featuredCard: {
    height: 180,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 24,
    backgroundColor: '#4834d4',
  },
  featuredImage: {
    width: '100%',
    height: '100%',
    opacity: 0.8,
  },
  featuredOverlay: {
    ...StyleSheet.absoluteFillObject,
    padding: 16,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  featuredMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  metaText: {
    fontSize: 12,
    marginLeft: 4,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featuredTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFF',
    lineHeight: 34,
  },
  featuredBadge: {
    position: 'absolute',
    top: 16,
    left: 16,
    backgroundColor: '#FFD700',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 12,
    color: '#000',
    fontWeight: '500',
  },
  favoriteButton: {
    position: 'absolute',
    top: 16,
    right: 16,
  },
  beginnerSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#6C5CE7',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    marginBottom: 16,
  },
  lessonCard: {
    flexDirection: 'row',
    borderRadius: 16,
    marginBottom: 12,
    padding: 12,
    height: 80,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
   
   
   
  },
  lessonContent: {
    flex: 1,
    marginRight: 12,
  },
  lessonMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  durationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  viewsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  lessonMetaText: {
    fontSize: 11,
    color: '#666',
    marginLeft: 4,
  },
  lessonTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  tagContainer: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
  tag: {
    backgroundColor: 'rgba(0,0,0,0.1)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  tagText: {
    fontSize: 10,
    color: '#000',
  },
  lessonImage: {
    width: 75,
    height: 75,
    borderRadius: 12,
  },
  guideSection: {
    marginTop: 32,
    marginBottom: 16,
  },
  ultimateGuideSection: {
    marginTop: 24,
  },
  ultimateGuideTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  ultimateGuideSubtitle: {
    fontSize: 14,
  },
});

