import * as Pedometer from 'expo-pedometer';
import { collection, addDoc, query, where, getDocs, limit } from 'firebase/firestore';
import { db } from '../config/firebase';
import { StepsData } from '../types';
import { format } from 'date-fns';

export const isAvailable = async (): Promise<boolean> => {
  try {
    return await Pedometer.isAvailableAsync();
  } catch {
    return false;
  }
};

export const getTodaySteps = async (): Promise<number> => {
  try {
    const today = new Date();
    const startOfDay = new Date(today.setHours(0, 0, 0, 0));
    const endOfDay = new Date(today.setHours(23, 59, 59, 999));

    const result = await Pedometer.getStepCountAsync(startOfDay, endOfDay);
    return result.steps || 0;
  } catch (error) {
    console.error('Error getting steps:', error);
    return 0;
  }
};

export const subscribeToSteps = (
  callback: (steps: number) => void
): (() => void) => {
  const today = new Date();
  const startOfDay = new Date(today.setHours(0, 0, 0, 0));
  const endOfDay = new Date(today.setHours(23, 59, 59, 999));

  const subscription = Pedometer.watchStepCount((result) => {
    callback(result.steps || 0);
  });

  return () => {
    subscription.remove();
  };
};

export const saveStepsToFirebase = async (
  userId: string,
  steps: number
): Promise<string> => {
  try {
    const today = format(new Date(), 'yyyy-MM-dd');
    
    // Check if today's data already exists
    const q = query(
      collection(db, 'steps'),
      where('userId', '==', userId),
      where('date', '==', today),
      limit(1)
    );
    
    const existing = await getDocs(q);
    if (!existing.empty) {
      // Update existing document
      const docRef = existing.docs[0].ref;
      await docRef.update({
        steps,
        syncedAt: new Date(),
      });
      return docRef.id;
    }

    // Create new document
    const docRef = await addDoc(collection(db, 'steps'), {
      userId,
      date: today,
      steps,
      syncedAt: new Date(),
    });
    return docRef.id;
  } catch (error: any) {
    throw new Error(error.message || 'Failed to save steps');
  }
};

export const getTodayStepsFromFirebase = async (userId: string): Promise<StepsData | null> => {
  try {
    const today = format(new Date(), 'yyyy-MM-dd');
    const q = query(
      collection(db, 'steps'),
      where('userId', '==', userId),
      where('date', '==', today),
      limit(1)
    );
    
    const querySnapshot = await getDocs(q);
    if (querySnapshot.empty) {
      return null;
    }

    const doc = querySnapshot.docs[0];
    return {
      id: doc.id,
      ...doc.data(),
      syncedAt: doc.data().syncedAt.toDate(),
    } as StepsData;
  } catch (error: any) {
    throw new Error(error.message || 'Failed to get steps');
  }
};

