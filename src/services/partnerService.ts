import { doc, setDoc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '../config/firebase';
import { PartnerSync } from '../types';

export const linkPartner = async (userId: string, partnerEmail: string): Promise<void> => {
  try {
    // In a real app, you'd search for partner by email first
    // For now, we'll assume partnerId is provided
    const partnerSync: PartnerSync = {
      userId,
      partnerId: partnerEmail, // In real app, this would be partner's userId
      lastSyncedAt: new Date(),
      sharedData: {
        steps: true,
        checkIns: true,
        foodLogs: true,
      },
    };

    await setDoc(doc(db, 'partners', userId), partnerSync, { merge: true });
  } catch (error: any) {
    throw new Error(error.message || 'Failed to link partner');
  }
};

export const getPartnerSync = async (userId: string): Promise<PartnerSync | null> => {
  try {
    const docRef = doc(db, 'partners', userId);
    const docSnap = await getDoc(docRef);
    
    if (!docSnap.exists()) {
      return null;
    }

    return {
      ...docSnap.data(),
      lastSyncedAt: docSnap.data().lastSyncedAt.toDate(),
    } as PartnerSync;
  } catch (error: any) {
    throw new Error(error.message || 'Failed to get partner sync');
  }
};

export const updatePartnerSync = async (userId: string, sharedData: Partial<PartnerSync['sharedData']>): Promise<void> => {
  try {
    const docRef = doc(db, 'partners', userId);
    await updateDoc(docRef, {
      sharedData: sharedData,
      lastSyncedAt: new Date(),
    });
  } catch (error: any) {
    throw new Error(error.message || 'Failed to update partner sync');
  }
};

