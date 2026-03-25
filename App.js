import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DashboardScreen from './src/screens/DashboardScreen';
import DataRequestScreen from './src/screens/DataRequestScreen';
import AINegotiationScreen from './src/screens/AINegotiationScreen';
import ConfirmationScreen from './src/screens/ConfirmationScreen';
import { StatusBar } from 'expo-status-bar';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Stack.Navigator 
        initialRouteName="Dashboard"
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#F8FAFC' }
        }}
      >
        <Stack.Screen name="Dashboard" component={DashboardScreen} />
        <Stack.Screen name="DataRequest" component={DataRequestScreen} />
        <Stack.Screen name="AINegotiation" component={AINegotiationScreen} />
        <Stack.Screen 
          name="Confirmation" 
          component={ConfirmationScreen} 
          options={{ gestureEnabled: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
