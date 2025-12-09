import type { Ingredient } from '../types';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Trash2, Edit2 } from 'lucide-react';
import { Button } from './ui/Button';
import { useSettings } from '../hooks/useStore';
import { translations } from '../utils/translations';

interface IngredientCardProps {
  item: Ingredient;
  onDelete: (id: string) => void;
  onEdit: (item: Ingredient) => void;
}

export const IngredientCard = ({ item, onDelete, onEdit }: IngredientCardProps) => {
  const { settings } = useSettings();
  const t = translations[settings.language].inventory;
  const cats = translations[settings.language].inventory.categories;

  return (
    <Card className="flex items-center justify-between p-3 group">
      <div className="flex items-center gap-3">
        <div className="flex flex-col">
          <span className="font-bold text-text-main text-lg">{item.name}</span>
          <div className="flex items-center gap-2">
            <span className="text-sm text-text-muted">{item.quantity} {item.unit}</span>
            <Badge variant="outline" className="capitalize text-[10px]">{cats[item.category]}</Badge>
            {item.useSoon && <Badge variant="warning">{t.modal.use_soon}</Badge>}
          </div>
        </div>
      </div>
      <div className="flex gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
        <Button variant="ghost" size="icon" onClick={() => onEdit(item)}>
            <Edit2 size={16} />
        </Button>
        <Button variant="ghost" size="icon" onClick={() => onDelete(item.id)} className="text-red-400 hover:text-red-600">
            <Trash2 size={16} />
        </Button>
      </div>
    </Card>
  );
};
