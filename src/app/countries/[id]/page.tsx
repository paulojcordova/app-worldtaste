'use client';

import { useRouter, useParams } from 'next/navigation';
import { countries, recipes } from '@/lib/db';
import { ArrowLeft, Clock, ChefHat } from 'lucide-react';

export default function CountryRecipesPage() {
  const router = useRouter();
  const params = useParams();
  const countryId = params.id as string;

  const country = countries.find(c => c.id === countryId);
  const countryRecipes = recipes.filter(r => r.countryId === countryId);

  if (!country) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>País não encontrado</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#FF7043] to-[#FF8A65] text-white p-6 sticky top-0 z-10 shadow-lg">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 mb-4 hover:opacity-80 transition-opacity"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Voltar</span>
          </button>
          <div className="flex items-center gap-4">
            <div className="text-6xl">{country.flag}</div>
            <div>
              <h1 className="text-3xl font-bold">{country.name}</h1>
              <p className="text-white/90">{countryRecipes.length} receitas disponíveis</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recipes Grid */}
      <div className="max-w-4xl mx-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {countryRecipes.map((recipe) => (
            <button
              key={recipe.id}
              onClick={() => router.push(`/recipe/${recipe.id}`)}
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 text-left"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={recipe.imageUrl}
                  alt={recipe.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <h3 className="absolute bottom-4 left-4 right-4 text-2xl font-bold text-white">
                  {recipe.name}
                </h3>
              </div>
              
              <div className="p-4">
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{recipe.prepTime} min</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <ChefHat className="w-4 h-4" />
                    <span>{recipe.difficulty}</span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {countryRecipes.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600">Nenhuma receita disponível ainda</p>
          </div>
        )}
      </div>
    </div>
  );
}
