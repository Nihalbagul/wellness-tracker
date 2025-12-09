import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { useAuth } from '../context/AuthContext';
import { saveFoodLog, getTodayFoodLogs } from '../services/foodLogService';
import { getTodayString } from '../utils/dateUtils';
import { FoodLog } from '../types';
import { formatTime } from '../utils/dateUtils';
import { useNavigation } from '@react-navigation/native';
import type { NavigationProp } from '@react-navigation/native';

const mealTypes = [
  { label: 'Breakfast', value: 'breakfast' as const, emoji: '🍳' },
  { label: 'Lunch', value: 'lunch' as const, emoji: '🍱' },
  { label: 'Dinner', value: 'dinner' as const, emoji: '🍽️' },
  { label: 'Snack', value: 'snack' as const, emoji: '🍎' },
];

export const FoodLogScreen: React.FC = () => {
  const { user } = useAuth();
  const [mealType, setMealType] = useState<FoodLog['mealType']>('breakfast');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [todayLogs, setTodayLogs] = useState<FoodLog[]>([]);
  const navigation = useNavigation<NavigationProp<any>>();

  useEffect(() => {
    loadTodayLogs();
  }, [user]);

  const loadTodayLogs = async () => {
    if (!user?.id) return;
    try {
      const logs = await getTodayFoodLogs(user.id);
      setTodayLogs(logs);
    } catch (error) {
      console.error('Error loading food logs:', error);
    }
  };

  const handleSubmit = async () => {
    if (!user?.id || !description.trim()) {
      alert('Please enter a food description');
      return;
    }

    setLoading(true);
    setAnalyzing(true);
    try {
      await saveFoodLog({
        userId: user.id,
        date: getTodayString(),
        mealType,
        description: description.trim(),
      });
      setDescription('');
      await loadTodayLogs();
      alert('Food logged successfully!');
    } catch (error: any) {
      alert(error.message || 'Failed to save food log');
    } finally {
      setLoading(false);
      setAnalyzing(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <Text style={styles.title}>Food Logging</Text>
        <Text style={styles.subtitle}>Track your meals with AI-powered analysis</Text>

        <Card>
          <Text style={styles.sectionTitle}>Meal Type</Text>
          <View style={styles.mealTypeContainer}>
            {mealTypes.map((meal) => (
              <TouchableOpacity
                key={meal.value}
                style={[
                  styles.mealTypeButton,
                  mealType === meal.value && styles.mealTypeButtonActive,
                ]}
                onPress={() => setMealType(meal.value)}
              >
                <Text style={styles.mealTypeEmoji}>{meal.emoji}</Text>
                <Text
                  style={[
                    styles.mealTypeText,
                    mealType === meal.value && styles.mealTypeTextActive,
                  ]}
                >
                  {meal.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Card>

        <Card>
          <Input
            label="What did you eat?"
            value={description}
            onChangeText={setDescription}
            placeholder="e.g., Grilled chicken breast with brown rice and vegetables"
            multiline
            numberOfLines={3}
          />
          {analyzing && (
            <View style={styles.analyzingContainer}>
              <ActivityIndicator size="small" color="#6366f1" />
              <Text style={styles.analyzingText}>Analyzing with AI...</Text>
            </View>
          )}
        </Card>

        <Button
          title="Log Food"
          onPress={handleSubmit}
          loading={loading}
          disabled={!description.trim()}
        />

        {todayLogs.length > 0 && (
          <View style={styles.logsContainer}>
            <Text style={styles.logsTitle}>Today's Logs</Text>
            {todayLogs.map((log) => (
              <Card key={log.id} style={styles.logCard}>
                <View style={styles.logHeader}>
                  <Text style={styles.logMealType}>
                    {mealTypes.find((m) => m.value === log.mealType)?.emoji}{' '}
                    {log.mealType.charAt(0).toUpperCase() + log.mealType.slice(1)}
                  </Text>
                  <Text style={styles.logTime}>{formatTime(log.createdAt)}</Text>
                </View>
                <Text style={styles.logDescription}>{log.description}</Text>
                {log.aiAnalysis && (
                  <View style={styles.aiAnalysis}>
                    {log.aiAnalysis.calories && (
                      <Text style={styles.aiText}>
                        Calories: ~{log.aiAnalysis.calories} kcal
                      </Text>
                    )}
                    {log.aiAnalysis.nutrients && (
                      <Text style={styles.aiText}>
                        Protein: {log.aiAnalysis.nutrients.protein}g | Carbs:{' '}
                        {log.aiAnalysis.nutrients.carbs}g | Fats:{' '}
                        {log.aiAnalysis.nutrients.fats}g
                      </Text>
                    )}
                    {log.aiAnalysis.suggestions && (
                      <Text style={styles.aiSuggestion}>
                        💡 {log.aiAnalysis.suggestions}
                      </Text>
                    )}
                  </View>
                )}
              </Card>
            ))}
          </View>
        )}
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
  mealTypeContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  mealTypeButton: {
    flex: 1,
    minWidth: '45%',
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e5e7eb',
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  mealTypeButtonActive: {
    borderColor: '#6366f1',
    backgroundColor: '#eef2ff',
  },
  mealTypeEmoji: {
    fontSize: 24,
    marginBottom: 4,
  },
  mealTypeText: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '500',
  },
  mealTypeTextActive: {
    color: '#6366f1',
    fontWeight: '600',
  },
  analyzingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    gap: 8,
  },
  analyzingText: {
    fontSize: 14,
    color: '#6366f1',
  },
  logsContainer: {
    marginTop: 24,
  },
  logsTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  logCard: {
    marginBottom: 12,
  },
  logHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  logMealType: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  logTime: {
    fontSize: 14,
    color: '#6b7280',
  },
  logDescription: {
    fontSize: 15,
    color: '#374151',
    marginBottom: 12,
  },
  aiAnalysis: {
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
  },
  aiText: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 4,
  },
  aiSuggestion: {
    fontSize: 14,
    color: '#6366f1',
    fontStyle: 'italic',
    marginTop: 8,
  },
});

