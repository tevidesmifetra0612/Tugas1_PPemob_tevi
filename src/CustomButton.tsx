import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

const CustomButton = ({ title, onPress, variant = 'primary' }: any) => {
  // Ubah warna 'secondary' menjadi biru (misal: '#3498db')
  const bgColor = variant === 'secondary' ? '#3498db' : variant === 'danger' ? '#e74c3c' : '#FFD700';
  
  return (
    <TouchableOpacity onPress={onPress} style={[styles.container, { backgroundColor: bgColor }]}>
      <Text style={[styles.text, { color: variant === 'primary' ? '#000' : '#FFF' }]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: { paddingVertical: 12, 
    paddingHorizontal: 20, 
    borderRadius: 10, 
    marginVertical: 5, 
    borderWidth: 1, 
    borderColor: '#000' },
  text: { fontSize: 16, 
    fontWeight: 'bold' },
});

export default CustomButton;