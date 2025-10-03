import React from 'react';
import { StyleSheet, ScrollView, View } from 'react-native';
import ThemedView from '../../components/ThemedView';
import CalendarStrip from '../../components/calendar-strip';
import ProgressCard from '../../components/progress-card';
import ChallengeCard from '../../components/challenge-card';
import TasksComponent from '../../components/habit-item';
import ThemedText from '../../components/ThemedText';

const tasks = [
    { id: '1', title: "Morning Run", completed: true },
    { id: '2', title: "Read 30 minutes", completed: false },
    { id: '3', title: "Meditate", completed: false },
    { id: '4', title: "Evening Workout", completed: false },
    { id: '5', title: "Plan tomorrow", completed: false },
  ];
  
export default function GrowScreen() {
  return (
    <ThemedView style={styles.container} lightColor="#F8F9FA" darkColor="#1A1A1A">
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <CalendarStrip />
        <ProgressCard />
        
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <ThemedText style={styles.sectionTitle} lightColor="#000" darkColor="#FFF">
              Challenges
            </ThemedText>
            <ThemedText style={styles.viewAll} lightColor="#6C5CE7" darkColor="#8B7FF7">
              VIEW ALL
            </ThemedText>
          </View>
          <ChallengeCard />
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <ThemedText style={styles.sectionTitle} lightColor="#000" darkColor="#FFF">
              Tasks
            </ThemedText>
            <ThemedText style={styles.viewAll} lightColor="#6C5CE7" darkColor="#8B7FF7">
              VIEW ALL
            </ThemedText>
          </View>
         <TasksComponent tasks={tasks}/>
         
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  viewAll: {
    fontSize: 12,
    fontWeight: '500',
  },
});

