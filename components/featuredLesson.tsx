import React from 'react';
import { StyleSheet, View, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ThemedText from './ThemedText';

interface FeaturedLessonProps {
  title: string;
  subtitle: string;
  duration: string;
  views: string;
  exercises: string;
  onPress?: () => void;
  imageSource: any; // Add the image source prop
  featured:string
}

export default function FeaturedLesson({
  title,
  subtitle,
  duration,
  views,
  exercises,
  onPress,
  imageSource, // Accept imageSource as prop
  featured
}: FeaturedLessonProps) {
  return (
    <View>
      <TouchableOpacity style={styles.container} onPress={onPress}>
        <Image source={imageSource} style={styles.image} /> {/* Add Image here */}
        <View style={styles.content}>
          
          <View style={styles.bottomContent}>
            <ThemedText style={styles.subtitle} lightColor="#FFF" darkColor="#FFF">
              The Art Of Lead Guitar
            </ThemedText>
            <View style={styles.metaContainer}>
              <View style={styles.metaItem}>
                <Ionicons name="time-outline" size={14} color="#FFF" />
                <ThemedText style={styles.metaText} lightColor="#FFF" darkColor="#FFF">
                  {duration}
                </ThemedText>
              </View>
              <View style={styles.metaItem}>
                <Ionicons name="eye-outline" size={14} color="#FFF" />
                <ThemedText style={styles.metaText} lightColor="#FFF" darkColor="#FFF">
                  {views}
                </ThemedText>
              </View>
              <View style={styles.metaItem}>
                <Ionicons name="barbell-outline" size={14} color="#FFF" />
                <ThemedText style={styles.metaText} lightColor="#FFF" darkColor="#FFF">
                  {exercises}
                </ThemedText>
              </View>
            </View>
          </View>
        </View>
        <TouchableOpacity style={styles.favoriteButton}>
          <Ionicons name="star-outline" size={24} color="#FFF" />
        </TouchableOpacity>
      </TouchableOpacity>

      <View style={styles.badge}>
        <ThemedText darkColor='black' lightColor='black' style={styles.badgeText}>
          {featured}
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 200,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#4834d4',
    marginBottom: 24,
    position: 'relative',
  },
  image: {
    position: 'absolute', // Make the image fill the container
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
     resizeMode:"cover",
  
    borderRadius: 20, // Match border radius of the container
  },
  content: {
    flex: 1,
    padding: 16,
    justifyContent: 'space-between',
    zIndex: 1, // Ensure content is above the image
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20,
  },
  bottomContent: {
    position: 'absolute',
    bottom: 0,
    gap: 8,
    left:0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent black
    padding: 10, // Optional: Add padding to make the content more readable
    borderRadius: 20, // Optional: Rounded corners for a smooth look
  },
  
  subtitle: {
    fontSize: 14,
  },
  metaContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 12,
  },
  favoriteButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    zIndex: 2,
  },
  badge: {
    position: 'absolute',
    bottom: 0,
    right: 10,
    backgroundColor: '#FFD700',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderBottomLeftRadius: 20,
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20,
  },
  badgeText: {
    fontSize: 12,
    color: '#000',
    fontWeight: '800',
    
  },
});
