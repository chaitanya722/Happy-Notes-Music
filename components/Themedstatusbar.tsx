import { StatusBar, StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'

export default function Themedstatusbar({lightColor , darkColor}) {
    
        const colorScheme = useColorScheme();
  return (
         <StatusBar 
                            barStyle={colorScheme === 'light' ? 'dark-content' : 'light-content'} 
                            backgroundColor={colorScheme === 'light' ? lightColor : darkColor} 
                          />
  )
}

