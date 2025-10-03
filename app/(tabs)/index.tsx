import React from 'react';
import {
  StyleSheet,
  ScrollView,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ThemedView from '../../components/ThemedView';
import ThemedText from '../../components/ThemedText';
import ThemedLinearGradient from '../../components/ThemedLinearGradient';
import { SignedIn, SignedOut, useUser ,  } from '@clerk/clerk-expo'
import { router } from 'expo-router';
import RecommendedCourses from '../../components/recommendedCourse';
const { width } = Dimensions.get('window');
export default function Home() {
const {user} = useUser()
    
type IoniconName = keyof typeof Ionicons.glyphMap;

interface CategoryItem {
  id: number;
  icon: IoniconName;
  label: string;
}

const { width, height } = Dimensions.get('window');

const categories: CategoryItem[] = [
    { id: 1, icon: 'barbell', label: 'Practice' },
    { id: 2, icon: 'book', label: 'Tests' },
    { id: 3, icon: 'musical-notes', label: 'Songs' },
    { id: 4, icon: 'people', label: 'Groups' },
  ];

    const handlePressCourse = (course:any) => {
        console.log('Course pressed:', course);
      };
    
      const handlePressSeeAll = () => {
        console.log('See all pressed');
      };
    
  return (
    <SafeAreaView style={styles.safeArea}>
      <ThemedView style={styles.container} lightColor="#F8F9FA" darkColor="#1A1A1A">
     

        <ScrollView style={styles.scrollView}>
          {/* Featured Event Banner */}
          <View style={styles.bannerContainer}>
            <Image
              source={require('../../assets/event-image.png')}
              style={styles.bannerImage}
            />
            <View style={styles.bannerContent}>
              <ThemedText style={styles.bannerTitle} lightColor="#E2F163" darkColor="#E2F163">
                Songwriter Starter{'\n'}Retreat
              </ThemedText>
              <View style={styles.bannerTags}>
                <View style={styles.tag}>
                  <ThemedText style={styles.tagText} lightColor="#E2F163" darkColor="#E2F163">
                    Live Event
                  </ThemedText>
                </View>
                <View style={styles.tag}>
                  <ThemedText style={styles.tagText} lightColor="#E2F163" darkColor="#E2F163">
                    Lead Guitar
                  </ThemedText>
                </View>
                <View style={styles.tag}>
                  <ThemedText style={styles.tagText} lightColor="#E2F163" darkColor="#E2F163">
                    Online Event
                  </ThemedText>
                </View>
              </View>
            </View>
          </View>

          {/* Category Icons */}
          <View style={styles.categoryContainer}>
            {categories.map((item, index) => (
              <TouchableOpacity key={index} style={styles.categoryItem}>
                <ThemedView 
                  style={styles.categoryIcon}
                  lightColor="#F0EEFF"
                  darkColor="#2A2A2A"
                >
                  <Ionicons name={item.icon} size={24} color="#6C5CE7" />
                </ThemedView>
                <ThemedText 
                  style={styles.categoryText}
                  lightColor="#666"
                  darkColor="#999"
                >
                  {item.label}
                </ThemedText>
              </TouchableOpacity>
            ))}
          </View>

          <RecommendedCourses/>

          {/* Challenges */}
          <View style={styles.sectionContainer}>
            <View style={styles.sectionHeader}>
              <ThemedText 
                style={styles.sectionTitle}
                lightColor="#333"
                darkColor="#FFF"
              >
                Challenges
              </ThemedText>
              <TouchableOpacity>
                <ThemedText 
                  style={styles.seeAll}
                  lightColor="#6C5CE7"
                  darkColor="#8B7FF7"
                >
                  See All
                </ThemedText>
              </TouchableOpacity>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {[1, 2, 3].map((item) => (
                <ThemedView 
                  key={item}
                  style={styles.challengeCard}
                  lightColor="#FFF"
                  darkColor="#2A2A2A"
                >
                  <ThemedText 
                    style={styles.challengeTitle}
                    lightColor="#333"
                    darkColor="#FFF"
                  >
                    Challenge {item}
                  </ThemedText>
                </ThemedView>
              ))}
            </ScrollView>
          </View>

          {/* Leaderboard */}
          <View style={styles.LeaderContainer}>
            <View style={styles.sectionHeader}>
            <Image
        source={require('../../assets/Circles.png')}
        style={[
          styles.image,
          { top: height * 0, right: width * -0.05 },
        ]}
      />
   
              <ThemedText 
                style={[styles.sectionTitle  ]}
                lightColor="#333"
                darkColor="#FFF"
              >
                Leaderboard
              </ThemedText>
              <TouchableOpacity>
                <ThemedText 
                  style={styles.seeAll}
                  lightColor="#6C5CE7"
                  darkColor="#8B7FF7"
                >
                  See All
                </ThemedText>
              </TouchableOpacity>
            </View>
            <View style={styles.podium}>
              <View style={styles.podiumItem}>
                <Image
                  source={require('../../assets/c1.png')}
                  style={styles.podiumAvatar}
                />
                <View></View>
                <ThemedText 
                  style={styles.podiumRank}
                  lightColor="#333"
                  darkColor="#FFF"
                >
                  2nd
                </ThemedText>
                <ThemedText 
                  style={styles.podiumScore}
                  lightColor="#666"
                  darkColor="#999"
                >

<Image
                  source={require('../../assets/Medal.png')}
          
                />
                    
                  9,858
                </ThemedText>
              </View>
              <View style={[styles.podiumItem, styles.podiumFirst]}>
                <Image
                  source={require('../../assets/c2.png')}
                  style={[styles.podiumAvatar, styles.podiumFirstAvatar]}
                />
                      <Image
                  source={require('../../assets/crown.png')} style={styles.crown}
          
                />
                <ThemedText 
                  style={styles.podiumRank}
                  lightColor="#333"
                  darkColor="#FFF"
                >
                  1st
                </ThemedText>
                <ThemedText 
                  style={styles.podiumScore}
                  lightColor="#666"
                  darkColor="#999"
                >
                    <Image
                  source={require('../../assets/Medal.png')}
          
                />
                  10,458
                </ThemedText>
              </View>
              <View style={styles.podiumItem}>
                <Image
                  source={require('../../assets/c3.png')}
                  style={styles.podiumAvatar}
                />
                <ThemedText 
                  style={styles.podiumRank}
                  lightColor="#333"
                  darkColor="#FFF"
                >
                  3rd
                </ThemedText>
                <ThemedText 
                  style={styles.podiumScore}
                  lightColor="#666"
                  darkColor="#999"
                >
                    <Image
                  source={require('../../assets/Medal.png')}
          
                />
                  8,458
                </ThemedText>
              </View>
            </View>
          </View>

          {/* Community Highlights */}
          <View style={styles.sectionContainer}>
            <View style={styles.sectionHeader}>
              <ThemedText 
                style={styles.sectionTitle}
                lightColor="#333"
                darkColor="#FFF"
              >
                Community Highlights
              </ThemedText>
              <TouchableOpacity>
                <ThemedText 
                  style={styles.seeAll}
                  lightColor="#6C5CE7"
                  darkColor="#8B7FF7"
                >
                  See All
                </ThemedText>
              </TouchableOpacity>
            </View>
            <View style={styles.communityList}>
              {[1, 2].map((item) => (
                <TouchableOpacity key={item} style={styles.communityItem}>
                  <Image
                    source={require('../../assets/event-image.png')}
                    style={styles.avatar}
                  />
                  <View style={styles.communityItemContent}>
                    <ThemedText 
                      style={styles.communityItemText}
                      lightColor="#333"
                      darkColor="#FFF"
                    >
                      What is the best guitar pedal that i can buy under 1000?
                    </ThemedText>
                    <ThemedText 
                      style={styles.communityItemMetrics}
                      lightColor="#666"
                      darkColor="#999"
                    >
                      44.5k
                    </ThemedText>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </ScrollView>
      </ThemedView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  headerGradient: {
    paddingTop: 30,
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
   image: {
    position: 'absolute',
    width: width * 1.09, // Adjust the width to a percentage of screen width
    height: width * 0.4, // Maintain aspect ratio
    resizeMode: 'contain',
  },
  headerContent: {
    flex: 1,
    marginRight: 16,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 25,
    paddingHorizontal: 16,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 14,
    color: '#333',
  },
  searchIcon: {
    marginLeft: 8,
  },
  scrollView: {
    flex: 1,
  },
  bannerContainer: {
    margin: 16,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#000',
  },
  bannerImage: {
    width: '100%',
    height: 200,
   
  },
  bannerContent: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
  },
  bannerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  bannerTags: {
    flexDirection: 'row',
    gap: 8,
  },
  tag: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  tagText: {
    fontSize: 12,
  },
  categoryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 16,
  },
  categoryItem: {
    alignItems: 'center',
  },
  categoryIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryText: {
    fontSize: 12,
  },
  sectionContainer: {
    padding: 16,
   
  },
  LeaderContainer: {
    padding: 20,

   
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
  seeAll: {
    fontSize: 14,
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
   top:10,
   
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#6C5CE7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  challengeCard: {
    width: 160,
    height: 100,
    marginRight: 16,
    borderRadius: 20,
    padding: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  challengeTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  podium: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingVertical: 20,
  },
  podiumItem: {
    alignItems: 'center',
    marginHorizontal: 12,
    
  },
  podiumFirst: {
    marginTop: -20,
  },
  podiumAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 8,
  },
  podiumFirstAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  crown: {
    position: 'absolute',
    top: -35,
    alignSelf: 'center',
  },
  podiumRank: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
    color:"#6B73FF"
  },
  podiumScore: {
    fontSize: 14,
     justifyContent:"center",
     display:"flex",
     alignItems:"center"
  },
  communityList: {
    gap: 16,
  },
  communityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  communityItemContent: {
    flex: 1,
  },
  communityItemText: {
    fontSize: 14,
    marginBottom: 4,
  },
  communityItemMetrics: {
    fontSize: 12,
  },
});

