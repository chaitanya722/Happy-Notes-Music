import { useEffect, useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  ActivityIndicator,
  RefreshControl,
  Dimensions,
  Pressable
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Types
interface BunnyVideo {
  guid: string;
  title: string;
  dateUploaded: string;
  views: number;
  length: number;
  status: number;
  thumbnailFileName: string;
  collectionId: string;
}

interface VideoCollection {
  totalItems: number;
  videos: BunnyVideo[];
  loading: boolean;
  error: string | null;
}

interface GroupedVideos {
  [key: string]: BunnyVideo[];
}

export default function App() {
  const [collection, setCollection] = useState<VideoCollection>({
    totalItems: 0,
    videos: [],
    loading: true,
    error: null
  });
  const [groupedVideos, setGroupedVideos] = useState<GroupedVideos>({});
  const [expandedCollections, setExpandedCollections] = useState<Set<string>>(new Set());
  const [refreshing, setRefreshing] = useState(false);
  const screenHeight = Dimensions.get('window').height;

  async function loadVideos(refresh: boolean = false) {
    try {
      if (!refresh && collection.loading) return;
      
      if (refresh) {
        setCollection(prev => ({ ...prev, loading: true, error: null }));
      }

      const response = await fetch(
        'https://video.bunnycdn.com/library/233760/videos?page=1&itemsPerPage=100&orderBy=date',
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
      
      // Group videos by collection
      const grouped = data.items.reduce((acc: GroupedVideos, video: BunnyVideo) => {
        const collectionId = video.collectionId || 'uncategorized';
        if (!acc[collectionId]) {
          acc[collectionId] = [];
        }
        acc[collectionId].push(video);
        return acc;
      }, {});

      setGroupedVideos(grouped);
      setCollection(prev => ({
        totalItems: data.totalItems,
        videos: data.items,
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
    loadVideos(true);
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadVideos(true);
    setRefreshing(false);
  };

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  const toggleCollection = (collectionId: string) => {
    setExpandedCollections(prev => {
      const next = new Set(prev);
      if (next.has(collectionId)) {
        next.delete(collectionId);
      } else {
        next.add(collectionId);
      }
      return next;
    });
  };

  const getCollectionName = (collectionId: string) => {
    // Map collection IDs to readable names
    const collectionNames: { [key: string]: string } = {
      'e85cdd3e-7c7b-43b4-a5a7-ac072b248759': 'Music Videos',
      '18a226ba-97a5-4c9f-85fb-44a908262bc7': 'Guitar Lessons',
      '3d9e4c04-2164-47c4-8ba5-aaeed9ba5312': 'Practice Sessions',
      'uncategorized': 'Uncategorized'
    };
    return collectionNames[collectionId] || `Collection ${collectionId.slice(0, 8)}`;
  };

  const renderContent = () => {
    if (collection.loading) {
      return (
        <View style={[styles.centerContainer, { minHeight: screenHeight * 0.8 }]}>
          <ActivityIndicator size="large" color="#fff" />
          <Text style={styles.loadingText}>Loading videos...</Text>
        </View>
      );
    }

    if (collection.error) {
      return (
        <View style={[styles.centerContainer, { minHeight: screenHeight * 0.8 }]}>
          <Text style={styles.errorText}>{collection.error}</Text>
        </View>
      );
    }

    return (
      <View style={styles.content}>
        <Text style={styles.header}>
          Total Videos: {collection.totalItems}
        </Text>
        {Object.entries(groupedVideos).map(([collectionId, videos]) => (
          <View key={collectionId} style={styles.collectionContainer}>
            <Pressable 
              style={styles.collectionHeader}
              onPress={() => toggleCollection(collectionId)}
            >
              <Text style={styles.collectionTitle}>
                {getCollectionName(collectionId)} ({videos.length})
              </Text>
              <Text style={styles.expandIndicator}>
                {expandedCollections.has(collectionId) ? '−' : '+'}
              </Text>
            </Pressable>
            {expandedCollections.has(collectionId) && (
              <View style={styles.videosContainer}>
                {videos.map(video => (
                  <View key={video.guid} style={styles.videoItem}>
                    <Text style={styles.title} numberOfLines={2}>
                      {video.title}
                    </Text>
                    <View style={styles.metadataContainer}>
                      <Text style={styles.metadata}>
                        Duration: {formatDuration(video.length)}
                      </Text>
                      <Text style={styles.metadata}>
                        Views: {video.views}
                      </Text>
                      <Text style={styles.metadata}>
                        Uploaded: {formatDate(video.dateUploaded)}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
            )}
          </View>
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView 
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor="#fff"
          />
        }
      >
        {renderContent()}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#000',
  },
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    padding: 16,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
  },
  collectionContainer: {
    marginBottom: 16,
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    overflow: 'hidden',
  },
  collectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#2a2a2a',
  },
  collectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    flex: 1,
  },
  expandIndicator: {
    fontSize: 24,
    color: '#fff',
    width: 24,
    textAlign: 'center',
    fontWeight: '300',
  },
  videosContainer: {
    padding: 8,
  },
  videoItem: {
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: '#222',
  },
  title: {
    fontSize: 15,
    fontWeight: '500',
    color: '#fff',
    marginBottom: 8,
  },
  metadataContainer: {
    gap: 4,
  },
  metadata: {
    fontSize: 13,
    color: '#888',
  },
  errorText: {
    color: '#ff4444',
    fontSize: 16,
    textAlign: 'center',
  },
  loadingText: {
    color: '#fff',
    fontSize: 16,
    marginTop: 12,
  },
});

