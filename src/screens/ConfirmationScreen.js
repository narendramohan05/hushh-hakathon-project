import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';

export default function ConfirmationScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { mode } = route.params || { mode: 'Balanced' };
  
  // Animation value
  const scaleAnim = new Animated.Value(0);

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      tension: 50,
      friction: 6,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Animated.View style={[styles.checkCircle, { transform: [{ scale: scaleAnim }] }]}>
          <Ionicons name="checkmark-sharp" size={64} color="#FFFFFF" />
        </Animated.View>
        
        <Text style={styles.header}>Access Customized &amp; Granted</Text>
        <Text style={styles.subtitle}>
          Your Smart Consent policy has been applied smoothly to the requesting app.
        </Text>
        
        <View style={styles.summaryBox}>
          <View style={styles.summaryItem}>
            <Ionicons name="mail" size={20} color="#10B981" />
            <Text style={styles.summaryText}>1 Shared</Text>
          </View>
          <View style={styles.summaryItem}>
            <Ionicons name="time" size={20} color="#F59E0B" />
            <Text style={styles.summaryText}>1 Limited</Text>
          </View>
          <View style={styles.summaryItem}>
            <Ionicons name="location" size={20} color="#EF4444" />
            <Text style={styles.summaryText}>1 Blocked</Text>
          </View>
        </View>

      </View>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.primaryButton}
          activeOpacity={0.8}
          onPress={() => navigation.navigate('Dashboard')}
        >
          <Text style={styles.buttonText}>Return to App</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  checkCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.3,
    shadowRadius: 24,
    elevation: 8,
  },
  header: {
    fontSize: 26,
    fontWeight: '700',
    color: '#0B1C30',
    textAlign: 'center',
    marginBottom: 16,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: '#54647A',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 40,
  },
  summaryBox: {
    flexDirection: 'row',
    backgroundColor: '#F7F9FB',
    borderRadius: 16,
    padding: 20,
    width: '100%',
    justifyContent: 'space-between',
  },
  summaryItem: {
    alignItems: 'center',
  },
  summaryText: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: '600',
    color: '#191C1E',
  },
  footer: {
    padding: 24,
    paddingBottom: 40,
  },
  primaryButton: {
    backgroundColor: '#2563EB',
    borderRadius: 12,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  }
});
