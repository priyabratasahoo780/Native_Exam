import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import Signup from './(auth)/signup'

export default function index() {
  return (
    <View style={styles.container}>
      <Text>Welcome user</Text>
      <Signup />
    </View>
  )
}


const styles = StyleSheet.create({
     container:{
      flex:2,
      alignItems:'center',
      justifyContent:'center'
     }
})

