'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/contexts/UserContext';
import { recipes } from '@/lib/db';
import { FREE_LIMITS } from '@/lib/types';
import { ArrowLeft, Search, Plus, X } from 'lucide-react';

export default function CookWithPage() {
  const router = useRouter();
  const { user } = useUser();
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [searchResults, setSearchResults] = useState<{
    perfect: typeof recipes;
    partial: typeof recipes;
  } | null>(null);

  const maxIngredients = user.isPro ? 999 : FREE_LIMITS.ingredientsSearch;

  const addIngredient = () => {
    if (inputValue.trim() && ingredients.length < maxIngredients) {
      setIngredients([...ingredients, inputValue.trim()]);
      setInputValue('');
    }
  };

  const removeIngredient = (index: number) => {
    setIngredients(ingredients.filter((_, i) => i !== index));
  };

  const searchRecipes = () => {
    if (ingredients.length === 0) return;

    const perfect: typeof recipes = [];
    const partial: typeof recipes = [];

    recipes.forEach(recipe => {
      const recipeIngredients = recipe.ingredients.map(i => i.toLowerCase());
      const userIngredients = ingredients.map(i => i.toLowerCase());

      const matchCount = userIngredients.filter(ui =>
        recipeIngredients.some(ri => ri.includes(ui) || ui.includes(ri))
      ).length;

      if (matchCount === recipeIngredients.length) {
        perfect.push(recipe);
      } else if (matchCount > 0) {
        partial.push(recipe);
      }
    });

    setSearchResults({ perfect, partial });
  };

  const getMissingIngredients = (recipe: typeof recipes[0]) => {
    const userIngredients = ingredients.map(i => i.toLowerCase());
    return recipe.ingredients.filter(
      ri => !userIngredients.some(ui => ri.toLowerCase().includes(ui) || ui.includes(ri.toLowerCase()))
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#4CAF50] to-[#66BB6A] text-white p-6 sticky top-0 z-10 shadow-lg">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 mb-4 hover:opacity-80 transition-opacity"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Voltar</span>
          </button>
          <h1 className="text-3xl font-bold mb-2">Cozinhar com o que tenho</h1>
          <p className="text-white/90">
            {user.isPro
              ? 'Ingredientes ilimitados'
              : `${ingredients.length}/${maxIngredients} ingredientes`}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto p-6">
        {/* Input Section */}
        <div className="bg-white rounded-3xl p-6 shadow-lg mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Seus Ingredientes</h2>
          
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addIngredient()}
              placeholder="Digite um ingrediente..."
              className="flex-1 px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#4CAF50] outline-none transition-all"
              disabled={ingredients.length >= maxIngredients}
            />
            <button
              onClick={addIngredient}
              disabled={!inputValue.trim() || ingredients.length >= maxIngredients}
              className="bg-[#4CAF50] hover:bg-[#45a049] text-white p-3 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Plus className="w-6 h-6" />
            </button>
          </div>

          {!user.isPro && ingredients.length >= maxIngredients && (
            <div className="bg-[#FF7043]/10 border border-[#FF7043] rounded-xl p-4 mb-4">
              <p className="text-[#FF7043] text-sm font-medium">
                Limite atingido! Upgrade para PRO para ingredientes ilimitados.
              </p>
              <button
                onClick={() => router.push('/paywall')}
                className="mt-2 text-[#FF7043] font-bold text-sm underline"
              >
                Ver Planos PRO
              </button>
            </div>
          )}

          <div className="flex flex-wrap gap-2 mb-4">
            {ingredients.map((ingredient, index) => (
              <div
                key={index}
                className="bg-[#4CAF50]/10 text-[#4CAF50] px-4 py-2 rounded-full flex items-center gap-2"
              >
                <span>{ingredient}</span>
                <button
                  onClick={() => removeIngredient(index)}
                  className="hover:bg-[#4CAF50]/20 rounded-full p-1 transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <button
            onClick={searchRecipes}
            disabled={ingredients.length === 0}
            className="w-full bg-gradient-to-r from-[#4CAF50] to-[#66BB6A] text-white font-bold py-4 px-6 rounded-2xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <Search className="w-5 h-5" />
            Buscar Receitas
          </button>
        </div>

        {/* Results */}
        {searchResults && (
          <div className="space-y-6">
            {/* Perfect Matches */}
            {searchResults.perfect.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">
                  ✅ Receitas Completas ({searchResults.perfect.length})
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {searchResults.perfect.map(recipe => (
                    <button
                      key={recipe.id}
                      onClick={() => router.push(`/recipe/${recipe.id}`)}
                      className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all text-left"
                    >
                      <img
                        src={recipe.imageUrl}
                        alt={recipe.name}
                        className="w-full h-40 object-cover"
                      />
                      <div className="p-4">
                        <h3 className="font-bold text-gray-800 mb-2">{recipe.name}</h3>
                        <p className="text-sm text-[#4CAF50] font-medium">
                          Você tem todos os ingredientes!
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Partial Matches */}
            {searchResults.partial.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">
                  ⚠️ Receitas Parciais ({searchResults.partial.length})
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {searchResults.partial.map(recipe => {
                    const missing = getMissingIngredients(recipe);
                    return (
                      <div
                        key={recipe.id}
                        className="bg-white rounded-2xl overflow-hidden shadow-lg"
                      >
                        <img
                          src={recipe.imageUrl}
                          alt={recipe.name}
                          className="w-full h-40 object-cover"
                        />
                        <div className="p-4">
                          <h3 className="font-bold text-gray-800 mb-2">{recipe.name}</h3>
                          <p className="text-sm text-[#FF7043] font-medium mb-2">
                            Faltam {missing.length} ingredientes:
                          </p>
                          <p className="text-xs text-gray-600 mb-3">
                            {missing.slice(0, 3).join(', ')}
                            {missing.length > 3 && '...'}
                          </p>
                          <div className="flex gap-2">
                            <button
                              onClick={() => router.push(`/recipe/${recipe.id}`)}
                              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-2 px-4 rounded-xl transition-all text-sm"
                            >
                              Ver Receita
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {searchResults.perfect.length === 0 && searchResults.partial.length === 0 && (
              <div className="text-center py-12 bg-white rounded-3xl shadow-lg">
                <p className="text-gray-600 mb-2">Nenhuma receita encontrada</p>
                <p className="text-sm text-gray-500">Tente adicionar mais ingredientes</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
