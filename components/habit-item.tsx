import React from 'react';
import { StyleSheet, View, Image, ScrollView } from 'react-native';
import ThemedView from './ThemedView';
import ThemedText from './ThemedText';

interface Task {
  title: string;
  completed: boolean;
}

interface TasksComponentProps {
  tasks: Task[];
}

export default function TasksComponent({ tasks }: TasksComponentProps) {
  const completedTasks = tasks.filter(task => task.completed).length;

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
              Daily Tasks
            </ThemedText>
            <ThemedText style={styles.subtitle} lightColor="#666" darkColor="#999">
              {completedTasks} of {tasks.length} completed
            </ThemedText>
          </View>
        </View>
      </View>
      <ScrollView style={styles.taskList}>
        {tasks.map((task, index) => (
          <TaskItem key={index} title={task.title} completed={task.completed} />
        ))}
      </ScrollView>
      <View style={styles.progressBar}>
        <View style={[styles.progress, { width: `${(completedTasks / tasks.length) * 100}%` }]} />
      </View>
    </ThemedView>
  );
}

function TaskItem({ title, completed }: { title: string; completed: boolean }) {
  return (
    <View style={styles.taskItem}>
      <View style={[styles.checkbox, completed && styles.checkboxCompleted]}>
        {completed && (
          <Image 
            source={require('../assets/time.png')} 
            style={styles.checkIcon}
          />
        )}
      </View>
      <ThemedText 
        style={[styles.taskTitle, completed && styles.taskTitleCompleted]} 
        lightColor="#000" 
        darkColor="#FFF"
      >
        {title}
      </ThemedText>
    </View>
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
    marginBottom: 16,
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
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
  },
  taskList: {
    marginBottom: 16,
    maxHeight: 200,
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#6C5CE7',
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxCompleted: {
    backgroundColor: '#6C5CE7',
  },
  checkIcon: {
    width: 16,
    height: 16,
    tintColor: '#FFF',
  },
  taskTitle: {
    fontSize: 16,
  },
  taskTitleCompleted: {
    textDecorationLine: 'line-through',
    color: '#666',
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

