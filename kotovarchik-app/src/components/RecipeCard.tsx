import type { Recipe } from '../types';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { ChefHat } from 'lucide-react';
import { cn } from '../utils/cn';
import { useSettings } from '../hooks/useStore';
import { translations } from '../utils/translations';

interface RecipeCardProps {
  recipe: Recipe;
  onClick: () => void;
}

export const RecipeCard = ({ recipe, onClick }: RecipeCardProps) => {
  const { settings } = useSettings();
  const t = translations[settings.language].recipe;

  return (
    <Card 
        className="flex flex-col gap-2 p-0 overflow-hidden cursor-pointer hover:scale-[1.02] transition-transform border-none shadow-md bg-white"
        onClick={onClick}
    >
      <div className="h-32 bg-accent-secondary/30 flex items-center justify-center relative overflow-hidden">
        {/* Placeholder Pattern until we have images */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-orange-400 to-transparent" />
        <ChefHat className="text-accent-primary w-12 h-12 opacity-50" />
        
        <div className="absolute bottom-2 right-2 flex gap-1">
            <Badge className="bg-white/80 backdrop-blur-sm text-xs shadow-sm">{recipe.time}</Badge>
        </div>
      </div>
      
      <div className="p-4 flex flex-col gap-1">
        <h3 className="font-bold text-text-main leading-tight line-clamp-2">{recipe.title}</h3>
        <p className="text-xs text-text-muted line-clamp-2">{recipe.description}</p>
        
        <div className="mt-2 flex flex-wrap gap-1">
            <span className={cn("text-[10px] px-2 py-1 rounded-full font-bold bg-green-50 text-green-700", {
                'bg-yellow-50 text-yellow-700': recipe.difficulty === 'medium',
                'bg-purple-50 text-purple-700': recipe.difficulty === 'fancy',
            })}>
                {t.difficulty[recipe.difficulty] || recipe.difficulty}
            </span>
            <span className="text-[10px] px-2 py-1 rounded-full bg-gray-100 text-gray-500">
                {recipe.usedIngredients.length} {settings.language === 'en' ? 'ingredients used' : 'ингредиентов'}
            </span>
        </div>
      </div>
    </Card>
  );
};
