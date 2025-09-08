import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

const SignupScreen: React.FC = () => {
  const [name, setName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false)

  const handleSignup = () => {
    if (name && phoneNumber && email && password){
      setSubmitted(true);
    }
    else{
      alert('please fill out the fields');
    }
  };
  const handleClear = () => {
    setName('')
    setPhoneNumber('');
    setEmail('');
    setPassword('')
    setSubmitted(false)
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create new account</Text>

      <TextInput
        placeholder="Full Name"
        value={name}
        onChangeText={(text: string) => setName(text)}
        style={styles.input}
      />

      <TextInput
        placeholder="Phone Number"
        value={phoneNumber}
        keyboardType="phone-pad"
        onChangeText={setPhoneNumber}
        style={styles.input}
      />

        <TextInput
        placeholder="E-mail Address"
        value={email}
        onChangeText={(text: string) => setEmail(text)}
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

      <Pressable style={styles.button} onPress={handleSignup}>
        <Text style={styles.buttonText}>Sign Up</Text>
      </Pressable>
      <Pressable style={[styles.button1, styles.clearButton]} onPress={handleClear}>
            <Text style={styles.buttonText}>Clear</Text>
      </Pressable>

      {submitted && (
              <View style={styles.output}>
                  <Text style={styles.outputTitle}>Submitted Information:</Text>
                  
                  <Text>Name: {name}</Text>
                  <Text>Phone Number: {phoneNumber}</Text>
                  <Text>Email: {email}</Text>
                  <Text>Password: {password}</Text>
                  
      
                </View>
            )}

    </View>
  );
};

export default SignupScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 32,
    textAlign: 'center',
    fontWeight: 'bold',
    padding: 30,
    color: '#393E46'
  },
  input: {
    height: 48,
    borderColor: '#ccc',
    borderWidth: 2,
    borderRadius: 50,
    marginBottom: 20,
    paddingHorizontal: 20,
    padding: 28,
  },
  button: {
    backgroundColor: '#b92ee4ff',
    paddingVertical: 14,
    borderRadius: 40,
    marginTop: 30,
    padding: 28
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
  },
  button1: {
    backgroundColor: '#da0b0bff',
    paddingVertical: 14,
    borderRadius: 50,
    marginTop: 30
  },
  clearButton: {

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