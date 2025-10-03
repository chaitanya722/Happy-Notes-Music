import React from 'react';
import { StyleSheet, View } from 'react-native';
import ThemedView from './ThemedView';
import ThemedText from './ThemedText';
import { Ionicons } from '@expo/vector-icons';

export default function ProgressCard() {
  return (
    <ThemedView style={styles.container} lightColor="#E2F163" darkColor="#E2F163">
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <View style={styles.progressCircle}>
            <ThemedText darkColor='black' lightColor='black' style={styles.progressText}>80%</ThemedText>
          </View>
        </View>
        <View style={styles.textContainer}>
          <ThemedText style={styles.title} lightColor="#000" darkColor="#000">
            Your daily goals almost done!
          </ThemedText>
          <ThemedText style={styles.subtitle} lightColor="#666" darkColor="#666">
            Keep going!
          </ThemedText>
        </View>
        <Ionicons name="flame" size={24} color="#FF4B4B" />
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    padding: 16,
    marginBottom: 24,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    marginRight: 12,
  },
  progressCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#000',
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 12,
  },
});

