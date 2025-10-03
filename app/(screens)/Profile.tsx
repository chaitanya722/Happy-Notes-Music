import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { useUser, useAuth } from '@clerk/clerk-expo';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

const theme = {
  light: {
    background: '#F9FAFB',
    cardBackground: '#FFFFFF',
    textPrimary: '#1F2937',
    textSecondary: '#6B7280',
    buttonPrimary: '#6B4EFF',
    buttonSecondary: '#FF4D4D',
    border: '#E5E7EB',
    inputBackground: '#F3F4F6',
  },
  dark: {
    background: '#1F2937',
    cardBackground: '#374151',
    textPrimary: '#FFFFFF',
    textSecondary: '#D1D5DB',
    buttonPrimary: '#6B4EFF',
    buttonSecondary: '#FF4D4D',
    border: '#4B5563',
    inputBackground: '#4B5563',
  },
};

export default function UserProfileScreen() {
  const { user, isLoaded: userLoaded } = useUser();
  const { signOut } = useAuth();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false); // Toggle for theme

  const currentTheme = isDarkMode ? theme.dark : theme.light;

  useEffect(() => {
    if (user) {
      setFirstName(user.firstName ?? '');
      setLastName(user.lastName ?? '');
      setEmail(user.primaryEmailAddress?.emailAddress ?? '');
    }
  }, [user]);

  const handleSave = async () => {
    if (!user) return;

    setIsLoading(true);
    try {
      await user.update({
        firstName,
        lastName,
      });
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating user:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      router.replace('/(auth)/login');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  if (!userLoaded) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: currentTheme.background }]}>
        <ActivityIndicator size="large" color={currentTheme.buttonPrimary} />
      </View>
    );
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: currentTheme.background }]}>
      <View style={[styles.header, { backgroundColor: currentTheme.cardBackground }]}>
        <Text style={[styles.headerText, { color: currentTheme.textPrimary }]}>User Profile</Text>
        <TouchableOpacity onPress={() => setIsEditing(!isEditing)} style={styles.editButton}>
          <Ionicons
            name={isEditing ? 'close' : 'create-outline'}
            size={24}
            color={currentTheme.buttonPrimary}
          />
        </TouchableOpacity>
      </View>

      <View style={[styles.infoContainer, { backgroundColor: currentTheme.cardBackground }]}>
        <Text style={[styles.label, { color: currentTheme.textSecondary }]}>First Name</Text>
        <TextInput
          style={[
            styles.input,
            {
              color: currentTheme.textPrimary,
              backgroundColor: currentTheme.inputBackground,
              borderColor: currentTheme.border,
            },
          ]}
          value={firstName}
          onChangeText={setFirstName}
          editable={isEditing}
        />

        <Text style={[styles.label, { color: currentTheme.textSecondary }]}>Last Name</Text>
        <TextInput
          style={[
            styles.input,
            {
              color: currentTheme.textPrimary,
              backgroundColor: currentTheme.inputBackground,
              borderColor: currentTheme.border,
            },
          ]}
          value={lastName}
          onChangeText={setLastName}
          editable={isEditing}
        />

        <Text style={[styles.label, { color: currentTheme.textSecondary }]}>Email</Text>
        <TextInput
          style={[
            styles.input,
            {
              color: currentTheme.textPrimary,
              backgroundColor: currentTheme.inputBackground,
              borderColor: currentTheme.border,
            },
          ]}
          value={email}
          editable={false}
        />
      </View>

      {isEditing && (
        <TouchableOpacity
          style={[styles.saveButton, { backgroundColor: currentTheme.buttonPrimary }]}
          onPress={handleSave}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <Text style={styles.saveButtonText}>Save Changes</Text>
          )}
        </TouchableOpacity>
      )}

      <TouchableOpacity
        style={[styles.signOutButton, { backgroundColor: currentTheme.buttonSecondary }]}
        onPress={handleSignOut}
      >
        <Text style={styles.signOutButtonText}>Sign Out</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  editButton: {
    padding: 10,
  },
  infoContainer: {
    margin: 20,
    padding: 20,
    borderRadius: 12,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
  },
  input: {
    fontSize: 18,
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 15,
    marginBottom: 20,
  },
  saveButton: {
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 20,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  signOutButton: {
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 20,
  },
  signOutButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
