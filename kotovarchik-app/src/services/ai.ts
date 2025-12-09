import type { Ingredient, Recipe, FilterMealType, FilterTime } from '../types';

interface GenerateOptions {
  inventory: Ingredient[];
  mealType: FilterMealType;
  time: FilterTime;
  portions: number;
  useSoonOnly: boolean;
  apiKey?: string;
  language?: 'en' | 'ru';
}

export class APIError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'APIError';
  }
}

export const generateRecipes = async ({
  inventory,
  mealType,
  time,
  portions,
  useSoonOnly,
  apiKey,
  language = 'en',
}: GenerateOptions): Promise<Recipe[]> => {
  if (!apiKey) {
    throw new APIError(language === 'ru' ? "Пожалуйста, добавьте API ключ Gemini в настройках!" : "Please add your Gemini API Key in Settings first!");
  }

  const ingredientsList = inventory
    .filter(i => (useSoonOnly ? i.useSoon : true))
    .map(i => `${i.name} (${i.quantity} ${i.unit})`)
    .join(', ');

  const langInstruction = language === 'ru' 
    ? "IMPORTANT: Generate the recipe title, description, ingredients, and steps in RUSSIAN language." 
    : "Generate the recipe title, description, ingredients, and steps in ENGLISH language.";

  const prompt = `
    You are a cozy chef cat named Kotovarчик. 
    Suggest 3 recipes based on these ingredients: ${ingredientsList}.
    ${langInstruction}
    Constraints: 
    - Meal Type: ${mealType}
    - Time: ${time}
    - Portions: ${portions}
    
    Return ONLY a raw JSON array (no markdown) with this structure:
    [
      {
        "id": "uuid-string",
        "title": "Recipe Name",
        "description": "Short appetizing description",
        "time": "e.g. 15 mins",
        "difficulty": "easy" | "medium" | "fancy",
        "usedIngredients": ["ingredient 1", "ingredient 2"],
        "missingIngredients": ["ingredient 3"],
        "steps": ["Step 1", "Step 2"]
      }
    ]
  `;

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    });

    if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!text) throw new Error(language === 'ru' ? 'Котоварчик не прислал рецепт.' : 'No content returned from Chef Cat.');

    // Clean markdown code blocks if present
    const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(jsonStr);

  } catch (error) {
    console.error("Gemini API Error:", error);
    if (error instanceof APIError) {
        throw error;
    }
    throw new APIError(language === 'ru' 
        ? "Котоварчик не может соединиться с кухней (API Error). Проверьте ключ." 
        : "Chef Cat is having trouble connecting to the kitchen (API Error). Check your key and connection.");
  }
};
