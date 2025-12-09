import { collection, addDoc, query, where, getDocs, orderBy, limit } from 'firebase/firestore';
import { db } from '../config/firebase';
import { FoodLog } from '../types';
import { analyzeFoodWithAI } from '../config/openai';

export const saveFoodLog = async (
  foodLog: Omit<FoodLog, 'id' | 'createdAt' | 'aiAnalysis'>
): Promise<string> => {
  try {
    // Get AI analysis
    const aiAnalysis = await analyzeFoodWithAI(foodLog.description);

    const docRef = await addDoc(collection(db, 'foodLogs'), {
      ...foodLog,
      aiAnalysis,
      createdAt: new Date(),
    });
    return docRef.id;
  } catch (error: any) {
    throw new Error(error.message || 'Failed to save food log');
  }
};

export const getTodayFoodLogs = async (userId: string): Promise<FoodLog[]> => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const q = query(
      collection(db, 'foodLogs'),
      where('userId', '==', userId),
      where('date', '==', today),
      orderBy('createdAt', 'desc')
    );
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt.toDate(),
    })) as FoodLog[];
  } catch (error: any) {
    throw new Error(error.message || 'Failed to get food logs');
  }
};

export const getFoodLogHistory = async (userId: string, limitCount: number = 50): Promise<FoodLog[]> => {
  try {
    const q = query(
      collection(db, 'foodLogs'),
      where('userId', '==', userId),
      orderBy('date', 'desc'),
      limit(limitCount)
    );
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt.toDate(),
    })) as FoodLog[];
  } catch (error: any) {
    throw new Error(error.message || 'Failed to get food log history');
  }
};

