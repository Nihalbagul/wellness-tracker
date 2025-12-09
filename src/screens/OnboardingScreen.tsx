import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { useAuth } from '../context/AuthContext';
import { signUp, updateUserOnboarding } from '../services/authService';
import { useNavigation } from '@react-navigation/native';
import type { NavigationProp } from '@react-navigation/native';

export const OnboardingScreen: React.FC = () => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [goal, setGoal] = useState('');
  const [loading, setLoading] = useState(false);
  const { refreshUser } = useAuth();
  const navigation = useNavigation<NavigationProp<any>>();

  const handleNext = async () => {
    if (step === 1) {
      if (!name.trim()) return;
      setStep(2);
    } else if (step === 2) {
      if (!goal.trim()) return;
      setStep(3);
    } else if (step === 3) {
      // Sign up
      setLoading(true);
      try {
        await signUp(email, password, name);
        await updateUserOnboarding('', true); // Will be updated after auth
        await refreshUser();
        // Navigation will be handled by auth state change
      } catch (error: any) {
        alert(error.message || 'Failed to create account');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleSkip = () => {
    if (step < 3) {
      setStep(step + 1);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.content}>
            {step === 1 && (
              <>
                <Text style={styles.title}>Welcome to Wellness Tracker! 👋</Text>
                <Text style={styles.subtitle}>
                  Let's start your wellness journey together
                </Text>
                <Input
                  label="What's your name?"
                  value={name}
                  onChangeText={setName}
                  placeholder="Enter your name"
                />
              </>
            )}

            {step === 2 && (
              <>
                <Text style={styles.title}>What's your goal? 🎯</Text>
                <Text style={styles.subtitle}>
                  We'll help you track your progress
                </Text>
                <Input
                  label="Your wellness goal"
                  value={goal}
                  onChangeText={setGoal}
                  placeholder="e.g., Lose weight, Build muscle, Stay healthy"
                  multiline
                  numberOfLines={3}
                />
              </>
            )}

            {step === 3 && (
              <>
                <Text style={styles.title}>Create your account 🔐</Text>
                <Text style={styles.subtitle}>
                  Secure your data with a password
                </Text>
                <Input
                  label="Email"
                  value={email}
                  onChangeText={setEmail}
                  placeholder="your@email.com"
                  keyboardType="email-address"
                />
                <Input
                  label="Password"
                  value={password}
                  onChangeText={setPassword}
                  placeholder="At least 6 characters"
                  secureTextEntry
                />
              </>
            )}

            <View style={styles.buttonContainer}>
              <Button
                title={step === 3 ? 'Create Account' : 'Next'}
                onPress={handleNext}
                loading={loading}
                disabled={
                  (step === 1 && !name.trim()) ||
                  (step === 2 && !goal.trim()) ||
                  (step === 3 && (!email.trim() || !password.trim() || password.length < 6))
                }
              />
              {step < 3 && (
                <Button
                  title="Skip"
                  onPress={handleSkip}
                  variant="outline"
                  style={{ marginTop: 12 }}
                />
              )}
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 32,
    textAlign: 'center',
  },
  buttonContainer: {
    marginTop: 32,
  },
});

