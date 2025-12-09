import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useInventory, useSettings } from '../hooks/useStore';
import { Button } from '../components/ui/Button';
import { Mascot } from '../components/Mascot';
import { RecipeCard } from '../components/RecipeCard';
import { generateRecipes, APIError } from '../services/ai';
import type { FilterMealType, FilterTime, Recipe } from '../types';
import { Loader2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { translations } from '../utils/translations';

export const Cook = () => {
  const navigate = useNavigate();
  const { inventory } = useInventory();
  const { settings } = useSettings();
  const t = translations[settings.language].cook;
  const cats = translations[settings.language].cook.options;
  
  const [loading, setLoading] = useState(false);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [error, setError] = useState<string | null>(null);
  
  // Filters
  const [mealType, setMealType] = useState<FilterMealType>('dinner');
  const [time, setTime] = useState<FilterTime>('normal');
  const [portions, setPortions] = useState(2);
  const [useSoonOnly, setUseSoonOnly] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    setRecipes([]);
    
    try {
        const results = await generateRecipes({
            inventory,
            mealType,
            time,
            portions,
            useSoonOnly,
            apiKey: settings.apiKey,
            language: settings.language,
        });
        setRecipes(results);
    } catch (err) {
        if (err instanceof APIError) {
            setError(err.message);
        } else if (err instanceof Error) {
            setError(err.message);
        } else {
            setError(t.error.generic);
        }
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="p-6 pb-32">
       <header className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-black text-text-main">{t.title}</h1>
          <p className="text-text-muted text-sm">{t.subtitle}</p>
        </div>
        <Mascot 
            className="w-16 h-16" 
            mood={loading ? 'cooking' : error ? 'thinking' : recipes.length > 0 ? 'happy' : 'thinking'} 
        />
      </header>

      {/* Filters */}
      <div className="bg-surface-light dark:bg-surface-dark rounded-3xl p-5 shadow-sm space-y-4 border border-accent-secondary/20">
        
        {/* Meal Type */}
        <div>
            <label className="text-xs font-bold text-text-muted uppercase tracking-wider mb-2 block">{t.filters.meal}</label>
            <div className="flex overflow-x-auto gap-2 no-scrollbar pb-1">
                {(['breakfast', 'lunch', 'dinner', 'snack', 'dessert'] as const).map(type => (
                    <button
                        key={type}
                        onClick={() => setMealType(type)}
                        className={`px-3 py-1.5 rounded-xl text-sm font-bold capitalize whitespace-nowrap transition-all ${
                            mealType === type 
                            ? 'bg-accent-primary text-text-main shadow-sm scale-105' 
                            : 'bg-background-light text-text-muted hover:bg-orange-50'
                        }`}
                    >
                        {cats.meals[type]}
                    </button>
                ))}
            </div>
        </div>

        <div className="flex gap-4">
            {/* Time */}
            <div className="flex-1">
                <label className="text-xs font-bold text-text-muted uppercase tracking-wider mb-2 block">{t.filters.time}</label>
                <select 
                    value={time} 
                    onChange={(e) => setTime(e.target.value as FilterTime)}
                    className="w-full h-10 rounded-xl bg-background-light border-none text-sm font-bold px-3 focus:ring-2 focus:ring-accent-primary/50"
                >
                    <option value="quick">{cats.times.quick}</option>
                    <option value="normal">{cats.times.normal}</option>
                    <option value="long">{cats.times.long}</option>
                </select>
            </div>
            
            {/* Portions */}
            <div className="w-1/3">
                <label className="text-xs font-bold text-text-muted uppercase tracking-wider mb-2 block">{t.filters.portions}</label>
                <div className="flex items-center bg-background-light rounded-xl h-10 px-1">
                    <button onClick={() => setPortions(Math.max(1, portions-1))} className="w-8 h-full font-bold text-accent-primary hover:bg-black/5 rounded-l-lg">-</button>
                    <span className="flex-1 text-center font-bold text-sm">{portions}</span>
                    <button onClick={() => setPortions(portions+1)} className="w-8 h-full font-bold text-accent-primary hover:bg-black/5 rounded-r-lg">+</button>
                </div>
            </div>
        </div>

        {/* Use Soon Toggle */}
        <div className="flex items-center justify-between pt-2">
            <label className="text-sm font-bold text-text-main flex items-center gap-2">
                {t.filters.use_soon}
                {useSoonOnly && <span className="text-xs font-normal text-status-warning">{t.filters.yes}</span>}
            </label>
            <button 
                onClick={() => setUseSoonOnly(!useSoonOnly)}
                className={`w-12 h-7 rounded-full transition-colors relative ${useSoonOnly ? 'bg-status-warning' : 'bg-gray-200'}`}
            >
                <div className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${useSoonOnly ? 'translate-x-5' : ''}`} />
            </button>
        </div>

        <Button 
            className="w-full mt-2" 
            size="lg" 
            onClick={handleGenerate}
            disabled={loading}
        >
            {loading ? <Loader2 className="animate-spin mr-2" /> : t.button.ask}
        </Button>
      </div>
      
      {/* Error Message */}
      <AnimatePresence>
        {error && (
            <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4 p-4 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm flex items-start gap-3"
            >
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <div className="flex-1">
                    <p className="font-bold mb-1">{t.error.title}</p>
                    <p>{error}</p>
                    {error.includes("Settings") && (
                        <Button 
                            variant="secondary" 
                            size="sm" 
                            className="mt-2 bg-white border-red-200 text-red-700 hover:bg-red-50"
                            onClick={() => navigate('/settings')}
                        >
                            {t.error.settings_btn}
                        </Button>
                    )}
                </div>
            </motion.div>
        )}
      </AnimatePresence>

      {/* Results */}
      {recipes.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8"
          >
            <h2 className="text-xl font-bold mb-4">{t.suggestions}</h2>
            <div className="grid grid-cols-1 gap-4">
                {recipes.map(recipe => (
                    <RecipeCard 
                        key={recipe.id} 
                        recipe={recipe} 
                        onClick={() => navigate(`/recipe/${recipe.id}`, { state: { recipe } })} 
                    />
                ))}
            </div>
          </motion.div>
      )}
    </div>
  );
};
