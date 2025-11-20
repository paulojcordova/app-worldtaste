'use client';

import { useRouter } from 'next/navigation';
import { useUser } from '@/contexts/UserContext';
import { Globe, ChefHat, Sparkles, ShoppingCart, Crown } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function HomePage() {
  const router = useRouter();
  const { user } = useUser();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const menuItems = [
    {
      icon: Globe,
      title: 'Explorar Países',
      description: 'Descubra receitas do mundo',
      color: 'from-[#FF7043] to-[#FF8A65]',
      route: '/countries',
    },
    {
      icon: ChefHat,
      title: 'Cozinhar com o que tenho',
      description: 'Receitas com seus ingredientes',
      color: 'from-[#4CAF50] to-[#66BB6A]',
      route: '/cook-with',
    },
    {
      icon: Sparkles,
      title: 'Recomendações',
      description: 'Personalizadas para você',
      color: 'from-[#FF7043] to-[#4CAF50]',
      route: '/recommendations',
    },
    {
      icon: ShoppingCart,
      title: 'Lista de Compras',
      description: mounted ? `${user.shoppingList.length} itens` : 'Carregando...',
      color: 'from-[#4CAF50] to-[#FF7043]',
      route: '/shopping-list',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#FF7043] to-[#FF8A65] text-white p-6 rounded-b-3xl shadow-lg">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-3xl font-bold">WorldTaste</h1>
            {mounted && !user.isPro && (
              <button
                onClick={() => router.push('/paywall')}
                className="bg-white/20 hover:bg-white/30 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2 transition-all"
              >
                <Crown className="w-4 h-4" />
                <span className="text-sm font-medium">Upgrade PRO</span>
              </button>
            )}
          </div>
          <p className="text-white/90">Explore receitas do mundo inteiro</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {menuItems.map((item, index) => (
            <button
              key={index}
              onClick={() => router.push(item.route)}
              className="group relative overflow-hidden bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
              
              <div className="relative">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4 shadow-lg`}>
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                
                <h2 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h2>
                <p className="text-gray-600">{item.description}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Quick Stats */}
        {mounted && (
          <div className="mt-8 bg-white rounded-3xl p-6 shadow-lg">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Suas Estatísticas</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-[#FF7043]">{user.favorites.length}</div>
                <div className="text-sm text-gray-600">Favoritos</div>
                {!user.isPro && (
                  <div className="text-xs text-gray-400 mt-1">Máx: 10</div>
                )}
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#4CAF50]">{user.shoppingList.length}</div>
                <div className="text-sm text-gray-600">Lista</div>
                {!user.isPro && (
                  <div className="text-xs text-gray-400 mt-1">Máx: 20</div>
                )}
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#FF7043]">
                  {user.preferences.favoriteCountries.length}
                </div>
                <div className="text-sm text-gray-600">Países</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
