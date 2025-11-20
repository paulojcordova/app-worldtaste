'use client';

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useUser } from '@/contexts/UserContext';
import { recipes } from '@/lib/db';
import { ArrowLeft, Clock, ChefHat, Heart, ShoppingCart, Check, Play } from 'lucide-react';

export default function RecipePage() {
  const router = useRouter();
  const params = useParams();
  const recipeId = params.id as string;
  const { user, toggleFavorite, addToShoppingList } = useUser();

  const recipe = recipes.find(r => r.id === recipeId);
  const [checkedIngredients, setCheckedIngredients] = useState<Set<number>>(new Set());

  if (!recipe) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Receita não encontrada</p>
      </div>
    );
  }

  const isFavorite = user.favorites.includes(recipeId);

  const toggleIngredient = (index: number) => {
    const newChecked = new Set(checkedIngredients);
    if (newChecked.has(index)) {
      newChecked.delete(index);
    } else {
      newChecked.add(index);
    }
    setCheckedIngredients(newChecked);
  };

  const handleAddToShoppingList = () => {
    addToShoppingList(recipe.ingredients);
    alert('Ingredientes adicionados à lista de compras!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pb-20">
      {/* Header Image */}
      <div className="relative h-80 overflow-hidden">
        <img
          src={recipe.imageUrl}
          alt={recipe.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        
        <button
          onClick={() => router.back()}
          className="absolute top-6 left-6 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div className="absolute bottom-6 left-6 right-6">
          <h1 className="text-4xl font-bold text-white mb-4">{recipe.name}</h1>
          <div className="flex items-center gap-4 text-white">
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-2 rounded-full">
              <Clock className="w-4 h-4" />
              <span className="text-sm">{recipe.prepTime} min</span>
            </div>
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-2 rounded-full">
              <ChefHat className="w-4 h-4" />
              <span className="text-sm">{recipe.difficulty}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto p-6">
        {/* Action Buttons */}
        <div className="flex gap-3 mb-6">
          <button
            onClick={() => toggleFavorite(recipeId)}
            className={`flex-1 py-4 px-6 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 ${
              isFavorite
                ? 'bg-[#FF7043] text-white'
                : 'bg-white text-gray-800 border-2 border-gray-200'
            }`}
          >
            <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
            {isFavorite ? 'Favoritado' : 'Favoritar'}
          </button>
          
          <button
            onClick={handleAddToShoppingList}
            className="flex-1 bg-[#4CAF50] hover:bg-[#45a049] text-white font-bold py-4 px-6 rounded-2xl transition-all flex items-center justify-center gap-2"
          >
            <ShoppingCart className="w-5 h-5" />
            Adicionar à Lista
          </button>
        </div>

        {/* Ingredients */}
        <div className="bg-white rounded-3xl p-6 shadow-lg mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Ingredientes</h2>
          <div className="space-y-3">
            {recipe.ingredients.map((ingredient, index) => (
              <button
                key={index}
                onClick={() => toggleIngredient(index)}
                className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-all text-left"
              >
                <div
                  className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${
                    checkedIngredients.has(index)
                      ? 'bg-[#4CAF50] border-[#4CAF50]'
                      : 'border-gray-300'
                  }`}
                >
                  {checkedIngredients.has(index) && (
                    <Check className="w-4 h-4 text-white" />
                  )}
                </div>
                <span
                  className={`flex-1 ${
                    checkedIngredients.has(index) ? 'line-through text-gray-400' : 'text-gray-800'
                  }`}
                >
                  {ingredient}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Steps */}
        <div className="bg-white rounded-3xl p-6 shadow-lg mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Modo de Preparo</h2>
          <div className="space-y-4">
            {recipe.steps.map((step, index) => (
              <div key={index} className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#FF7043] to-[#FF8A65] text-white flex items-center justify-center font-bold flex-shrink-0">
                  {index + 1}
                </div>
                <p className="text-gray-700 pt-1">{step}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Cook Mode Button */}
        <button
          onClick={() => router.push(`/cook/${recipeId}`)}
          className="w-full bg-gradient-to-r from-[#FF7043] to-[#FF8A65] text-white font-bold py-4 px-6 rounded-2xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
        >
          <Play className="w-5 h-5" />
          Iniciar Modo Cozinhar
        </button>
      </div>
    </div>
  );
}
