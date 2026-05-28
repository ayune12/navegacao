import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

// Importação das telas
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreens';
import SettingsScreen from '../screens/SettingsScreen';

const Stack = createStackNavigator();

export function StackRoutes() {
  return (
    <Stack.Navigator 
      initialRouteName="Home"
      screenOptions={{
        headerStyle: { backgroundColor: '#2196F3' },
        headerTintColor: '#fff',
        headerTitleAlign: 'center',
      }}
    >
      <Stack.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{ title: 'Início' }}
      />
      <Stack.Screen 
        name="Perfil" 
        component={ProfileScreen} 
        options={{ title: 'Meu Perfil' }}
      />
      <Stack.Screen 
        name="Configuracoes" 
        component={SettingsScreen} 
        options={{ title: 'Configurações' }}
      />
    </Stack.Navigator>
  );
}