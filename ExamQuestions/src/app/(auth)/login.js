import {View, Text, StyleSheet, TextInput, Pressable, Alert } from 'react-native';
import { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from "expo-router";
export default function login(){
   
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

  const handleLogin = async () => {
       if(!email.trim() || !password){
        Alert.alert("Error", "All fileds are required");
        return;
       }

       try{
         const storedEmail = await AsyncStorage.getItem("email");
         const storedPassword = await AsyncStorage.getItem("password");

         if(!storedEmail || !storedPassword){
          Alert.alert("error", "Please signup first");
          return;
         }
         if(email.trim().toLowerCase() === storedEmail && password === storedPassword){
            await AsyncStorage.setItem("isLoggedIn", "true");
            router.replace("/(tabs)/home");
         }else{
          Alert.alert("error", "Invalid email or password");
         }
       } catch(error){
        Alert.alert("Error", "something went wrong");
        console.log(error);
       }
  }
  return (
    <View style={styles.container}>
    <Text> Login Page </Text>
        <Text>Email:</Text>
            <TextInput value={email} onChangeText={setEmail} style={styles.input} placeholder="Enter email" keyboardType="email-address" autoCapitalize="none"/>
            <Text>Password:</Text>
            <TextInput value={password} onChangeText={setPassword} style={styles.input} placeholder="Enter password" secureTextEntry />
      <Pressable style={styles.button} onPress={handleLogin}>
        <Text>Login page</Text>
      </Pressable>
      
       <Pressable onPress={() => router.replace("/signup")}>
        <Text style={styles.link}> Don't have an account? Sign Up </Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
   container: {
    flex: 1,
    justifyContent: "center",
    padding: 25
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 25,
    textAlign: "center"
  },

  input: {
    borderWidth: 1,
    borderColor: "gray",
    padding: 12,
    marginTop: 8,
    marginBottom: 18,
    borderRadius: 8
  },

  button: {
    backgroundColor: "lightblue",
    padding: 15,
    borderRadius: 8,
    alignItems: "center"
  },

  buttonText: {
    fontWeight: "bold",
    fontSize: 16
  },

  link: {
    color: "blue",
    textAlign: "center",
    marginTop: 20
  }
})