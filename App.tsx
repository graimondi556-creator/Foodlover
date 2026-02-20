import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Intro from './components/Intro';
import RecipeGrid from './components/RecipeGrid';
import AntiWaste from './components/AntiWaste';
import Footer from './components/Footer';
import { DEFAULT_STATE } from './constants';
import { AppState, Recipe } from './types';
import { CheckCircle2 } from 'lucide-react';

const STORAGE_KEY = 'food_lover_active_state_v25';
const BACKUP_KEY = 'food_lover_backup_v25';

const App: React.FC = () => {
  const [isSaving, setIsSaving] = useState(false);
  
  const [state, setState] = useState<AppState>(() => {
    const active = localStorage.getItem(STORAGE_KEY);
    const backup = localStorage.getItem(BACKUP_KEY);
    const saved = active || backup;
    
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return { ...DEFAULT_STATE, ...parsed };
      } catch (e) {
        return DEFAULT_STATE;
      }
    }
    return DEFAULT_STATE;
  });

  useEffect(() => {
    setIsSaving(true);
    try {
      const dataToSave = JSON.stringify(state);
      localStorage.setItem(STORAGE_KEY, dataToSave);
      localStorage.setItem(BACKUP_KEY, dataToSave);
    } catch (e) {
      console.warn("Archiviazione locale piena", e);
    }
    
    const timer = setTimeout(() => setIsSaving(false), 800);
    return () => clearTimeout(timer);
  }, [state]);

  const updateState = (updates: Partial<AppState>) => {
    setState(prev => ({ ...prev, ...updates }));
  };

  const updateRecipe = (id: number, recipeUpdates: Partial<Recipe>) => {
    setState(prev => ({
      ...prev,
      recipes: prev.recipes.map(r => r.id === id ? { ...r, ...recipeUpdates } : r)
    }));
  };

  const deleteRecipe = (id: number) => {
    setState(prev => ({
      ...prev,
      recipes: prev.recipes.filter(r => r.id !== id)
    }));
  };

  return (
    <div className="min-h-screen flex flex-col relative">
      <Header 
        title={state.headerTitle}
        onUpdateTitle={(title) => updateState({ headerTitle: title })}
        position={state.headerImagePosition}
        scale={state.headerImageScale}
      />
      
      <main className="flex-grow">
        <Intro 
          title={state.introTitle}
          text={state.introText}
          onUpdateTitle={(title) => updateState({ introTitle: title })}
          onUpdateText={(text) => updateState({ introText: text })}
        />
        
        <div id="recipes" className="py-24 bg-[#FDF5E6]">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-5xl text-center mb-16 text-[#5D4037] serif font-bold italic">Le mie ricette</h2>
            <RecipeGrid 
              recipes={state.recipes} 
              onUpdate={updateRecipe} 
              onDelete={deleteRecipe}
            />
          </div>
        </div>

        <div id="anti-waste" className="py-24">
          <AntiWaste 
            ingredients={state.antiWasteIngredients}
            result={state.antiWasteResult}
            onUpdateIngredients={(val) => updateState({ antiWasteIngredients: val })}
            onUpdateResult={(val) => updateState({ antiWasteResult: val })}
          />
        </div>
      </main>

      <Footer />

      <div className={`fixed bottom-6 left-6 z-50 transition-all duration-500 transform ${isSaving ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
        <div className="bg-white/95 backdrop-blur-md border border-stone-200 px-4 py-2 rounded-full shadow-lg flex items-center gap-2 text-stone-500 text-xs font-medium uppercase tracking-tighter">
          <CheckCircle2 size={14} className="text-green-500" />
          Dati Salvati
        </div>
      </div>
    </div>
  );
};

export default App;