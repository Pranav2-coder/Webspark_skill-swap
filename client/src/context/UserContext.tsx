import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { User } from '@shared/schema';
import { useAuth } from './AuthContext';

interface UserContextType {
  user: User | null;
  addCredits: (amount: number) => void;
  useCredits: (amount: number) => boolean;
  addXP: (amount: number) => void;
  updateProfile: (updates: Partial<User>) => void;
  updateStreak: () => void;
  addBadge: (badge: string) => void;
}

type UserAction = 
  | { type: 'ADD_CREDITS'; amount: number }
  | { type: 'USE_CREDITS'; amount: number }
  | { type: 'ADD_XP'; amount: number }
  | { type: 'UPDATE_PROFILE'; updates: Partial<User> }
  | { type: 'UPDATE_STREAK' }
  | { type: 'ADD_BADGE'; badge: string }
  | { type: 'SET_USER'; user: User | null };

function userReducer(state: User | null, action: UserAction): User | null {
  if (!state && action.type !== 'SET_USER') return null;

  switch (action.type) {
    case 'SET_USER':
      return action.user;
    case 'ADD_CREDITS':
      return state ? { ...state, credits: state.credits + action.amount } : null;
    case 'USE_CREDITS':
      return state && state.credits >= action.amount 
        ? { ...state, credits: state.credits - action.amount } 
        : state;
    case 'ADD_XP': {
      if (!state) return null;
      const newXP = state.xp + action.amount;
      const newLevel = Math.floor(newXP / 100) + 1; // Level up every 100 XP
      return { 
        ...state, 
        xp: newXP,
        level: Math.max(state.level, newLevel)
      };
    }
    case 'UPDATE_PROFILE':
      return state ? { ...state, ...action.updates } : null;
    case 'UPDATE_STREAK':
      return state ? { ...state, streak: state.streak + 1 } : null;
    case 'ADD_BADGE':
      return state ? { 
        ...state, 
        badges: [...state.badges, action.badge].filter((badge, index, arr) => arr.indexOf(badge) === index)
      } : null;
    default:
      return state;
  }
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}

interface UserProviderProps {
  children: ReactNode;
}

export function UserProvider({ children }: UserProviderProps) {
  const { currentUser } = useAuth();
  const [user, dispatch] = useReducer(userReducer, currentUser);

  React.useEffect(() => {
    dispatch({ type: 'SET_USER', user: currentUser });
  }, [currentUser]);

  const addCredits = (amount: number) => {
    dispatch({ type: 'ADD_CREDITS', amount });
  };

  const useCredits = (amount: number): boolean => {
    if (!user || user.credits < amount) return false;
    dispatch({ type: 'USE_CREDITS', amount });
    return true;
  };

  const addXP = (amount: number) => {
    dispatch({ type: 'ADD_XP', amount });
  };

  const updateProfile = (updates: Partial<User>) => {
    dispatch({ type: 'UPDATE_PROFILE', updates });
  };

  const updateStreak = () => {
    dispatch({ type: 'UPDATE_STREAK' });
  };

  const addBadge = (badge: string) => {
    dispatch({ type: 'ADD_BADGE', badge });
  };

  const value: UserContextType = {
    user,
    addCredits,
    useCredits,
    addXP,
    updateProfile,
    updateStreak,
    addBadge,
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}
