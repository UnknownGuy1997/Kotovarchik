import { useState } from 'react';
import { useInventory, useSettings } from '../hooks/useStore';
import { IngredientCard } from '../components/IngredientCard';
import { AddIngredientModal } from '../components/AddIngredientModal';
import { Button } from '../components/ui/Button';
import { Plus } from 'lucide-react';
import type { Ingredient, Category } from '../types';
import { Mascot } from '../components/Mascot';
import { translations } from '../utils/translations';

export const Inventory = () => {
  const { inventory, addIngredient, removeIngredient, updateIngredient } = useInventory();
  const { settings } = useSettings();
  const t = translations[settings.language].inventory;
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Ingredient | undefined>(undefined);
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>('all');

  // Sort: Use Soon first, then by name
  const filteredInventory = inventory
    .filter(item => activeCategory === 'all' || item.category === activeCategory)
    .sort((a, b) => {
        if (a.useSoon && !b.useSoon) return -1;
        if (!a.useSoon && b.useSoon) return 1;
        return a.name.localeCompare(b.name);
    });

  const handleEditClick = (item: Ingredient) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleAddNewClick = () => {
    setEditingItem(undefined);
    setIsModalOpen(true);
  };

  const handleSave = (itemData: Omit<Ingredient, 'id'>) => {
    if (editingItem) {
        // Update existing
        updateIngredient(editingItem.id, itemData);
    } else {
        // Create new
        addIngredient({ ...itemData, id: crypto.randomUUID() });
    }
    setIsModalOpen(false);
    setEditingItem(undefined);
  };

  return (
    <div className="p-6 pb-28 min-h-full">
      <header className="flex justify-between items-end mb-6">
        <div>
          <h1 className="text-3xl font-black text-text-main mb-1">{t.title}</h1>
          <p className="text-text-muted text-sm">{t.subtitle}</p>
        </div>
        <Mascot className="w-14 h-14" mood="happy" />
      </header>

      {/* Category Filter Pills */}
      <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar">
        {(['all', 'fridge', 'freezer', 'pantry'] as const).map(cat => (
             <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-bold capitalize whitespace-nowrap transition-colors border ${
                    activeCategory === cat
                    ? 'bg-text-main text-white border-text-main'
                    : 'bg-white text-text-muted border-transparent hover:bg-orange-50'
                }`}
             >
                 {t.categories[cat]}
             </button>
        ))}
      </div>

      <div className="space-y-3 mt-2">
        {filteredInventory.length === 0 ? (
            <div className="text-center py-10 opacity-50">
                <p className="text-lg font-bold">{t.empty_title}</p>
                <p className="text-sm">{t.empty_desc}</p>
            </div>
        ) : (
            filteredInventory.map(item => (
                <IngredientCard 
                    key={item.id} 
                    item={item} 
                    onDelete={removeIngredient}
                    onEdit={handleEditClick}
                />
            ))
        )}
      </div>

      <div className="fixed bottom-24 right-6">
        <Button 
            size="lg" 
            className="rounded-full shadow-lg shadow-orange-200/50 w-14 h-14 p-0 flex items-center justify-center bg-text-main hover:bg-black text-white"
            onClick={handleAddNewClick}
        >
            <Plus size={28} />
        </Button>
      </div>

      <AddIngredientModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleSave}
        initialData={editingItem} 
      />
    </div>
  );
};
