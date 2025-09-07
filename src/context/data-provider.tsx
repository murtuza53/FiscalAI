"use client"

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { initialData, type AppData, type ProfileId, type Transaction, type Goal } from '@/lib/data';

const STORAGE_KEY = 'fiscalai_data';

interface DataContextType {
  profiles: { id: ProfileId; name: string }[];
  currentProfile: ProfileId;
  setCurrentProfile: (profileId: ProfileId) => void;
  appData: AppData;
  currentProfileData: AppData[ProfileId];
  addTransaction: (transaction: Transaction) => void;
  addGoal: (goal: Goal) => void;
  isInitialized: boolean;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [appData, setAppData] = useState<AppData>(initialData);
  const [currentProfile, setCurrentProfile] = useState<ProfileId>('personal');
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    try {
      const storedData = localStorage.getItem(STORAGE_KEY);
      if (storedData) {
        setAppData(JSON.parse(storedData));
      }
    } catch (error) {
      console.error("Failed to load data from localStorage", error);
    }
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (isInitialized) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
      } catch (error) {
        console.error("Failed to save data to localStorage", error);
      }
    }
  }, [appData, isInitialized]);

  const addTransaction = (transaction: Transaction) => {
    setAppData(prevData => ({
      ...prevData,
      [currentProfile]: {
        ...prevData[currentProfile],
        transactions: [transaction, ...prevData[currentProfile].transactions],
      }
    }));
  };

  const addGoal = (goal: Goal) => {
    setAppData(prevData => ({
      ...prevData,
      [currentProfile]: {
        ...prevData[currentProfile],
        goals: [goal, ...prevData[currentProfile].goals],
      }
    }));
  }

  const value = {
    profiles: [
      { id: 'personal' as ProfileId, name: 'Personal' },
      { id: 'family' as ProfileId, name: 'Family' },
      { id: 'business' as ProfileId, name: 'Business' },
    ],
    currentProfile,
    setCurrentProfile,
    appData,
    currentProfileData: appData[currentProfile],
    addTransaction,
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
