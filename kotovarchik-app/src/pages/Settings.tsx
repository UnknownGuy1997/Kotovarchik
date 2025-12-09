import { useSettings } from '../hooks/useStore';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Mascot } from '../components/Mascot';
import { Moon, Sun } from 'lucide-react';
import { translations } from '../utils/translations';

export const Settings = () => {
  const { settings, updateSettings } = useSettings();
  const t = translations[settings.language];

  const toggleTheme = () => {
    // Basic implementation - in real app we'd bind this to document class
    const newTheme = settings.theme === 'light' ? 'dark' : 'light';
    updateSettings({ theme: newTheme });
    if (newTheme === 'dark') {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }
  };

  return (
    <div className="p-6 pb-28">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-black text-text-main">{t.settings.title}</h1>
        <Mascot className="w-12 h-12" mood="thinking" />
      </header>

      <div className="space-y-6">
        {/* API Key */}
        <section className="bg-surface-light dark:bg-surface-dark p-5 rounded-3xl border border-accent-secondary/20 shadow-sm">
            <h2 className="text-lg font-bold mb-2">{t.settings.api_key.title}</h2>
            <p className="text-xs text-text-muted mb-4">{t.settings.api_key.desc}</p>
            <Input 
                type="password" 
                placeholder="Paste your API key here..." 
                value={settings.apiKey}
                onChange={(e) => updateSettings({ apiKey: e.target.value })}
            />
            <p className="text-[10px] text-text-muted mt-2 opacity-70">
                {t.settings.api_key.stored}
            </p>
        </section>

        {/* Language */}
        <section className="bg-surface-light dark:bg-surface-dark p-5 rounded-3xl border border-accent-secondary/20 shadow-sm flex items-center justify-between">
            <div>
                <h2 className="text-lg font-bold">{t.settings.language.title}</h2>
                <p className="text-xs text-text-muted">{t.settings.language.desc}</p>
            </div>
            <div className="flex bg-background-light rounded-lg p-1">
                 <button 
                    onClick={() => updateSettings({ language: 'en' })}
                    className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${settings.language === 'en' ? 'bg-white shadow-sm text-text-main' : 'text-text-muted'}`}
                >
                    English
                </button>
                <button 
                    onClick={() => updateSettings({ language: 'ru' })}
                    className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${settings.language === 'ru' ? 'bg-white shadow-sm text-text-main' : 'text-text-muted'}`}
                >
                    Русский
                </button>
            </div>
        </section>

        {/* Units */}
        <section className="bg-surface-light dark:bg-surface-dark p-5 rounded-3xl border border-accent-secondary/20 shadow-sm flex items-center justify-between">
            <div>
                <h2 className="text-lg font-bold">{t.settings.units.title}</h2>
                <p className="text-xs text-text-muted">{t.settings.units.desc}</p>
            </div>
            <div className="flex bg-background-light rounded-lg p-1">
                 <button 
                    onClick={() => updateSettings({ units: 'metric' })}
                    className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${settings.units === 'metric' ? 'bg-white shadow-sm text-text-main' : 'text-text-muted'}`}
                >
                    Metric
                </button>
                <button 
                    onClick={() => updateSettings({ units: 'imperial' })}
                    className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${settings.units === 'imperial' ? 'bg-white shadow-sm text-text-main' : 'text-text-muted'}`}
                >
                    Imperial
                </button>
            </div>
        </section>

        {/* Theme */}
        <section className="bg-surface-light dark:bg-surface-dark p-5 rounded-3xl border border-accent-secondary/20 shadow-sm flex items-center justify-between">
             <div>
                <h2 className="text-lg font-bold">{t.settings.theme.title}</h2>
                <p className="text-xs text-text-muted">{t.settings.theme.desc}</p>
            </div>
            <Button variant="secondary" size="icon" onClick={toggleTheme}>
                {settings.theme === 'light' ? <Sun size={20} /> : <Moon size={20} />}
            </Button>
        </section>
        
        <div className="text-center pt-8 opacity-40">
            <p className="text-xs font-bold">{t.settings.footer.version}</p>
            <p className="text-[10px]">{t.settings.footer.made_with}</p>
        </div>
      </div>
    </div>
  );
};
