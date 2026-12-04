import { Stack } from "expo-router";
import {View , Text, StyleSheet } from "react-native";


export default function RootLayout(){
    return(
        <Stack screenOptions={{headerShown:false}}>
          <Stack.Screen name="index"/>
          <Stack.Screen name="(tabs)"/>
        </Stack>
    )
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      alignItems:'center',
      justifyContent:'center'
    }
})