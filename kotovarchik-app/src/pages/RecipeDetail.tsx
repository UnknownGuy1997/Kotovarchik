import { useLocation, useNavigate } from 'react-router-dom';
import type { Recipe } from '../types';
import { Button } from '../components/ui/Button';
import { ArrowLeft, Heart, Check, Clock, ChefHat } from 'lucide-react';
import { useRecipes, useSettings } from '../hooks/useStore';
import { cn } from '../utils/cn';
import { Mascot } from '../components/Mascot';
import { translations } from '../utils/translations';

export const RecipeDetail = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { toggleFavourite, favourites, addToHistory } = useRecipes();
  const { settings } = useSettings();
  const t = translations[settings.language].recipe;
  
  const recipe = state?.recipe as Recipe;

  if (!recipe) {
    return (
        <div className="p-10 text-center">
            <p>{t.not_found}</p>
            <Button onClick={() => navigate('/cook')} className="mt-4">{t.back}</Button>
        </div>
    );
  }

  const isFav = favourites.some(r => r.id === recipe.id);

  const handleCooked = () => {
    addToHistory({
        recipeId: recipe.id,
        recipeTitle: recipe.title,
        cookedDate: new Date().toISOString()
    });
    navigate('/favourites'); // Redirect to history/favs after cooking
  };

  return (
    <div className="pb-32 bg-white min-h-screen">
      {/* Header Image Area */}
      <div className="h-64 bg-accent-secondary/20 relative">
        <div className="absolute top-6 left-6 z-10">
            <Button variant="secondary" size="icon" onClick={() => navigate(-1)} className="rounded-full bg-white/80 backdrop-blur-md border-none">
                <ArrowLeft size={20} />
            </Button>
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
             <ChefHat className="w-24 h-24 text-accent-primary opacity-30" />
        </div>
        <div className="absolute -bottom-8 right-6 z-20">
            <Mascot className="w-20 h-20" mood="happy" />
        </div>
      </div>

      <div className="px-6 pt-10">
        <div className="flex justify-between items-start mb-2">
            <h1 className="text-3xl font-black text-text-main leading-tight flex-1 mr-4">{recipe.title}</h1>
            <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => toggleFavourite(recipe)}
                className={cn("text-gray-300 hover:text-red-500 hover:bg-red-50", { "text-red-500": isFav })}
            >
                <Heart size={28} fill={isFav ? "currentColor" : "none"} />
            </Button>
        </div>

        <div className="flex items-center gap-4 text-sm text-text-muted mb-6">
            <span className="flex items-center gap-1"><Clock size={16}/> {recipe.time}</span>
            <span className="capitalize font-bold px-2 py-0.5 bg-gray-100 rounded-md">
                {t.difficulty[recipe.difficulty] || recipe.difficulty}
            </span>
        </div>

        <p className="text-text-muted mb-8 italic border-l-4 border-accent-primary pl-4">
            {recipe.description}
        </p>

        {/* Ingredients */}
        <div className="mb-8">
            <h3 className="text-lg font-bold mb-3">{t.ingredients}</h3>
            <div className="space-y-2">
                {recipe.usedIngredients.map((ing, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-green-50/50 border border-green-100">
                        <div className="bg-green-100 text-green-600 p-1 rounded-full"><Check size={12} /></div>
                        <span className="text-text-main font-medium">{ing}</span>
                    </div>
                ))}
                {recipe.missingIngredients.map((ing, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-orange-50/50 border border-orange-100 opacity-80">
                         <div className="bg-orange-100 text-orange-600 p-1 rounded-full w-5 h-5 flex items-center justify-center text-[10px] font-bold">?</div>
                        <span className="text-text-main font-medium">{ing}</span>
                    </div>
                ))}
            </div>
        </div>

        {/* Steps */}
        <div className="mb-10">
            <h3 className="text-lg font-bold mb-3">{t.instructions}</h3>
            <ol className="space-y-6 relative border-l border-gray-100 ml-3">
                {recipe.steps.map((step, i) => (
                    <li key={i} className="pl-6 relative">
                        <span className="absolute -left-[13px] top-0 w-6 h-6 rounded-full bg-accent-secondary text-text-main font-bold text-xs flex items-center justify-center border-2 border-white shadow-sm">
                            {i + 1}
                        </span>
                        <p className="text-text-main leading-relaxed">{step}</p>
                    </li>
                ))}
            </ol>
        </div>

        <Button className="w-full mb-6" size="lg" onClick={handleCooked}>
            {t.mark_cooked}
        </Button>
      </div>
    </div>
  );
};
