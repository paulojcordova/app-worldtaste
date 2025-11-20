'use client';

import { useRouter } from 'next/navigation';
import { useUser } from '@/contexts/UserContext';
import { recipes, countries } from '@/lib/db';
import { ArrowLeft, Clock, ChefHat, Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function RecommendationsPage() {
  const router = useRouter();
  const { user } = useUser();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Filter recipes based on user preferences
  const getRecommendations = () => {
    let recommended = recipes.filter(recipe => {
      // Filter by favorite countries
      if (user.preferences.favoriteCountries.length > 0) {
        if (!user.preferences.favoriteCountries.includes(recipe.countryId)) {
          return false;
        }
      }

      // Filter by available time
      if (user.preferences.availableTime) {
        const timeMap: { [key: string]: number } = {
          'Menos de 30 min': 30,
          '30-60 min': 60,
          '1-2 horas': 120,
          'Mais de 2 horas': 999,
        };
        const maxTime = timeMap[user.preferences.availableTime] || 999;
        if (recipe.prepTime > maxTime) {
          return false;
        }
      }

      // Filter premium recipes for free users
      if (!user.isPro && recipe.isPremium) {
        return false;
      }

      return true;
    });

    // Limit recommendations for free users
    if (!user.isPro) {
      recommended = recommended.slice(0, 6);
    }

    return recommended;
  };

  const recommendations = mounted ? getRecommendations() : [];

  const getCountryName = (countryId: string) => {
    return countries.find(c => c.id === countryId)?.name || 'Desconhecido';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#FF7043] via-[#FF8A65] to-[#4CAF50] text-white p-6 sticky top-0 z-10 shadow-lg">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 mb-4 hover:opacity-80 transition-opacity"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Voltar</span>
          </button>
          <div className="flex items-center gap-3 mb-2">
            <Sparkles className="w-8 h-8" />
            <h1 className="text-3xl font-bold">Recomendações</h1>
          </div>
          <p className="text-white/90">
            {mounted ? (
              user.isPro
                ? 'Receitas personalizadas ilimitadas'
                : `${recommendations.length} receitas recomendadas`
            ) : (
              'Carregando recomendações...'
            )}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto p-6">
        {/* Preferences Summary */}
        {mounted && (
          <div className="bg-white rounded-3xl p-6 shadow-lg mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Suas Preferências</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600 mb-2">Países Favoritos:</p>
                <div className="flex flex-wrap gap-2">
                  {user.preferences.favoriteCountries.length > 0 ? (
                    user.preferences.favoriteCountries.map(countryId => (
                      <span
                        key={countryId}
                        className="bg-[#FF7043]/10 text-[#FF7043] px-3 py-1 rounded-full text-sm"
                      >
                        {getCountryName(countryId)}
                      </span>
                    ))
                  ) : (
                    <span className="text-gray-400 text-sm">Nenhum selecionado</span>
                  )}
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2">Tipos de Comida:</p>
                <div className="flex flex-wrap gap-2">
                  {user.preferences.foodTypes.length > 0 ? (
                    user.preferences.foodTypes.map(type => (
                      <span
                        key={type}
                        className="bg-[#4CAF50]/10 text-[#4CAF50] px-3 py-1 rounded-full text-sm"
                      >
                        {type}
                      </span>
                    ))
                  ) : (
                    <span className="text-gray-400 text-sm">Nenhum selecionado</span>
                  )}
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2">Tempo Disponível:</p>
                <span className="bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-800">
                  {user.preferences.availableTime || 'Não definido'}
                </span>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-2">Restrições:</p>
                <div className="flex flex-wrap gap-2">
                  {user.preferences.restrictions.length > 0 ? (
                    user.preferences.restrictions.map(restriction => (
                      <span
                        key={restriction}
                        className="bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-800"
                      >
                        {restriction}
                      </span>
                    ))
                  ) : (
                    <span className="text-gray-400 text-sm">Nenhuma</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Recommendations */}
        {!mounted ? (
          <div className="text-center py-12 bg-white rounded-3xl shadow-lg">
            <Sparkles className="w-16 h-16 text-gray-300 mx-auto mb-4 animate-pulse" />
            <p className="text-gray-600">Carregando recomendações...</p>
          </div>
        ) : recommendations.length > 0 ? (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Receitas Recomendadas para Você
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {recommendations.map(recipe => (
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
                    <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{recipe.prepTime} min</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <ChefHat className="w-4 h-4" />
                        <span>{recipe.difficulty}</span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-500">{getCountryName(recipe.countryId)}</p>
                  </div>
                </button>
              ))}
            </div>

            {!user.isPro && recommendations.length >= 6 && (
              <div className="mt-6 bg-gradient-to-r from-[#FF7043] to-[#4CAF50] rounded-2xl p-6 text-white text-center">
                <h3 className="text-xl font-bold mb-2">Quer mais recomendações?</h3>
                <p className="mb-4 text-white/90">
                  Upgrade para PRO e receba recomendações ilimitadas e personalizadas
                </p>
                <button
                  onClick={() => router.push('/paywall')}
                  className="bg-white text-[#FF7043] font-bold py-3 px-8 rounded-full hover:bg-gray-100 transition-all"
                >
                  Ver Planos PRO
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-3xl shadow-lg">
            <Sparkles className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 mb-2">Nenhuma recomendação disponível</p>
            <p className="text-sm text-gray-500 mb-4">
              Complete suas preferências no quiz para receber recomendações personalizadas
            </p>
            <button
              onClick={() => router.push('/onboarding')}
              className="bg-[#FF7043] text-white font-bold py-3 px-6 rounded-full hover:bg-[#FF5722] transition-all"
            >
              Refazer Quiz
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
