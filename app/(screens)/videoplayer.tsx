import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import VideoPlayer from '../../components/Video'
import { useLocalSearchParams } from 'expo-router';

export default function videoplayer() {
    const { videoId , title , duration } = useLocalSearchParams();

  return (

   
      <VideoPlayer videoId={videoId} metadata={{
        title: title,
        description: "Learn the fundamentals of React Native development including components, styling, and navigation. This comprehensive introduction will give you the foundation you need to start building mobile applications.",
        duration: duration,
        instructor: "abhisekh mittal",
        progress: 0
      }}
      />
    
  )
}

const styles = StyleSheet.create({})