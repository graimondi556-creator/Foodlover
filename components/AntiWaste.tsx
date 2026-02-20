import React, { useState, useEffect, useRef } from 'react';
import { ChefHat, Loader2, Sparkles } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

interface AntiWasteProps {
  ingredients: string;
  result: string | null;
  onUpdateIngredients: (val: string) => void;
  onUpdateResult: (val: string | null) => void;
}

const AntiWaste: React.FC<AntiWasteProps> = ({ 
  ingredients, 
  result, 
  onUpdateIngredients, 
  onUpdateResult 
}) => {
  const [loading, setLoading] = useState(false);
  // Use ReturnType<typeof setTimeout> instead of NodeJS.Timeout to resolve "Cannot find namespace 'NodeJS'" in browser contexts
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const generateRecipe = async (currentIngredients: string) => {
    if (!currentIngredients.trim() || currentIngredients.length < 3) return;

    setLoading(true);
    try {
      // Create GoogleGenAI instance right before use to ensure it uses the latest API key
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `Sei Giulia, l'esperta di cucina di "Food Lover". Un utente ha i seguenti ingredienti in frigo: "${currentIngredients}". 
      Crea una ricetta ORIGINALE e CREATIVA. Ogni volta che rispondi, cerca di proporre un'idea diversa e stuzzicante.
      
      Rispondi ESCLUSIVAMENTE seguendo questo schema:
      Abbiamo una fantastica idea per i tuoi ingredienti: **"${currentIngredients}"**! 

      Ecco una ricetta perfetta per te: **[TITOLO ORIGINALE]**.

      **Procedimento:**
      1. [Passaggio 1]
      2. [Passaggio 2]
      ...
      
      Il tocco di Giulia: [Un consiglio creativo finale]`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      const text = response.text;
      onUpdateResult(text || "Non sono riuscita a creare una ricetta stavolta. Prova ad aggiungere altri ingredienti!");
    } catch (error) {
      console.error("Errore generazione ricetta:", error);
    } finally {
      setLoading(false);
    }
  };

  // Aggiornamento automatico con debounce
  useEffect(() => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    if (ingredients.trim().length >= 3) {
      debounceTimerRef.current = setTimeout(() => {
        generateRecipe(ingredients);
      }, 800);
    }

    return () => {
      if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    };
  }, [ingredients]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    generateRecipe(ingredients);
  };

  return (
    <div className="max-w-4xl mx-auto px-4">
      <div className="bg-[#FFF9F2] border border-[#FDEBD0] rounded-3xl p-8 md:p-12 shadow-sm text-center">
        <div className="inline-flex items-center justify-center p-3 bg-[#E67E22] rounded-full text-white mb-6">
          <ChefHat size={32} />
        </div>
        <h2 className="text-4xl mb-4 text-[#5D4037]">Cucina Anti-Spreco</h2>
        <p className="text-stone-600 mb-8 max-w-xl mx-auto">
          Scrivi cosa hai in frigo. La ricetta si aggiorna <strong>automaticamente</strong> mentre aggiungi nuovi ingredienti!
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto mb-8">
          <div className="relative flex-grow">
            <input 
              type="text" 
              placeholder="Esempio: Uova, zucchine, formaggio..."
              value={ingredients}
              onChange={(e) => onUpdateIngredients(e.target.value)}
              className="w-full p-4 rounded-xl border-2 border-stone-200 focus:border-[#E67E22] focus:outline-none transition-colors pr-12"
            />
            {loading && (
              <div className="absolute right-4 top-1/2 -translate-y-1/2">
                <Loader2 className="animate-spin text-[#E67E22]" size={20} />
              </div>
            )}
          </div>
          <button 
            type="submit"
            disabled={loading}
            className="bg-[#E67E22] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#D35400] transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <Sparkles size={20} />
            Crea Ricetta
          </button>
        </form>

        {result && (
          <div className="text-left bg-white p-8 rounded-2xl shadow-inner border border-stone-100 animate-in fade-in slide-in-from-bottom-4 duration-500 relative">
             <button 
              onClick={() => onUpdateResult(null)}
              className="absolute top-4 right-4 text-stone-300 hover:text-stone-500 text-xs"
            >
              Cancella
            </button>
            <h3 className="text-[#E67E22] font-bold text-xl mb-4 flex items-center gap-2">
               <Sparkles size={20} /> Proposta dello Chef
            </h3>
            <div className="text-stone-700 whitespace-pre-wrap leading-relaxed font-light">
              {result.split('**').map((part, i) => (
                i % 2 === 1 ? <strong key={i}>{part}</strong> : part
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AntiWaste;