import { WebView } from 'react-native-webview';
import { View, StyleSheet, useWindowDimensions, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { CourseMetadata } from '../types/course';
import { useEffect, useState } from 'react';
import { getVideoMetadata } from '../app/utils/video-api';
import ThemedView from './ThemedView';
import Themedstatusbar from './Themedstatusbar';

interface VideoPlayerProps {
  videoId?: string | string[];
  libraryId?: string;
  metadata?: CourseMetadata;
}

export default function VideoPlayer({ 
  videoId = "57612623-385c-4bc8-8610-ab2b47c109a0",
  libraryId = "233760",
  metadata = {
    title: "Getting Started with React Native",
    description: "Learn the fundamentals of React Native development including components, styling, and navigation. This comprehensive introduction will give you the foundation you need to start building mobile applications.",
    duration: "12:30",
    instructor: "abhisekh mittal",
    progress: 0
  }
}: VideoPlayerProps) {
  const { width } = useWindowDimensions();
  const height = width * (9/16);
  const videoUrl = `https://iframe.mediadelivery.net/embed/${libraryId}/${videoId}`;

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body { margin: 0; padding: 0; background-color: #000; }
          iframe {
            width: 100%;
            height: 100%;
            position: absolute;
            top: 0;
            left: 0;
            border: none;
          }
        </style>
      </head>
      <body>
        <iframe
          src="${videoUrl}"
          loading="lazy"
          allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
          allowfullscreen="true">
        </iframe>
      </body>
    </html>
  `;

  const [videoMetadata, setVideoMetadata] = useState<{
    title: string;
    description: string;
    duration: string;
  } | null>(null);

  useEffect(() => {
    async function fetchMetadata() {
      const metadata = await getVideoMetadata(videoId, libraryId);
      if (metadata) {
        setVideoMetadata(metadata);
      }
    }
    fetchMetadata();
  }, [videoId, libraryId]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Themedstatusbar darkColor='black'/>
      <ScrollView style={styles.scrollView} bounces={false}>
        <ThemedView lightColor='white' darkColor='black' style={styles.container}>
          <View style={[styles.videoContainer, { width, height }]}>
            <WebView
              source={{ html }}
              style={styles.webview}
              scrollEnabled={false}
              allowsFullscreenVideo
              mediaPlaybackRequiresUserAction={false}
            />
          </View>
          
          <ThemedView darkColor='black' lightColor='white' style={styles.contentContainer}>
            <Text style={styles.title}>{videoMetadata?.title || metadata.title } </Text>
            
            <View style={styles.metaContainer}>
              <Text style={styles.instructor}>Instructor: {metadata.instructor}</Text>
              <Text style={styles.duration}>
                Duration: {videoMetadata?.duration || metadata.duration}
              </Text>
              {metadata.progress !== undefined && (
                <Text style={styles.progress}>
                  Progress: {metadata.progress}%
                </Text>
              )}
            </View>

          </ThemedView>
        </ThemedView>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#000',
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#000',
  },
  container: {
    flex: 1,
  },
  videoContainer: {
    backgroundColor: '#000',
  },
  webview: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  contentContainer: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
  },
  metaContainer: {
    backgroundColor: '#111',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  instructor: {
    color: '#fff',
    fontSize: 14,
    marginBottom: 4,
  },
  duration: {
    color: '#888',
    fontSize: 14,
    marginBottom: 4,
  },
  progress: {
    color: '#888',
    fontSize: 14,
  },
  descriptionContainer: {
    backgroundColor: '#111',
    padding: 12,
    borderRadius: 8,
  },
  descriptionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 8,
  },
  description: {
    fontSize: 15,
    color: '#ccc',
    lineHeight: 22,
  },
});

