import { View, Text, Image, StyleSheet, Pressable } from 'react-native';
import type { BunnyVideo } from '../types/video';

interface VideoCardProps {
  video: BunnyVideo;
  onPress: (video: BunnyVideo) => void;
  libraryId: string;
}

export function VideoCard({ video, onPress, libraryId }: VideoCardProps) {
  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  const thumbnailUrl = `https://iframe.mediadelivery.net/library/${libraryId}/preview/${video.guid}`;

  return (
    <Pressable 
      style={styles.container} 
      onPress={() => onPress(video)}
    >
      <Image
        source={{ uri: thumbnailUrl }}
        style={styles.thumbnail}
        resizeMode="cover"
      />
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {video.title}
        </Text>
        <View style={styles.metadata}>
          <Text style={styles.metaText}>
            {formatDuration(video.length)} • {video.views} views
          </Text>
          <Text style={styles.metaText}>
            {formatDate(video.dateUploaded)}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 16,
  },
  thumbnail: {
    width: '100%',
    aspectRatio: 16/9,
    backgroundColor: '#0f0f0f',
  },
  content: {
    padding: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 8,
  },
  metadata: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 13,
    color: '#888',
  },
});

