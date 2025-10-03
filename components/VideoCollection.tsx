import { useState, useEffect } from 'react';
import { 
  View, 
  StyleSheet, 
  FlatList, 
  ActivityIndicator, 
  Text,
  RefreshControl 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { VideoCard } from './video-card';
import type { BunnyVideo, VideoCollection } from '../types/video';

const BUNNY_API_KEY = "489eda50-9b9e-4dbc-bc378cdcbbd0-9325-4992";

interface VideoCollectionScreenProps {
  libraryId?: string;
  onVideoSelect?: (video: BunnyVideo) => void;
}

export default function VideoCollectionScreen({ 
  libraryId = "233760",
  onVideoSelect 
}: VideoCollectionScreenProps) {
  const [collection, setCollection] = useState<VideoCollection>({
    totalItems: 0,
    videos: [],
    loading: true,
    error: null
  });
  const [refreshing, setRefreshing] = useState(false);
  const [page, setPage] = useState(1);

  async function loadVideos(pageNum: number = 1, refresh: boolean = false) {
    try {
      if (!refresh && collection.loading) return;
      
      if (refresh) {
        setCollection(prev => ({ ...prev, loading: true, error: null }));
      }

      const response = await fetch(
        `https://video.bunnycdn.com/library/${libraryId}/videos?page=${pageNum}&itemsPerPage=10&orderBy=date`,
        {
          headers: {
            "Accept": "application/json",
            "AccessKey": BUNNY_API_KEY
          }
        }
      );

      if (!response.ok) {
        throw new Error('Failed to fetch videos');
      }

      const data = await response.json();
      
      setCollection(prev => ({
        totalItems: data.totalItems,
        videos: refresh ? data.items : [...prev.videos, ...data.items],
        loading: false,
        error: null
      }));
    } catch (error) {
      setCollection(prev => ({
        ...prev,
        loading: false,
        error: 'Failed to load videos. Please try again.'
      }));
    }
  }

  useEffect(() => {
    loadVideos();
  }, [libraryId]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadVideos(1, true);
    setRefreshing(false);
    setPage(1);
  };

  const handleLoadMore = () => {
    if (!collection.loading && collection.videos.length < collection.totalItems) {
      const nextPage = page + 1;
      setPage(nextPage);
      loadVideos(nextPage);
    }
  };

  const handleVideoPress = (video: BunnyVideo) => {
    onVideoSelect?.(video);
  };

  if (collection.error) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>{collection.error}</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={collection.videos}
        renderItem={({ item }) => (
          <VideoCard 
            video={item} 
            onPress={handleVideoPress}
            libraryId={libraryId}
          />
        )}
        keyExtractor={item => item.guid}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor="#fff"
          />
        }
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListEmptyComponent={
          collection.loading ? (
            <View style={styles.centerContainer}>
              <ActivityIndicator size="large" color="#fff" />
            </View>
          ) : (
            <View style={styles.centerContainer}>
              <Text style={styles.emptyText}>No videos found</Text>
            </View>
          )
        }
        ListFooterComponent={
          collection.loading && collection.videos.length > 0 ? (
            <View style={styles.footer}>
              <ActivityIndicator size="small" color="#fff" />
            </View>
          ) : null
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  listContent: {
    padding: 16,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    color: '#ff4444',
    fontSize: 16,
    textAlign: 'center',
  },
  emptyText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
  },
  footer: {
    paddingVertical: 20,
    alignItems: 'center',
  },
});

