import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Inventory } from './pages/Inventory';
import { Cook } from './pages/Cook';
import { Favourites } from './pages/Favourites';
import { Settings } from './pages/Settings';
import { RecipeDetail } from './pages/RecipeDetail';
import { useEffect } from 'react';
import { useSettings } from './hooks/useStore';

function App() {
  const { settings } = useSettings();

  useEffect(() => {
    if (settings.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings.theme]);

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Inventory />} />
          <Route path="/cook" element={<Cook />} />
          <Route path="/favourites" element={<Favourites />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
        <Route path="/recipe/:id" element={<RecipeDetail />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
