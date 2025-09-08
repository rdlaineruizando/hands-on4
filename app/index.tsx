import { Link } from "expo-router";
import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View
} from "react-native";

export default function Index() {
      const [name, setName] = useState('');


  return (
    <View style={styles.container}>


      <Text style= {styles.txt} >Say Hello to your new app</Text>
      <Pressable style={styles.logInBtn}>
              <Link href="/login" style={styles.loginbtntext}> Login </Link>
            </Pressable>

           <Text style= {styles.txt1} >or</Text>

      <Pressable style = {styles.signupBtn}>
      <Link href="/signup" style = {styles.signupTxt}>Signup</Link>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    paddingTop: 150,
    backgroundColor: 'white'
  },
  logInBtn: {
  backgroundColor: '#b92ee4ff',
  paddingVertical: 14,
  borderRadius: 30,
  padding: 100,
  marginBottom: 15,
  borderWidth: 2,
  },
  loginbtntext:{
    color: "white",
    fontSize: 20,
  },
  txt:{
    color:'#b92ee4ff',
    fontSize: 30,
    paddingBottom: 100,
    fontFamily: 'Arial',
  },
  txt1:{
    color:'#000000ff',
    fontSize: 20,
    paddingBottom: 20,
    fontFamily: 'Arial',
  },
  signupBtn:{
  backgroundColor: '#b92ee4ff',
  paddingVertical: 14,
  borderRadius: 30,
  padding: 100,
  borderWidth: 2,
  },
  signupTxt: {
    color: "white",
    fontSize: 18,
  }
})