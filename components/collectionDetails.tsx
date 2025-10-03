import React, { useEffect, useState } from 'react';
import { 
  View, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity, 
  ActivityIndicator,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import ThemedView from '../components/ThemedView';
import ThemedText from '../components/ThemedText';
import Ionicons from '@expo/vector-icons/Ionicons';

interface Video {
  guid: string;
  title: string;
  dateUploaded: string;
  views: number;
  length: number;
  collectionId: string;
}

export default function CollectionDetail() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const router = useRouter();
  const { collectionId } = useLocalSearchParams();

  useEffect(() => {
    fetchVideos();
  }, [collectionId]);

  const fetchVideos = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(
        'https://video.bunnycdn.com/library/233760/videos',
        {
          headers: {
            "Accept": "application/json",
            "AccessKey": "489eda50-9b9e-4dbc-bc378cdcbbd0-9325-4992"
          }
        }
      );

      if (!response.ok) {
        throw new Error('Failed to fetch videos');
      }

      const data = await response.json();
      
      // Filter videos by collection ID on the client side
      const filteredVideos = data.items.filter(
        (video: Video) => video.collectionId === collectionId
      );
      
      setVideos(filteredVideos);
    } catch (error) {
      console.error('Error:', error);
      setError('Failed to load videos. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const renderVideoItem = ({ item }: { item: Video }) => (
    <TouchableOpacity 
      onPress={() => router.push(`/video/${item.guid}`)}
    >
      <ThemedView 
        style={styles.videoCard}
        lightColor="#FFF"
        darkColor="#2A2A2A"
      >
        <View style={styles.videoInfo}>
          <ThemedText 
            style={styles.videoTitle}
            lightColor="#333"
            darkColor="#FFF"
            numberOfLines={2}
          >
            {item.title}
          </ThemedText>
          <View style={styles.videoMetadata}>
            <ThemedText 
              style={styles.metadataText}
              lightColor="#666"
              darkColor="#999"
            >
              {formatDuration(item.length)}
            </ThemedText>
            <ThemedText 
              style={styles.metadataText}
              lightColor="#666"
              darkColor="#999"
            >
              {item.views} views
            </ThemedText>
          </View>
        </View>
        <TouchableOpacity style={styles.playButton}>
          <Ionicons name="play" size={20} color="#FFF" />
        </TouchableOpacity>
      </ThemedView>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <ThemedView 
        style={styles.container}
        lightColor="#F8F9FA"
        darkColor="#000"
      >
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#6C5CE7" />
        </View>
      </ThemedView>
    );
  }

  if (error) {
    return (
      <ThemedView 
        style={styles.container}
        lightColor="#F8F9FA"
        darkColor="#000"
      >
        <View style={styles.errorContainer}>
          <ThemedText 
            style={styles.errorText}
            lightColor="#FF4444"
            darkColor="#FF6666"
          >
            {error } {collectionId}
          </ThemedText>
          <TouchableOpacity 
            style={styles.retryButton}
            onPress={fetchVideos}
          >
            <ThemedText 
              style={styles.retryText}
              lightColor="#6C5CE7"
              darkColor="#8B7FF7"
            >
              Retry
            </ThemedText>
          </TouchableOpacity>
        </View>
      </ThemedView>
    );
  }

  return (
    <ThemedView 
      style={styles.container}
      lightColor="#F8F9FA"
      darkColor="#000"
    >
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color="#6C5CE7" />
        </TouchableOpacity>
        <ThemedText 
          style={styles.headerTitle}
          lightColor="#333"
          darkColor="#FFF"
        >
          Course Videos
        </ThemedText>
      </View>

      <FlatList
        data={videos}
        renderItem={renderVideoItem}
        keyExtractor={item => item.guid}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <ThemedText 
              style={styles.emptyText}
              lightColor="#666"
              darkColor="#999"
            >
              No videos found in this collection
            </ThemedText>
          </View>
        }
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  backButton: {
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 16,
  },
  retryButton: {
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#6C5CE7',
  },
  retryText: {
    fontSize: 16,
    fontWeight: '600',
  },
  listContent: {
    padding: 16,
  },
  videoCard: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  videoInfo: {
    flex: 1,
  },
  videoTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  videoMetadata: {
    flexDirection: 'row',
    gap: 12,
  },
  metadataText: {
    fontSize: 12,
  },
  playButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#6C5CE7',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 16,
    textAlign: 'center',
  },
});

