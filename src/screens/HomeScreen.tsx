import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useAuth } from '../context/AuthContext';
import { getTodaySteps, subscribeToSteps, saveStepsToFirebase } from '../services/stepsService';
import { getTodayCheckIn } from '../services/checkInService';
import { getTodayFoodLogs } from '../services/foodLogService';
import { formatDate } from '../utils/dateUtils';
import { useNavigation } from '@react-navigation/native';
import type { NavigationProp } from '@react-navigation/native';

export const HomeScreen: React.FC = () => {
  const { user } = useAuth();
  const [steps, setSteps] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [hasCheckIn, setHasCheckIn] = useState(false);
  const [foodLogsCount, setFoodLogsCount] = useState(0);
  const navigation = useNavigation<NavigationProp<any>>();

  useEffect(() => {
    loadData();
    
    // Subscribe to step updates
    const unsubscribe = subscribeToSteps((newSteps) => {
      setSteps(newSteps);
      if (user?.id) {
        saveStepsToFirebase(user.id, newSteps).catch(console.error);
      }
    });

    return unsubscribe;
  }, [user]);

  const loadData = async () => {
    if (!user?.id) return;

    try {
      const todaySteps = await getTodaySteps();
      setSteps(todaySteps);
      await saveStepsToFirebase(user.id, todaySteps);

      const checkIn = await getTodayCheckIn(user.id);
      setHasCheckIn(!!checkIn);

      const foodLogs = await getTodayFoodLogs(user.id);
      setFoodLogsCount(foodLogs.length);
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const stepsPercentage = Math.min((steps / 10000) * 100, 100);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={styles.header}>
          <Text style={styles.greeting}>
            Hello, {user?.name?.split(' ')[0] || 'User'}! 👋
          </Text>
          <Text style={styles.date}>{formatDate(new Date())}</Text>
        </View>

        {/* Steps Card */}
        <Card>
          <Text style={styles.cardTitle}>Today's Steps</Text>
          <View style={styles.stepsContainer}>
            <Text style={styles.stepsNumber}>{steps.toLocaleString()}</Text>
            <Text style={styles.stepsGoal}>/ 10,000</Text>
          </View>
          <View style={styles.progressBar}>
            <View
              style={[styles.progressFill, { width: `${stepsPercentage}%` }]}
            />
          </View>
          <Text style={styles.progressText}>
            {Math.round(stepsPercentage)}% of daily goal
          </Text>
        </Card>

        {/* Quick Actions */}
        <Card>
          <Text style={styles.cardTitle}>Quick Actions</Text>
          <View style={styles.actionsContainer}>
            <Button
              title={hasCheckIn ? '✓ Check-in Done' : 'Daily Check-in'}
              onPress={() => navigation.navigate('CheckIn' as never)}
              variant={hasCheckIn ? 'secondary' : 'primary'}
              disabled={hasCheckIn}
              style={styles.actionButton}
            />
            <Button
              title="Log Food"
              onPress={() => navigation.navigate('FoodLog' as never)}
              variant="primary"
              style={styles.actionButton}
            />
          </View>
        </Card>

        {/* Today's Summary */}
        <Card>
          <Text style={styles.cardTitle}>Today's Summary</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Food Logs:</Text>
            <Text style={styles.summaryValue}>{foodLogsCount}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Check-in:</Text>
            <Text style={styles.summaryValue}>
              {hasCheckIn ? 'Completed' : 'Pending'}
            </Text>
          </View>
        </Card>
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
  header: {
    marginBottom: 24,
  },
  greeting: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  date: {
    fontSize: 16,
    color: '#6b7280',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  stepsContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 16,
  },
  stepsNumber: {
    fontSize: 48,
    fontWeight: '700',
    color: '#6366f1',
  },
  stepsGoal: {
    fontSize: 24,
    color: '#9ca3af',
    marginLeft: 8,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e5e7eb',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#6366f1',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    color: '#6b7280',
  },
  actionsContainer: {
    gap: 12,
  },
  actionButton: {
    marginBottom: 0,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  summaryLabel: {
    fontSize: 16,
    color: '#6b7280',
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
});

