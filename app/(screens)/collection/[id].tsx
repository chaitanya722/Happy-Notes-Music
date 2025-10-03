import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { 
  View, 
  StyleSheet, 
  ScrollView, 
  RefreshControl,
  Dimensions,
  Pressable,
  useColorScheme,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import ThemedText from '../../../components/ThemedText';
import GradientBanner from '../../../components/gradient-banner';
import ThemedView from '../../../components/ThemedView';
import Themedstatusbar from '../../../components/Themedstatusbar';
import LottieView from 'lottie-react-native';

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
}

const fetchVideos = async (): Promise<VideoCollection> => {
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
  return {
    totalItems: data.totalItems,
    videos: data.items,
  };
};

export default function CollectionDetail() {
  const [activeTab, setActiveTab] = useState<'playlist' | 'descriptions'>('playlist');
  const screenHeight = Dimensions.get('window').height;
  const { id, name } = useLocalSearchParams();

  const { data: collection, isLoading, isError, error, refetch } = useQuery<VideoCollection, Error>({
    queryKey: ['videos'],
    queryFn: fetchVideos,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  const handleRefresh = () => {
    refetch();
  };

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const colorScheme = useColorScheme();

  const renderContent = () => {
    if (isLoading) {
      return (
        <ThemedView style={[styles.centerContainer, { minHeight: screenHeight * 0.4 }]}>
          <Themedstatusbar darkColor="#1A1A1A" lightColor="white" />
          <LottieView
            source={require('../../../assets/loading.json')}
            autoPlay
            loop
            style={{ width: 150, height: 150 }}
          />
          <ThemedText darkColor='white' style={styles.loadingText}>Loading videos...</ThemedText>
        </ThemedView>
      );
    }
    
    if (isError) {
      return (
        <View style={[styles.centerContainer, { minHeight: screenHeight * 0.4 }]}>
          <ThemedText style={styles.errorText}>{error?.message || 'An error occurred'}</ThemedText>
        </View>
      );
    }

    const filteredVideos = collection?.videos.filter(video => video.collectionId === id) || [];

    return (
      <ThemedView style={styles.content}>
        <Themedstatusbar darkColor='#4F46E5' lightColor='#4F46E5'/>
        <GradientBanner title={name as string} />
       
        <ThemedView style={styles.tabContainer}>
          <Pressable 
            style={[styles.tab, activeTab === 'playlist' && styles.activeTab]}
            onPress={() => setActiveTab('playlist')}
          >
            <ThemedText darkColor='white' style={[styles.tabText, activeTab === 'playlist' && styles.activeTabText]}>
              Playlist
            </ThemedText>
          </Pressable>
          <Pressable 
            style={[styles.tab, activeTab === 'descriptions' && styles.activeTab]}
            onPress={() => setActiveTab('descriptions')}
          >
            <ThemedText darkColor='white' style={[styles.tabText, activeTab === 'descriptions' && styles.activeTabText]}>
              Descriptions
            </ThemedText>
          </Pressable>
        </ThemedView>

        {activeTab === 'playlist' && (
          <ThemedView style={styles.playlistContainer}>
            {filteredVideos.map((video, index) => (
              <Pressable
                key={video.guid} 
                onPress={() => router.push({
                  pathname: '(screens)/videoplayer',
                  params: { videoId: video.guid, title: video.title , duration:formatDuration(video.length) },
                })}
              >
                <ThemedView darkColor='black' style={styles.videoItem}>
                  <View style={styles.videoIndex}>
                    <ThemedText darkColor='black' style={styles.indexText}>{index + 1}</ThemedText>
                  </View>
                  <View style={styles.videoInfo}>
                    <ThemedText darkColor='white' style={styles.videoTitle} >
                      {video.title}
                    </ThemedText>
                    <ThemedText darkColor='white' style={styles.duration}>
                      {formatDuration(video.length)}
                    </ThemedText>
                  </View>
                  <Pressable style={styles.downloadButton}>
                    <Ionicons name="play" size={20} color="#3B82F6" />
                  </Pressable>
                </ThemedView>
              </Pressable>
            ))}
          </ThemedView>
        )}

        {activeTab === 'descriptions' && (
          <View style={styles.descriptionsContainer}>
            <ThemedText darkColor='white' style={styles.description}>
              Learn the fundamentals and advanced concepts of this course through our comprehensive video lessons.
            </ThemedText>
          </View>
        )}
      </ThemedView>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView 
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={isLoading}
            onRefresh={handleRefresh}
            tintColor="#3B82F6"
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
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
  },
  tabContainer: {
    flexDirection: 'row',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#3B82F6',
  },
  tabText: {
    fontSize: 16,
    color: '#6B7280',
  },
  activeTabText: {
    color: '#3B82F6',
    fontWeight: '600',
  },
  playlistContainer: {
    padding: 16,
  },
  videoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    marginBottom: 8,
  },
  videoIndex: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  indexText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4B5563',
  },
  videoInfo: {
    flex: 1,
  },
  videoTitle: {
    fontSize: 15,
    fontWeight: '500',
    marginBottom: 4,
  },
  duration: {
    fontSize: 13,
    color: '#6B7280',
  },
  downloadButton: {
    padding: 8,
  },
  descriptionsContainer: {
    padding: 16,
  },
  description: {
    fontSize: 15,
    lineHeight: 24,
    color: '#4B5563',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    color: '#EF4444',
    fontSize: 16,
    textAlign: 'center',
  },
  loadingText: {
    fontSize: 16,
    marginTop: 12,
    color: '#6B7280',
    textAlign: "center"
  },
});

