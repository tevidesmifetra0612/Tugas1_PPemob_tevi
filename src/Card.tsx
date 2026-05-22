import React from 'react';
import { View, StyleSheet } from 'react-native';

const Card = ({ children }: { children: React.ReactNode }) => (
  <View style={styles.card}>{children}</View>
);

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', padding: 20, borderRadius: 14, borderWidth: 2, borderColor: '#7f0808', elevation: 8 },
});

export default Card;