'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserPreferences, ShoppingListItem } from '@/lib/types';

interface UserContextType {
  user: User;
  updatePreferences: (prefs: Partial<UserPreferences>) => void;
  toggleFavorite: (recipeId: string) => void;
  addToShoppingList: (items: string[]) => void;
  togglePurchased: (itemId: string) => void;
  removeItem: (itemId: string) => void;
  clearPurchased: () => void;
  upgradeToPro: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('worldtaste_user');
      if (saved) return JSON.parse(saved);
    }
    return {
      id: '1',
      isPro: false,
      preferences: {
        favoriteCountries: [],
        foodTypes: [],
        restrictions: [],
        availableTime: '',
        completedOnboarding: false,
      },
      favorites: [],
      shoppingList: [],
    };
  });

  useEffect(() => {
    localStorage.setItem('worldtaste_user', JSON.stringify(user));
  }, [user]);

  const updatePreferences = (prefs: Partial<UserPreferences>) => {
    setUser(prev => ({
      ...prev,
      preferences: { ...prev.preferences, ...prefs },
    }));
  };

  const toggleFavorite = (recipeId: string) => {
    setUser(prev => {
      const isFavorite = prev.favorites.includes(recipeId);
      return {
        ...prev,
        favorites: isFavorite
          ? prev.favorites.filter(id => id !== recipeId)
          : [...prev.favorites, recipeId],
      };
    });
  };

  const addToShoppingList = (items: string[]) => {
    setUser(prev => {
      const newItems: ShoppingListItem[] = items.map((item, index) => ({
        id: `${Date.now()}-${index}`,
        ingredientId: `ing-${Date.now()}-${index}`,
        ingredientName: item,
        category: 'Geral',
        purchased: false,
      }));
      return {
        ...prev,
        shoppingList: [...prev.shoppingList, ...newItems],
      };
    });
  };

  const togglePurchased = (itemId: string) => {
    setUser(prev => ({
      ...prev,
      shoppingList: prev.shoppingList.map(item =>
        item.id === itemId ? { ...item, purchased: !item.purchased } : item
      ),
    }));
  };

  const removeItem = (itemId: string) => {
    setUser(prev => ({
      ...prev,
      shoppingList: prev.shoppingList.filter(item => item.id !== itemId),
    }));
  };

  const clearPurchased = () => {
    setUser(prev => ({
      ...prev,
      shoppingList: prev.shoppingList.filter(item => !item.purchased),
    }));
  };

  const upgradeToPro = () => {
    setUser(prev => ({ ...prev, isPro: true }));
  };

  return (
    <UserContext.Provider
      value={{
        user,
        updatePreferences,
        toggleFavorite,
        addToShoppingList,
        togglePurchased,
        removeItem,
        clearPurchased,
        upgradeToPro,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser must be used within UserProvider');
  return context;
}
