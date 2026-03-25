import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Switch, ScrollView, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { evaluateAppRequest } from '../services/MockApi';

const ToggleCard = ({ title, status, description, isEnabled, onToggle, isRed }) => (
  <View style={styles.cardContainer}>
    <View style={styles.cardHeader}>
      <Text style={styles.cardTitle}>{title}</Text>
      
      <Switch 
        trackColor={{ false: '#E0E3E5', true: '#2563EB' }}
        thumbColor={'#FFFFFF'}
        ios_backgroundColor="#E0E3E5"
        value={isEnabled}
        onValueChange={onToggle}
      />
    </View>
    <View style={styles.statusRow}>
      <View style={[styles.statusDot, { backgroundColor: isRed ? '#EF4444' : '#10B981' }]} />
      <Text style={[styles.statusText, { color: isRed ? '#EF4444' : '#10B981' }]}>
        {status}
      </Text>
    </View>
    <Text style={styles.cardDescription}>{description}</Text>
  </View>
);

const ModeSwitch = ({ activeMode, setMode, isLoading }) => (
  <View style={styles.modeContainer}>
    {['Strict', 'Balanced', 'Open'].map((m) => (
      <TouchableOpacity 
        key={m} 
        style={[styles.modeButton, activeMode === m && styles.modeButtonActive, isLoading && styles.modeButtonDisabled]}
        onPress={() => !isLoading && setMode(m)}
        activeOpacity={0.7}
      >
        <Text style={[styles.modeText, activeMode === m && styles.modeTextActive]}>
          {m}
        </Text>
      </TouchableOpacity>
    ))}
  </View>
);

export default function AINegotiationScreen() {
  const navigation = useNavigation();
  const [mode, setMode] = useState('Balanced');
  const [isLoading, setIsLoading] = useState(true);
  const [policy, setPolicy] = useState(null);

  // Local interactive toggle states
  const [emailEnabled, setEmailEnabled] = useState(true);
  const [locationEnabled, setLocationEnabled] = useState(false);
  const [historyEnabled, setHistoryEnabled] = useState(false);

  useEffect(() => {
    let isMounted = true;
    if (mode === 'Custom') return; // Do not fetch from API on custom mode
    
    setIsLoading(true);

    evaluateAppRequest('Uber', mode).then((response) => {
      if (isMounted) {
        setPolicy(response);
        setEmailEnabled(response.email.allowed);
        setLocationEnabled(response.location.allowed);
        setHistoryEnabled(response.history.allowed);
        setIsLoading(false);
      }
    });

    return () => { isMounted = false; };
  }, [mode]);

  const handleManualToggle = (setter) => (val) => {
    setMode('Custom'); // Switch to custom mode to detach from strict/balanced/open
    setter(val);
  };

  const handleApply = () => {
    navigation.navigate('Confirmation', { mode });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        <View style={styles.headerContainer}>
          <View style={styles.titleRow}>
            <Text style={styles.header}>Smart Consent Review</Text>
            <Ionicons name="sparkles" size={24} color="#2563EB" />
          </View>
          <Text style={styles.subtitle}>
            Select a privacy persona. Hushh AI will re-negotiate the request in real-time.
          </Text>
        </View>

        <ModeSwitch activeMode={mode} setMode={setMode} isLoading={isLoading} />

        {isLoading || !policy ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#2563EB" />
            <Text style={styles.loadingText}>Hushh AI is analyzing the request...</Text>
          </View>
        ) : (
          <>
            <View style={styles.cardsWrapper}>
              <ToggleCard 
                title="Profile & Identity"
                status={policy.email.statusText}
                description="App requires identity for rider safety. Risk algorithm analyzed."
                isEnabled={emailEnabled}
                onToggle={handleManualToggle(setEmailEnabled)}
                isRed={!emailEnabled}
              />
              
              <ToggleCard 
                title="Live GPS Location"
                status={policy.location.statusText}
                description="Analyzed against app category (Transportation). Core function flagged."
                isEnabled={locationEnabled}
                onToggle={handleManualToggle(setLocationEnabled)}
                isRed={!locationEnabled}
              />

              <ToggleCard 
                title="Contacts & Address Book"
                status={policy.history.statusText}
                description="Social network scraping risk analyzed. Highly invasive."
                isEnabled={historyEnabled}
                onToggle={handleManualToggle(setHistoryEnabled)}
                isRed={!historyEnabled}
              />
            </View>

            {/* AI Rationale Box */}
            <View style={styles.aiRationaleBox}>
              <View style={styles.aiGradientBorder}>
                <View style={styles.aiContent}>
                  <View style={styles.aiHeader}>
                    <Ionicons name="shield-half" size={20} color="#7C3AED" />
                    <Text style={styles.aiTitle}>Hushh AI Guardian Active</Text>
                  </View>
                  <Text style={styles.aiText}>
                    {policy.aiRationale}
                  </Text>
                </View>
              </View>
            </View>
          </>
        )}

      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={[styles.primaryButton, isLoading && { backgroundColor: '#A7F3D0' }]}
          activeOpacity={0.8}
          onPress={handleApply}
          disabled={isLoading}
        >
          <Text style={styles.buttonText}>Approve Smart Policy</Text>
          <Ionicons name="checkmark-circle" size={20} color="#FFFFFF" style={styles.buttonIcon} />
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
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 20,
    flexGrow: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
    minHeight: 300,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#54647A',
    fontWeight: '500',
  },
  headerContainer: {
    marginBottom: 32,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  header: {
    fontSize: 26,
    fontWeight: '600',
    color: '#0B1C30',
    letterSpacing: -0.5,
    marginRight: 8,
  },
  subtitle: {
    fontSize: 15,
    color: '#54647A',
    lineHeight: 22,
    fontWeight: '400',
  },
  modeContainer: {
    flexDirection: 'row',
    backgroundColor: '#E0E3E5',
    borderRadius: 12,
    padding: 4,
    marginBottom: 32,
  },
  modeButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  modeButtonActive: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  modeButtonDisabled: {
    opacity: 0.7,
  },
  modeText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#54647A',
  },
  modeTextActive: {
    color: '#0B1C30',
    fontWeight: '600',
  },
  cardsWrapper: {
    gap: 16,
    marginBottom: 32,
  },
  cardContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 16,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#191C1E',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    fontSize: 13,
    fontWeight: '600',
  },
  cardDescription: {
    fontSize: 14,
    color: '#54647A',
    lineHeight: 20,
  },
  aiRationaleBox: {
    marginBottom: 20,
  },
  aiGradientBorder: {
    padding: 2,
    borderRadius: 16,
    backgroundColor: '#ECE9FE', 
  },
  aiContent: {
    backgroundColor: '#FAFAFF',
    borderRadius: 14,
    padding: 20,
  },
  aiHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  aiTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#7C3AED',
    marginLeft: 8,
  },
  aiText: {
    fontSize: 15,
    color: '#434655',
    lineHeight: 22,
  },
  footer: {
    padding: 24,
    paddingBottom: 40,
    backgroundColor: '#F7F9FB',
  },
  primaryButton: {
    backgroundColor: '#10B981', 
    borderRadius: 12,
    height: 56,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#10B981',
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
