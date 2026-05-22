import React from 'react';
import { TextInput, StyleSheet, View, Text } from 'react-native';

const CustomInput = ({ label, placeholder, value, onChangeText, secureTextEntry }: any) => (
  <View style={styles.container}>
    {label && <Text style={styles.label}>{label}</Text>}
    <TextInput style={styles.input} placeholder={placeholder} value={value} onChangeText={onChangeText} secureTextEntry={secureTextEntry} />
  </View>
);

const styles = StyleSheet.create({
  container: { marginBottom: 15 },
  label: { marginBottom: 5,
    fontWeight: 'bold', 
    color: '#000' },
  input: { backgroundColor: '#fff', borderWidth: 2, borderColor: '#7f0808', padding: 12, borderRadius: 10 },
});

export default CustomInput;