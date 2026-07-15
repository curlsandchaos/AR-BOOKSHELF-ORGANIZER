import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ActivityIndicator, KeyboardAvoidingView, Platform,
} from 'react-native';
import { useAuthStore } from '../store/authStore';

export default function RegisterScreen({ navigation }: any) {
  const { register, loading, error } = useAuthStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Text style={styles.logo}>AR/SHELF</Text>
      <Text style={styles.tagline}>Create your account</Text>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <TextInput style={styles.input} placeholder="Full Name" placeholderTextColor="#555" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#555" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
      <TextInput style={styles.input} placeholder="Password (min 6 chars)" placeholderTextColor="#555" value={password} onChangeText={setPassword} secureTextEntry />

      <TouchableOpacity style={styles.btn} onPress={() => register(name, email, password)} disabled={loading}>
        {loading ? <ActivityIndicator color="#0d0d0d" /> : <Text style={styles.btnText}>CREATE ACCOUNT</Text>}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={styles.link}>Already have an account? <Text style={styles.linkHighlight}>Log in</Text></Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0d0d0d', justifyContent: 'center', padding: 32 },
  logo:      { color: '#00e5ff', fontFamily: 'monospace', fontSize: 28, fontWeight: '700', letterSpacing: 4, marginBottom: 4 },
  tagline:   { color: '#555', fontSize: 14, marginBottom: 40 },
  error:     { color: '#ff4d6d', fontSize: 13, marginBottom: 12 },
  input:     { backgroundColor: '#1a1a2e', color: '#f7f4ef', borderRadius: 8, paddingHorizontal: 16, paddingVertical: 14, fontSize: 15, marginBottom: 14 },
  btn:       { backgroundColor: '#00e5ff', borderRadius: 8, paddingVertical: 16, alignItems: 'center', marginBottom: 20 },
  btnText:   { color: '#0d0d0d', fontWeight: '800', fontSize: 14, letterSpacing: 2 },
  link:      { color: '#555', textAlign: 'center', fontSize: 13 },
  linkHighlight: { color: '#00e5ff' },
});
