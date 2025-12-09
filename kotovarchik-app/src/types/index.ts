export type Category = 'fridge' | 'freezer' | 'pantry';

export interface Ingredient {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  category: Category;
  useSoon: boolean;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  time: string;
  difficulty: 'easy' | 'medium' | 'fancy';
  usedIngredients: string[];
  missingIngredients: string[];
  steps: string[];
}

export interface Settings {
  apiKey: string;
  units: 'metric' | 'imperial';
  theme: 'light' | 'dark' | 'auto';
  language: 'en' | 'ru';
  username: string;
}

export interface HistoryItem {
  recipeId: string;
  recipeTitle: string;
  cookedDate: string;
}

export type FilterTime = 'quick' | 'normal' | 'long';
export type FilterMealType = 'breakfast' | 'lunch' | 'dinner' | 'snack' | 'dessert';
