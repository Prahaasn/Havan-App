import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '../../navigation/types';
import { Button } from '../../components/common';
import Icon from '../../components/common/Icon';

type WelcomeScreenProps = {
  navigation: NativeStackNavigationProp<OnboardingStackParamList, 'Welcome'>;
};

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Logo */}
        <View style={styles.logoContainer}>
          <View style={styles.logoBackground}>
            <Text style={styles.logoText}>H</Text>
          </View>
          <Text style={styles.brandName}>Haven</Text>
          <Text style={styles.tagline}>Your Closet Optimizer</Text>
        </View>

        {/* Features */}
        <View style={styles.features}>
          <View style={styles.feature}>
            <Icon name="camera-outline" size={24} color="#007AFF" />
            <Text style={styles.featureText}>Scan & organize your clothes</Text>
          </View>
          <View style={styles.feature}>
            <Icon name="sparkles-outline" size={24} color="#007AFF" />
            <Text style={styles.featureText}>AI-powered outfit suggestions</Text>
          </View>
          <View style={styles.feature}>
            <Icon name="calendar-outline" size={24} color="#007AFF" />
            <Text style={styles.featureText}>Plan your week ahead</Text>
          </View>
        </View>

        {/* CTA Button */}
        <View style={styles.buttonContainer}>
          <Button
            title="Get Started"
            onPress={() => navigation.navigate('StyleSelection')}
            variant="primary"
            size="large"
            fullWidth
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'space-between',
    paddingVertical: 48,
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: 48,
  },
  logoBackground: {
    width: 100,
    height: 100,
    borderRadius: 24,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  logoText: {
    fontSize: 48,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  brandName: {
    fontSize: 36,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 8,
  },
  tagline: {
    fontSize: 17,
    color: '#6B6B7B',
  },
  features: {
    gap: 16,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F7',
    padding: 16,
    borderRadius: 12,
    gap: 12,
  },
  featureText: {
    fontSize: 16,
    color: '#000000',
    flex: 1,
  },
  buttonContainer: {
    marginTop: 24,
  },
});

export default WelcomeScreen;
