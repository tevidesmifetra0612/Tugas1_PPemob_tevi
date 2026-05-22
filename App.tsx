import React, { useState } from 'react';
import { View, StyleSheet, Alert, Text, SafeAreaView, Image, ScrollView } from 'react-native';
import Card from './src/Card';
import CustomButton from './src/CustomButton';
import CustomInput from './src/CustomInput';

export default function App() {
  const [nama, setNama] = useState('');
  const [password, setPassword] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Container Logo Bulat */}
        <View style={styles.logoContainer}>
          <Image 
            source={require('./assets/logopd.png')} 
            style={styles.logo} 
          />
        </View>

        <Text style={styles.title}>Kelatnas Perisai Diri Kuansing</Text>

        <Card>
          <CustomInput 
            label="Nama Pesilat" 
            placeholder="Masukkan nama" 
            value={nama} 
            onChangeText={setNama} 
          />
          <CustomInput 
            label="Password" 
            placeholder="Masukkan password" 
            value={password} 
            onChangeText={setPassword} 
            secureTextEntry 
          />

          {/* Login & Register di Kanan */}
          <View style={styles.rightAlignContainer}>
            <CustomButton 
              title="Login" 
              onPress={() => Alert.alert('Login', `Selamat datang ${nama}`)} 
              variant="primary" 
            />
            <CustomButton 
              title="Register" 
              variant="secondary" 
              onPress={() => Alert.alert('Register')} 
            />
          </View>

          {/* Logout di Kiri */}
          <View style={styles.leftAlignContainer}>
            <CustomButton 
              title="Logout" 
              variant="danger" 
              onPress={() => Alert.alert('Keluar')} 
            />
          </View>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#ffffff' 
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 15,
  },
  logo: {
    width: 120,
    height: 120,
    borderRadius: 60, // Membuat bingkai menjadi bulat sempurna
    borderWidth: 3,
    borderColor: '#aa2828', // Warna bingkai merah
    resizeMode: 'cover',
  },
  title: { 
    fontSize: 28, 
    fontWeight: 'bold', 
    marginBottom: 20, 
    textAlign: 'center', 
    color: '#aa2828' 
  },
  rightAlignContainer: { 
    alignItems: 'flex-end', 
    marginBottom: 10 
  },
  leftAlignContainer: { 
    alignItems: 'flex-start', 
    marginTop: 10, 
    width: '100%' 
  },
});