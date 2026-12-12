import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, TextInput, Alert, ActivityIndicator } from 'react-native';
import { SERVER_URL } from '../socket';

export default function RegisterScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!username.trim() || !password.trim()) {
      Alert.alert('Error', 'Please provide both username and password.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${SERVER_URL}/api/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), password })
      });

      const data = await response.json();
      setLoading(false);

      if (response.ok && data.success) {
        Alert.alert('Account Created!', 'You can now log in.');
        navigation.navigate('login');
      } else {
        Alert.alert('Registration Failed', data.message || 'Unable to register.');
      }
    } catch (error) {
      setLoading(false);
      Alert.alert('Network Error', `Cannot connect to ${SERVER_URL}. Is your server running?`);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titleText}>CREATE ACCOUNT</Text>

      <TextInput
        style={styles.input}
        placeholder="Choose Username"
        placeholderTextColor="#A99BBF"
        autoCapitalize="none"
        value={username}
        onChangeText={setUsername}
      />
      <TextInput
        style={styles.input}
        placeholder="Choose Password"
        placeholderTextColor="#A99BBF"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.primaryButton} onPress={handleRegister} disabled={loading}>
        {loading ? <ActivityIndicator color="#171522" /> : <Text style={styles.buttonText}>REGISTER ACCOUNT</Text>}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('login')}>
        <Text style={styles.linkText}>Already have an account? Login</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('home')} style={{ marginTop: 12 }}>
        <Text style={styles.linkText}>← Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#171522', justifyContent: 'center', alignItems: 'center', padding: 24 },
  titleText: { fontSize: 27, fontWeight: '900', color: '#E3AD48', marginBottom: 30, textAlign: 'center', letterSpacing: 2 },
  input: { width: '88%', backgroundColor: '#29204B', color: '#F6EBD7', paddingVertical: 15, paddingHorizontal: 16, borderRadius: 12, borderWidth: 1, borderColor: '#493B70', marginBottom: 15, fontSize: 16 },
  primaryButton: { backgroundColor: '#E3AD48', paddingVertical: 16, paddingHorizontal: 30, borderRadius: 12, marginTop: 8, marginBottom: 12, width: '88%', alignItems: 'center', elevation: 7, shadowColor: '#E3AD48', shadowOpacity: 0.22, shadowRadius: 10 },
  buttonText: { color: '#171522', fontSize: 14, fontWeight: '900', letterSpacing: 1 },
  linkText: { color: '#E3AD48', marginTop: 15, fontSize: 14, fontWeight: '700' }
});
