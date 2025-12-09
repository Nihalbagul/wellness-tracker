import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { useAuth } from '../context/AuthContext';
import { saveCheckIn, getTodayCheckIn } from '../services/checkInService';
import { getTodayString } from '../utils/dateUtils';
import { DailyCheckIn } from '../types';
import { useNavigation } from '@react-navigation/native';
import type { NavigationProp } from '@react-navigation/native';

const moods = [
  { label: 'Great! 😊', value: 'great' as const },
  { label: 'Good 👍', value: 'good' as const },
  { label: 'Okay 😐', value: 'okay' as const },
  { label: 'Tired 😴', value: 'tired' as const },
  { label: 'Stressed 😰', value: 'stressed' as const },
];

export const CheckInScreen: React.FC = () => {
  const { user } = useAuth();
  const [mood, setMood] = useState<DailyCheckIn['mood']>('good');
  const [energyLevel, setEnergyLevel] = useState(5);
  const [sleepHours, setSleepHours] = useState('8');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [existingCheckIn, setExistingCheckIn] = useState<DailyCheckIn | null>(null);
  const navigation = useNavigation<NavigationProp<any>>();

  useEffect(() => {
    loadTodayCheckIn();
  }, [user]);

  const loadTodayCheckIn = async () => {
    if (!user?.id) return;
    try {
      const checkIn = await getTodayCheckIn(user.id);
      if (checkIn) {
        setExistingCheckIn(checkIn);
        setMood(checkIn.mood);
        setEnergyLevel(checkIn.energyLevel);
        setSleepHours(checkIn.sleepHours.toString());
        setNotes(checkIn.notes || '');
      }
    } catch (error) {
      console.error('Error loading check-in:', error);
    }
  };

  const handleSubmit = async () => {
    if (!user?.id) return;

    setLoading(true);
    try {
      await saveCheckIn({
        userId: user.id,
        date: getTodayString(),
        mood,
        energyLevel,
        sleepHours: parseFloat(sleepHours) || 0,
        notes: notes.trim() || undefined,
      });
      alert('Check-in saved successfully!');
      navigation.goBack();
    } catch (error: any) {
      alert(error.message || 'Failed to save check-in');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <Text style={styles.title}>Daily Check-in</Text>
        <Text style={styles.subtitle}>How are you feeling today?</Text>

        <Card>
          <Text style={styles.sectionTitle}>Mood</Text>
          <View style={styles.moodContainer}>
            {moods.map((m) => (
              <TouchableOpacity
                key={m.value}
                style={[
                  styles.moodButton,
                  mood === m.value && styles.moodButtonActive,
                ]}
                onPress={() => setMood(m.value)}
              >
                <Text
                  style={[
                    styles.moodText,
                    mood === m.value && styles.moodTextActive,
                  ]}
                >
                  {m.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Card>

        <Card>
          <Text style={styles.sectionTitle}>Energy Level: {energyLevel}/10</Text>
          <View style={styles.energyContainer}>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((level) => (
              <TouchableOpacity
                key={level}
                style={[
                  styles.energyButton,
                  energyLevel >= level && styles.energyButtonActive,
                ]}
                onPress={() => setEnergyLevel(level)}
              />
            ))}
          </View>
        </Card>

        <Card>
          <Input
            label="Sleep Hours"
            value={sleepHours}
            onChangeText={setSleepHours}
            placeholder="8"
            keyboardType="numeric"
          />
        </Card>

        <Card>
          <Input
            label="Notes (Optional)"
            value={notes}
            onChangeText={setNotes}
            placeholder="How did your day go?"
            multiline
            numberOfLines={4}
          />
        </Card>

        <Button
          title={existingCheckIn ? 'Update Check-in' : 'Save Check-in'}
          onPress={handleSubmit}
          loading={loading}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  moodContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  moodButton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e5e7eb',
    backgroundColor: '#fff',
  },
  moodButtonActive: {
    borderColor: '#6366f1',
    backgroundColor: '#eef2ff',
  },
  moodText: {
    fontSize: 14,
    color: '#6b7280',
  },
  moodTextActive: {
    color: '#6366f1',
    fontWeight: '600',
  },
  energyContainer: {
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'space-between',
  },
  energyButton: {
    flex: 1,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#e5e7eb',
  },
  energyButtonActive: {
    backgroundColor: '#6366f1',
  },
});

