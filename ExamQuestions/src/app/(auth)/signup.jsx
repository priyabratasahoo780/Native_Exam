import {View, Text, StyleSheet, TextInput, Pressable, Alert } from "react-native";
import { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
 import { router } from "expo-router";
export default function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSignUp = async () => {

     if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      Alert.alert("Error", "All fields are required");
      return;
    }

     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      Alert.alert("Error", "Please enter a valid email");
      return;
    }

     if (password.length < 6) {
      Alert.alert("Error", "Password must be at least 6 characters");
      return;
    }


        if(password !== confirmPassword){
            Alert.alert("Error", "Passwords do not match");
          return;
        }
        try {
      await AsyncStorage.setItem("name", name.trim());

      await AsyncStorage.setItem("email", email.trim().toLowerCase());

      await AsyncStorage.setItem("password", password);
      Alert.alert("Success", "Registration successful!");
      router.replace("/(auth)/login");

    } catch (error) {
      Alert.alert("Error", "Something went wrong");
      console.log(error);

    }
  }
   return (
     <View style={styles.container}>
      <Text>Sign Up</Text>
      <Text>Name: </Text>
      <TextInput value={name} onChangeText={setName} style={styles.Input} placeholder='Enter name'/>
      <Text>Email: </Text>
      <TextInput value={email} onChangeText={setEmail} style={styles.Input} placeholder='Enter email'  keyboardType="email-address" autoCapitalize="none"/>
      <Text>Password: </Text>
      <TextInput value={password} onChangeText={setPassword} style={styles.Input} placeholder='Enter password' secureTextEntry/>
      <Text>Confirm Password: </Text>
      <TextInput value={confirmPassword} onChangeText={setConfirmPassword} style={styles.Input} placeholder='confirm Password'/>
      <Pressable style={styles.button} onPress={handleSignUp}>
        <Text>Sign Up</Text>
      </Pressable>
      <Pressable style={styles.button} onPress={()=>router.push("/(auth)/login")}>
        <Text>Login</Text>
      </Pressable>
     </View>
   )
}

const styles = StyleSheet.create({
    container:{
      borderWidth: 1,
      borderColor: 'black',
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      width: 400,
      height: 300
    },
    Input:{
      borderWidth: 1,
      borderColor: 'black',
      width: 200,
      height: 40
    },
    button:{
      backgroundColor: 'lightblue',
      padding: 10,
      margin: 10
    }
})
