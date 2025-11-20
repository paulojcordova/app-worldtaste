// WorldTaste - Types

export interface Country {
  id: string;
  name: string;
  flag: string;
  isPremium: boolean;
}

export interface Recipe {
  id: string;
  countryId: string;
  name: string;
  imageUrl: string;
  ingredients: string[];
  steps: string[];
  prepTime: number; // minutes
  difficulty: 'Fácil' | 'Médio' | 'Difícil';
  isPremium: boolean;
  isFavorite?: boolean;
}

export interface Ingredient {
  id: string;
  name: string;
  category: string;
}

export interface ShoppingListItem {
  id: string;
  ingredientId: string;
  ingredientName: string;
  category: string;
  purchased: boolean;
}

export interface UserPreferences {
  favoriteCountries: string[];
  foodTypes: string[];
  restrictions: string[];
  availableTime: string;
  completedOnboarding: boolean;
}

export interface User {
  id: string;
  isPro: boolean;
  preferences: UserPreferences;
  favorites: string[]; // recipe IDs
  shoppingList: ShoppingListItem[];
}

export const FREE_LIMITS = {
  countries: 5,
  shoppingListItems: 20,
  favorites: 10,
  ingredientsSearch: 5,
};
