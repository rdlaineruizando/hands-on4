import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native';

const LoginScreen: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false)

  const handleLogIn = () => {
    if (email && password){
      setSubmitted(true);
    }
    else{
      alert('please fill out the fields');
    }
  };
  const handleClear = () => {
    setEmail('');
    setPassword('');
    setSubmitted(false);
  }
 
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign In</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        keyboardType="email-address"
      />

      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        secureTextEntry
      />

      <Pressable style={styles.button} onPress={handleLogIn}>
        <Text style={styles.buttonText}>Login</Text>
      </Pressable>

      <Text style = {styles.txt}>OR</Text>

      <Pressable style={styles.button1} onPress={handleLogIn}>
        <Text style={styles.buttonText}>Login with Facebook</Text>
      </Pressable>





      <Pressable style={[styles.button2]} onPress={handleClear}>
            <Text style={styles.buttonText}>Clear</Text>
      </Pressable>
      {submitted && (
        <View style={styles.output}>
            <Text style={styles.outputTitle}>Submitted Information:</Text>
            <Text>Email: {email}</Text>
            <Text>Password: {password}</Text>
            

          </View>
      )}
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
    paddingBottom: 150,
  },
  title: {
    textAlign:'center',
    fontSize: 32,
    paddingTop:30,
    marginBottom: 10,
    fontWeight: 'bold',
    paddingBottom: 40,
    color: '#000000ff'
  },
  input: {
    height: 48,
    borderColor: '#ccc',
    borderWidth: 2,
    borderRadius: 50,
    marginBottom: 10,
    paddingHorizontal: 12,
    fontSize: 15,
  },
  button: {
    backgroundColor: '#b92ee4ff',
    paddingVertical: 14,
    borderRadius: 30,
    marginTop: 30
  },
  button2: {
    backgroundColor: '#da0b0bff',
    paddingVertical: 14,
    borderRadius: 30,
    marginTop: 30
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
  },
  txt: {
    textAlign: 'center',
    padding: 10,
    fontSize: 17,
  },
  button1:{
    backgroundColor: '#0752ddff',
    paddingVertical: 14,
     borderRadius: 30,
  },
  output: {
    backgroundColor: '#f1f1f1',
    padding: 15,
    borderRadius: 8,
    margin:20
  },
  outputTitle: {
    fontWeight: 'bold',
    marginBottom: 5,
  },
});