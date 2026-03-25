import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const DataItem = ({ icon, title, description }) => (
  <View style={styles.dataItem}>
    <View style={styles.iconContainer}>
      <Ionicons name={icon} size={24} color="#0B1C30" />
    </View>
    <View style={styles.textContainer}>
      <Text style={styles.itemTitle}>{title}</Text>
      <Text style={styles.itemDescription}>{description}</Text>
    </View>
  </View>
);

export default function DataRequestScreen() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.headerContainer}>
          <View style={styles.brandCircle}>
            <Ionicons name="car-sport" size={32} color="#FFFFFF" />
          </View>
          <Text style={styles.header}>Uber wants to connect</Text>
          <Text style={styles.subtitle}>
            This app is requesting access to your data. Nothing is shared until you approve.
          </Text>
        </View>

        <View style={styles.cardContainer}>
          <Text style={styles.cardHeader}>Requested Information</Text>
          <DataItem 
            icon="person-circle-outline" 
            title="Profile & Identity" 
            description="Used for rider verification and receipts" 
          />
          <View style={styles.divider} />
          <DataItem 
            icon="location-outline" 
            title="Live GPS Location" 
            description="Used to route drivers and track rides" 
          />
          <View style={styles.divider} />
          <DataItem 
            icon="people-outline" 
            title="Contacts & Address Book" 
            description="Used to 'split fares' and invite friends" 
          />
        </View>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.primaryButton}
          activeOpacity={0.8}
          onPress={() => navigation.navigate('AINegotiation')}
        >
          <Text style={styles.buttonText}>Review &amp; Negotiate</Text>
          <Ionicons name="shield-checkmark" size={20} color="#FFFFFF" style={styles.buttonIcon} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9FB',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
  },
  headerContainer: {
    marginBottom: 40,
  },
  brandCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#000000', // Uber Black
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 4,
  },
  header: {
    fontSize: 28,
    fontWeight: '600',
    color: '#0B1C30',
    marginBottom: 12,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: '#54647A',
    lineHeight: 24,
    fontWeight: '400',
  },
  cardContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 2,
  },
  cardHeader: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0B1C30',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 24,
  },
  dataItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F2F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#191C1E',
    marginBottom: 4,
  },
  itemDescription: {
    fontSize: 14,
    color: '#54647A',
    fontWeight: '400',
  },
  divider: {
    height: 1,
    backgroundColor: '#F2F4F6',
    marginVertical: 16,
    marginLeft: 64,
  },
  footer: {
    padding: 24,
    paddingBottom: 40,
    backgroundColor: '#F7F9FB',
  },
  primaryButton: {
    backgroundColor: '#2563EB',
    borderRadius: 12,
    height: 56,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 4,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    marginRight: 8,
  },
  buttonIcon: {
    marginLeft: 4,
  }
});
