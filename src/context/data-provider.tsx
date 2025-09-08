
"use client"

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { initialData, type AppData, type ProfileId, type Transaction, type Goal } from '@/lib/data';
import { db } from '@/lib/firebase';
import { doc, setDoc, onSnapshot, collection, writeBatch } from "firebase/firestore";

interface DataContextType {
  profiles: { id: ProfileId; name: string }[];
  currentProfile: ProfileId;
  setCurrentProfile: (profileId: ProfileId) => void;
  appData: AppData;
  currentProfileData: AppData[ProfileId];
  addTransaction: (transaction: Transaction) => void;
  updateTransaction: (transaction: Transaction) => void;
  deleteTransaction: (transactionId: string) => void;
  addGoal: (goal: Goal) => void;
  isInitialized: boolean;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const PROFILES: { id: ProfileId; name: string }[] = [
  { id: 'personal', name: 'Personal' },
  { id: 'family', name: 'Family' },
  { id: 'business', name: 'Business' },
];

export function DataProvider({ children }: { children: ReactNode }) {
  const [appData, setAppData] = useState<AppData>(initialData);
  const [currentProfile, setCurrentProfile] = useState<ProfileId>('personal');
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const unsubscribes = PROFILES.map(profile => {
      const docRef = doc(db, "financial_data", profile.id);
      return onSnapshot(docRef, (docSnap) => {
        if (docSnap.exists()) {
          setAppData(prevData => ({
            ...prevData,
            [profile.id]: docSnap.data() as AppData[ProfileId],
          }));
        } else {
          // If doc doesn't exist, create it with initial data
          console.log(`No document for ${profile.id}, creating with initial data.`);
          setDoc(docRef, initialData[profile.id]);
        }
      });
    });

    setIsInitialized(true);

    return () => unsubscribes.forEach(unsub => unsub());
  }, []);

  const addTransaction = async (transaction: Transaction) => {
    const profileId = currentProfile;
    const docRef = doc(db, "financial_data", profileId);
    const updatedTransactions = [transaction, ...appData[profileId].transactions];
    await setDoc(docRef, { ...appData[profileId], transactions: updatedTransactions }, { merge: true });
  };

  const updateTransaction = async (updatedTransaction: Transaction) => {
    const profileId = currentProfile;
    const docRef = doc(db, "financial_data", profileId);
    const updatedTransactions = appData[profileId].transactions.map(t =>
      t.id === updatedTransaction.id ? updatedTransaction : t
    );
    await setDoc(docRef, { ...appData[profileId], transactions: updatedTransactions }, { merge: true });
  };

  const deleteTransaction = async (transactionId: string) => {
    const profileId = currentProfile;
    const docRef = doc(db, "financial_data", profileId);
    const updatedTransactions = appData[profileId].transactions.filter(t => t.id !== transactionId);
    await setDoc(docRef, { ...appData[profileId], transactions: updatedTransactions }, { merge: true });
  };

  const addGoal = async (goal: Goal) => {
    const profileId = currentProfile;
    const docRef = doc(db, "financial_data", profileId);
    const updatedGoals = [goal, ...appData[profileId].goals];
    await setDoc(docRef, { ...appData[profileId], goals: updatedGoals }, { merge: true });
  }

  const value = {
    profiles: PROFILES,
    currentProfile,
    setCurrentProfile,
    appData,
    currentProfileData: appData[currentProfile],
    addTransaction,
    updateTransaction,
    deleteTransaction,
    addGoal,
    isInitialized,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
