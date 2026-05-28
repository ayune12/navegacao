import React from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';

export default function HomeScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏠 Tela Home</Text>
      
      <View style={styles.buttonContainer}>
        <Button 
          title="Ir para Perfil" 
          onPress={() => navigation.navigate('Perfil')} 
        />
        <Button 
          title="Ir para Configurações" 
          onPress={() => navigation.navigate('Configuracoes')} 
          color="#6200ee"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  buttonContainer: {
    gap: 10,
    width: '80%',
  },
});