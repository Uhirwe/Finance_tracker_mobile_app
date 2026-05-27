import React from 'react';
import { StyleSheet, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Text } from 'react-native-paper';
import { COMPANY_NAME } from '../../constants/config';
import { spacing } from '../../styles/spacing';

export const LoginHeader: React.FC = () => (
  <View style={styles.header}>
    <MaterialCommunityIcons name="shield-account" size={56} color="#FFFFFF" />
    <Text style={styles.brand}>ABCD Finance</Text>
    <Text style={styles.company}>{COMPANY_NAME}</Text>
  </View>
);

const styles = StyleSheet.create({
  header: { alignItems: 'center', marginBottom: spacing.xl },
  brand: { fontSize: 26, fontWeight: '800', color: '#FFFFFF', marginTop: 12 },
  company: { fontSize: 14, color: 'rgba(255,255,255,0.75)', marginTop: 4 },
});
