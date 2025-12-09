import { useState } from 'react';
import { useRecipes, useSettings } from '../hooks/useStore';
import { RecipeCard } from '../components/RecipeCard';
import { useNavigate } from 'react-router-dom';
import { Mascot } from '../components/Mascot';
import { History } from 'lucide-react';
import { translations } from '../utils/translations';

export const Favourites = () => {
  const navigate = useNavigate();
  const { favourites, history } = useRecipes();
  const { settings } = useSettings();
  const t = translations[settings.language].favourites;

  const [activeTab, setActiveTab] = useState<'saved' | 'history'>('saved');

  return (
    <div className="p-6 pb-28">
      <header className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-black text-text-main">{t.title}</h1>
          <p className="text-text-muted text-sm">{t.subtitle}</p>
        </div>
        <Mascot className="w-12 h-12" mood="happy" />
      </header>

      <div className="flex p-1 bg-surface-light rounded-2xl mb-6 border border-accent-secondary/20">
        <button
            onClick={() => setActiveTab('saved')}
            className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${
                activeTab === 'saved' 
                ? 'bg-accent-primary text-text-main shadow-sm' 
                : 'text-text-muted hover:bg-white/50'
            }`}
        >
            {t.tabs.saved}
        </button>
        <button
            onClick={() => setActiveTab('history')}
            className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${
                activeTab === 'history' 
                ? 'bg-accent-primary text-text-main shadow-sm' 
                : 'text-text-muted hover:bg-white/50'
            }`}
        >
            {t.tabs.history}
        </button>
      </div>

      {activeTab === 'saved' ? (
        <div className="space-y-4">
            {favourites.length === 0 ? (
                <div className="text-center py-10 opacity-50">
                    <p>{t.empty_saved}</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-4">
                    {favourites.map(recipe => (
                        <RecipeCard 
                            key={recipe.id} 
                            recipe={recipe} 
                            onClick={() => navigate(`/recipe/${recipe.id}`, { state: { recipe } })} 
                        />
                    ))}
                </div>
            )}
        </div>
      ) : (
        <div className="space-y-3">
             {history.length === 0 ? (
                <div className="text-center py-10 opacity-50">
                    <p>{t.empty_history}</p>
                </div>
            ) : (
                history.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-gray-50">
                        <div className="w-10 h-10 rounded-full bg-accent-secondary/30 flex items-center justify-center text-accent-primary">
                            <History size={20} />
                        </div>
                        <div>
                            <h3 className="font-bold text-text-main">{item.recipeTitle}</h3>
                            <p className="text-xs text-text-muted">{t.cooked_on} {new Date(item.cookedDate).toLocaleDateString()}</p>
                        </div>
                    </div>
                ))
            )}
        </div>
      )}
    </div>
  );
};
