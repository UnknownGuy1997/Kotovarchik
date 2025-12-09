import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Refrigerator, ChefHat, Heart, Settings } from 'lucide-react';
import { cn } from '../utils/cn';
import { useSettings } from '../hooks/useStore';
import { translations } from '../utils/translations';

export const Layout = () => {
  const { settings } = useSettings();
  const t = translations[settings.language].nav;

  return (
    <div className="flex flex-col h-[100dvh] max-w-md mx-auto bg-background-light dark:bg-background-dark relative shadow-2xl overflow-hidden border-x border-accent-secondary/10">
      <div className="flex-1 overflow-y-auto pb-24 scrollbar-hide">
        <Outlet />
      </div>

      <nav className="absolute bottom-6 left-4 right-4 bg-surface-light/90 dark:bg-surface-dark/90 backdrop-blur-md rounded-2xl shadow-lg border border-white/20 h-16 flex items-center justify-around px-2 z-50">
        <NavItem to="/" icon={<Refrigerator size={24} />} label={t.inventory} />
        <NavItem to="/cook" icon={<ChefHat size={24} />} label={t.cook} />
        <NavItem to="/favourites" icon={<Heart size={24} />} label={t.favourites} />
        <NavItem to="/settings" icon={<Settings size={24} />} label={t.settings} />
      </nav>
    </div>
  );
};

const NavItem = ({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          'flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-300',
          isActive
            ? 'text-accent-primary -translate-y-2 bg-white dark:bg-white/10 shadow-sm'
            : 'text-text-muted hover:text-text-main'
        )
      }
    >
      {icon}
      <span className="text-[10px] font-bold mt-0.5">{label}</span>
    </NavLink>
  );
};
