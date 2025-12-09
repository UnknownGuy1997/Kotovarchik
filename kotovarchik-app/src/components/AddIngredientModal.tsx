import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { type Ingredient, type Category } from '../types';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { X } from 'lucide-react';
import { useSettings } from '../hooks/useStore';
import { translations } from '../utils/translations';

interface AddIngredientModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (ingredient: Omit<Ingredient, 'id'>) => void;
  initialData?: Ingredient;
}

export const AddIngredientModal = ({ isOpen, onClose, onSave, initialData }: AddIngredientModalProps) => {
  const { settings } = useSettings();
  const t = translations[settings.language].inventory.modal;
  const cats = translations[settings.language].inventory.categories;

  const [name, setName] = useState(initialData?.name || '');
  const [quantity, setQuantity] = useState(initialData?.quantity?.toString() || '');
  const [unit, setUnit] = useState(initialData?.unit || 'g');
  const [category, setCategory] = useState<Category>(initialData?.category || 'fridge');
  const [useSoon, setUseSoon] = useState(initialData?.useSoon || false);

  // Reset/Update form when modal opens or initialData changes
  React.useEffect(() => {
    if (isOpen) {
        setName(initialData?.name || '');
        setQuantity(initialData?.quantity?.toString() || '');
        setUnit(initialData?.unit || 'g');
        setCategory(initialData?.category || 'fridge');
        setUseSoon(initialData?.useSoon || false);
    }
  }, [isOpen, initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      name,
      quantity: parseFloat(quantity) || 0,
      unit,
      category,
      useSoon
    });
    setName('');
    setQuantity('');
    setUseSoon(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                onClick={onClose}
            />
            <motion.div 
                initial={{ scale: 0.9, y: 20, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.9, y: 20, opacity: 0 }}
                className="bg-surface-light dark:bg-surface-dark w-full max-w-sm rounded-3xl p-6 relative shadow-xl z-10"
            >
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-text-main">{t.title}</h2>
                    <Button variant="ghost" size="icon" onClick={onClose}><X size={20} /></Button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-text-muted mb-1">{t.name}</label>
                        <Input autoFocus value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Carrots" required />
                    </div>
                    
                    <div className="flex gap-3">
                        <div className="flex-1">
                            <label className="block text-sm font-medium text-text-muted mb-1">{t.qty}</label>
                            <Input type="number" step="any" value={quantity} onChange={e => setQuantity(e.target.value)} placeholder="0" required />
                        </div>
                        <div className="w-1/3">
                            <label className="block text-sm font-medium text-text-muted mb-1">{t.unit}</label>
                            <select 
                                className="w-full h-12 rounded-xl border border-accent-secondary/30 bg-background-light px-3 text-text-main focus:ring-2 focus:ring-accent-primary/20 outline-none"
                                value={unit}
                                onChange={e => setUnit(e.target.value)}
                            >
                                <option value="g">g</option>
                                <option value="kg">kg</option>
                                <option value="ml">ml</option>
                                <option value="l">l</option>
                                <option value="pcs">pcs</option>
                                <option value="oz">oz</option>
                                <option value="lb">lb</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-text-muted mb-2">{t.location}</label>
                        <div className="flex p-1 bg-background-light rounded-xl border border-accent-secondary/20">
                            {(['fridge', 'freezer', 'pantry'] as const).map((cat) => (
                                <button
                                    key={cat}
                                    type="button"
                                    onClick={() => setCategory(cat)}
                                    className={`flex-1 py-2 rounded-lg text-sm font-bold capitalize transition-all ${
                                        category === cat 
                                        ? 'bg-accent-primary text-text-main shadow-sm' 
                                        : 'text-text-muted hover:bg-surface-light'
                                    }`}
                                >
                                    {cats[cat]}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center gap-3 py-2">
                        <input 
                            type="checkbox" 
                            id="useSoon" 
                            checked={useSoon} 
                            onChange={e => setUseSoon(e.target.checked)}
                            className="w-5 h-5 rounded border-accent-secondary text-accent-primary focus:ring-accent-primary"
                        />
                        <label htmlFor="useSoon" className="text-text-main font-medium">{t.use_soon}</label>
                    </div>

                    <Button type="submit" className="w-full mt-4" size="lg">{t.save}</Button>
                </form>
            </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
