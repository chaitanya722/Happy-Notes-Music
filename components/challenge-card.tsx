import React from 'react';
import { StyleSheet, View, Image } from 'react-native';
import ThemedView from './ThemedView';
import ThemedText from './ThemedText';

export default function ChallengeCard() {
  return (
    <ThemedView style={styles.container} lightColor="#FFF" darkColor="#2A2A2A">
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Image 
            source={require('../assets/time.png')} 
            style={styles.icon}
          />
          <View>
            <ThemedText style={styles.title} lightColor="#000" darkColor="#FFF">
              Best Runners!
            </ThemedText>
            <ThemedText style={styles.subtitle} lightColor="#666" darkColor="#999">
              5 days 13 hours left
            </ThemedText>
          </View>
        </View>
        <View style={styles.participants}>
          <Image 
            source={require('../assets/c1.png')} 
            style={styles.avatar}
          />
          <Image 
            source={require('../assets/c1.png')} 
            style={[styles.avatar, styles.avatarOffset]}
          />
          <ThemedText style={styles.participantsText} lightColor="#666" darkColor="#999">
            2 friends joined
          </ThemedText>
        </View>
      </View>
      <View style={styles.progressBar}>
        <View style={[styles.progress, { width: '60%' }]} />
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    width: 32,
    height: 32,
    marginRight: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 12,
  },
  participants: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },
  avatarOffset: {
    marginLeft: -8,
  },
  participantsText: {
    fontSize: 12,
    marginLeft: 8,
  },
  progressBar: {
    height: 4,
    backgroundColor: 'rgba(108, 92, 231, 0.1)',
    borderRadius: 2,
  },
  progress: {
    height: '100%',
    backgroundColor: '#6C5CE7',
    borderRadius: 2,
  },
});

