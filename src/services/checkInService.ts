import { collection, addDoc, query, where, getDocs, orderBy, limit } from 'firebase/firestore';
import { db } from '../config/firebase';
import { DailyCheckIn } from '../types';

export const saveCheckIn = async (checkIn: Omit<DailyCheckIn, 'id' | 'createdAt'>): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, 'checkIns'), {
      ...checkIn,
      createdAt: new Date(),
    });
    return docRef.id;
  } catch (error: any) {
    throw new Error(error.message || 'Failed to save check-in');
  }
};

export const getTodayCheckIn = async (userId: string): Promise<DailyCheckIn | null> => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const q = query(
      collection(db, 'checkIns'),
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
      createdAt: doc.data().createdAt.toDate(),
    } as DailyCheckIn;
  } catch (error: any) {
    throw new Error(error.message || 'Failed to get check-in');
  }
};

export const getCheckInHistory = async (userId: string, limitCount: number = 30): Promise<DailyCheckIn[]> => {
  try {
    const q = query(
      collection(db, 'checkIns'),
      where('userId', '==', userId),
      orderBy('date', 'desc'),
      limit(limitCount)
    );
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt.toDate(),
    })) as DailyCheckIn[];
  } catch (error: any) {
    throw new Error(error.message || 'Failed to get check-in history');
  }
};

