import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, TextInput, TouchableOpacity, StatusBar } from 'react-native';
import { BlurView } from 'expo-blur';

export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Email dan Password tidak boleh kosong!');
      return;
    }
    if (!email.includes('@')) {
      Alert.alert('Error', 'Format email tidak valid!');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Error', 'Password minimal 6 karakter!');
      return;
    }
    navigation.replace('Main');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3F4F1" />
      
      {/* Ornamen Background untuk memunculkan efek Glass/Kaca */}
      <View style={styles.circleTopRight} />
      <View style={styles.circleBottomLeft} />

      {/* Glass Card Container */}
      <BlurView intensity={70} tint="light" style={styles.glassCard}>
        <View style={styles.headerContainer}>
          <Text style={styles.title}>KampusMarket</Text>
          <Text style={styles.subtitle}>Jual Beli Barang Bekas Mahasiswa</Text>
        </View>
        
        <View style={styles.formContainer}>
          <TextInput 
            style={styles.input}
            placeholder="Email Mahasiswa" 
            placeholderTextColor="#7A8B80"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          
          <TextInput 
            style={styles.input}
            placeholder="Password" 
            placeholderTextColor="#7A8B80"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={true}
          />
          
          <TouchableOpacity 
            style={styles.button} 
            onPress={handleLogin} 
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Masuk</Text>
          </TouchableOpacity>
        </View>
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F3F4F1', // Putih tulang / Off-white sesuai gambar
  },
  // Ornamen dekorasi di background
  circleTopRight: {
    position: 'absolute',
    top: -50,
    right: -50,
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: '#95B09E', // Hijau muda pucat
    opacity: 0.4,
  },
  circleBottomLeft: {
    position: 'absolute',
    bottom: -50,
    left: -50,
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: '#435C4E', // Hijau dingin (Cool Green) dari gambar
    opacity: 0.2,
  },
  // Efek Glassmorphism
  glassCard: {
    width: '85%',
    padding: 30,
    borderRadius: 25,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.6)', // Border putih tipis efek pinggiran kaca
    backgroundColor: 'rgba(255, 255, 255, 0.3)', // Transparansi kaca
  },
  headerContainer: {
    marginBottom: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: '#435C4E', // Hijau dingin gelap
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 13,
    color: '#5C7466',
    marginTop: 5,
    textAlign: 'center',
  },
  formContainer: {
    width: '100%',
  },
  input: {
    width: '100%',
    height: 55,
    backgroundColor: 'rgba(255, 255, 255, 0.7)', // Input sedikit lebih solid dari kaca
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 15,
    paddingHorizontal: 20,
    marginBottom: 16,
    color: '#2D3E35',
    fontSize: 15,
  },
  button: {
    width: '100%',
    height: 55,
    backgroundColor: '#435C4E', // Tombol Hijau Dingin Solid
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 15,
    marginTop: 10,
    shadowColor: '#435C4E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});