import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';

const ConnectedAppCard = ({ appName, icon, dataPoints }) => (
  <View style={styles.appCard}>
    <View style={styles.appHeaderRow}>
      <View style={styles.appInfo}>
        <View style={styles.appIconContainer}>
          <Ionicons name={icon} size={22} color="#0B1C30" />
        </View>
        <Text style={styles.appName}>{appName}</Text>
      </View>
    </View>
    <View style={styles.dataBadges}>
      {dataPoints.map((dp, i) => (
        <View key={i} style={styles.dataBadge}>
          <Text style={styles.dataBadgeText}>{dp}</Text>
        </View>
      ))}
    </View>
  </View>
);

export default function DashboardScreen() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.scrollArea}>
        
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.vaultTitle}>Hushh Data Vault</Text>
            <Text style={styles.subtitle}>Manage your digital footprint</Text>
          </View>
          <View style={styles.profileCircle}>
            <Ionicons name="person" size={20} color="#334155" />
          </View>
        </View>

        {/* Action Button (The Demo Trigger) */}
        <View style={styles.actionSection}>
          <Text style={styles.sectionHeader}>Pending Authorizations</Text>
          <TouchableOpacity 
            style={styles.connectButton}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('DataRequest')}
          >
            <View style={styles.connectLeft}>
              <View style={styles.iconBox}>
                <Ionicons name="car-sport" size={24} color="#FFFFFF" />
              </View>
              <View>
                <Text style={styles.connectTitle}>Uber is requesting access</Text>
                <Text style={styles.connectSubtitle}>Profile, Location, Contacts</Text>
              </View>
            </View>
            <View style={styles.reviewPill}>
              <Text style={styles.reviewText}>Review Request</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Active Integrations */}
        <View style={styles.activeSection}>
          <Text style={styles.sectionHeader}>Active Integrations</Text>
          
          <ConnectedAppCard 
            appName="FitTrack Pro"
            icon="fitness-outline"
            dataPoints={['Location (Fuzzed)', 'Steps']}
          />

          <ConnectedAppCard 
            appName="Spotify"
            icon="musical-notes-outline"
            dataPoints={['Email (Alias)', 'Playlists']}
          />
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9FB', 
  },
  scrollArea: {
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
  },
  vaultTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#0B1C30',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: '#54647A',
    marginTop: 4,
  },
  profileCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionSection: {
    marginBottom: 40,
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0B1C30',
    marginBottom: 16,
  },
  connectButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    flexDirection: 'column',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 4,
    borderWidth: 2,
    borderColor: '#2563EB',
  },
  connectLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  connectTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0B1C30',
    marginBottom: 4,
  },
  connectSubtitle: {
    fontSize: 14,
    color: '#64748B',
  },
  reviewPill: {
    backgroundColor: '#2563EB',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    width: '100%',
  },
  reviewText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  activeSection: {
    marginBottom: 32,
  },
  appCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  appHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  appInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  appIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  appName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0B1C30',
  },
  dataBadges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  dataBadge: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  dataBadgeText: {
    fontSize: 13,
    color: '#475569',
    fontWeight: '500',
  }
});
