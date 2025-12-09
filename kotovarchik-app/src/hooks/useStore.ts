import useLocalStorage from './useLocalStorage';
import type { Ingredient, Recipe, Settings, HistoryItem } from '../types';

export const useInventory = () => {
  const [inventory, setInventory] = useLocalStorage<Ingredient[]>('kotovarchik-inventory', []);
  
  const addIngredient = (item: Ingredient) => {
    setInventory((prev) => [...prev, item]);
  };

  const updateIngredient = (id: string, updates: Partial<Ingredient>) => {
    setInventory((prev) => prev.map((item) => (item.id === id ? { ...item, ...updates } : item)));
  };

  const removeIngredient = (id: string) => {
    setInventory((prev) => prev.filter((item) => item.id !== id));
  };

  return { inventory, addIngredient, updateIngredient, removeIngredient };
};

export const useSettings = () => {
  const defaultSettings: Settings = {
    apiKey: '',
    units: 'metric',
    theme: 'light',
    language: 'en',
    username: 'Chef',
  };

  const [settings, setSettings] = useLocalStorage<Settings>('kotovarchik-settings', defaultSettings);

  const updateSettings = (updates: Partial<Settings>) => {
    setSettings((prev) => ({ ...prev, ...updates }));
  };

  // Merge with defaultSettings to ensure new fields (like language) exist even if localStorage has old data
  const safeSettings = { ...defaultSettings, ...settings };

  return { settings: safeSettings, updateSettings };
};

export const useRecipes = () => {
  const [favourites, setFavourites] = useLocalStorage<Recipe[]>('kotovarchik-favourites', []);
  const [history, setHistory] = useLocalStorage<HistoryItem[]>('kotovarchik-history', []);

  const toggleFavourite = (recipe: Recipe) => {
    setFavourites((prev) => {
      const exists = prev.find((r) => r.id === recipe.id);
      if (exists) {
        return prev.filter((r) => r.id !== recipe.id);
      }
      return [...prev, recipe];
    });
  };

  const addToHistory = (item: HistoryItem) => {
    setHistory((prev) => [item, ...prev]);
  };

  return { favourites, history, toggleFavourite, addToHistory };
};
