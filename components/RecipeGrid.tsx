import React, { useState } from 'react';
import { Recipe } from '../types';
import { ChevronDown, ChevronUp, Clock, Utensils } from 'lucide-react';

interface RecipeGridProps {
  recipes: Recipe[];
  onUpdate: (id: number, updates: Partial<Recipe>) => void;
  onDelete: (id: number) => void;
}

const RecipeGrid: React.FC<RecipeGridProps> = ({ recipes }) => {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
      {recipes.map((recipe) => (
        <RecipeCard 
          key={recipe.id} 
          recipe={recipe} 
          isExpanded={expandedId === recipe.id}
          onToggle={() => toggleExpand(recipe.id)}
        />
      ))}
    </div>
  );
};

const RecipeCard: React.FC<{ 
  recipe: Recipe; 
  isExpanded: boolean;
  onToggle: () => void;
}> = ({ recipe, isExpanded, onToggle }) => {
  return (
    <div 
      onClick={onToggle}
      className={`bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden cursor-pointer border border-stone-100 flex flex-col group ${isExpanded ? 'ring-2 ring-[#E67E22]/20' : ''}`}
    >
      {/* Immagine */}
      <div className="relative h-64 overflow-hidden">
        <img 
          src={recipe.imageUrl || 'https://images.unsplash.com/photo-1495195129352-aed325a55b65?q=80&w=1000&auto=format&fit=crop'} 
          alt={recipe.titolo} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
           <span className="text-white text-sm font-medium flex items-center gap-2">
             <Utensils size={16} /> Scopri la ricetta
           </span>
        </div>
      </div>
      
      {/* Contenuto Card */}
      <div className="p-6 flex flex-col gap-3">
        <h3 className="text-2xl font-bold text-[#5D4037] leading-tight serif">
          {recipe.titolo}
        </h3>
        <p className="text-stone-500 font-light text-sm leading-relaxed">
          {recipe.descrizioneBreve}
        </p>
        
        <div className="flex items-center justify-between mt-2 pt-4 border-t border-stone-50">
          <span className="text-[#E67E22] text-xs font-bold uppercase tracking-widest flex items-center gap-1">
            {isExpanded ? 'Chiudi' : 'Leggi tutto'}
            {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </span>
          <div className="flex gap-2 text-stone-300">
            <Clock size={16} />
          </div>
        </div>

        {/* Sezione Espandibile (Accordion) */}
        <div 
          className={`overflow-hidden transition-all duration-500 ease-in-out ${
            isExpanded ? 'max-h-[1000px] opacity-100 mt-6' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="pt-6 border-t border-stone-100">
            <h4 className="text-[#E67E22] font-bold text-sm uppercase tracking-widest mb-4">Dettagli Ricetta</h4>
            <div className="text-stone-700 whitespace-pre-wrap font-light text-sm leading-relaxed bg-stone-50 p-5 rounded-2xl">
              {recipe.descrizioneCompleta}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeGrid;