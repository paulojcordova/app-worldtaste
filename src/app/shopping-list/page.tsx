'use client';

import { useRouter } from 'next/navigation';
import { useUser } from '@/contexts/UserContext';
import { FREE_LIMITS } from '@/lib/types';
import { ArrowLeft, Check, Trash2, ShoppingCart } from 'lucide-react';

export default function ShoppingListPage() {
  const router = useRouter();
  const { user, togglePurchased, removeItem, clearPurchased } = useUser();

  const maxItems = user.isPro ? 999 : FREE_LIMITS.shoppingListItems;
  const purchasedCount = user.shoppingList.filter(item => item.purchased).length;
  const pendingCount = user.shoppingList.length - purchasedCount;

  // Group items by category
  const groupedItems = user.shoppingList.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, typeof user.shoppingList>);

  const categories = Object.keys(groupedItems).sort();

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
          <div className="flex items-center gap-3 mb-2">
            <ShoppingCart className="w-8 h-8" />
            <h1 className="text-3xl font-bold">Lista de Compras</h1>
          </div>
          <p className="text-white/90">
            {user.isPro
              ? `${user.shoppingList.length} itens`
              : `${user.shoppingList.length}/${maxItems} itens`}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto p-6">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white rounded-2xl p-4 shadow-lg">
            <p className="text-sm text-gray-600 mb-1">Pendentes</p>
            <p className="text-3xl font-bold text-[#FF7043]">{pendingCount}</p>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-lg">
            <p className="text-sm text-gray-600 mb-1">Comprados</p>
            <p className="text-3xl font-bold text-[#4CAF50]">{purchasedCount}</p>
          </div>
        </div>

        {/* Limit Warning */}
        {!user.isPro && user.shoppingList.length >= maxItems && (
          <div className="bg-[#FF7043]/10 border border-[#FF7043] rounded-2xl p-4 mb-6">
            <p className="text-[#FF7043] font-medium mb-2">
              Limite de {maxItems} itens atingido!
            </p>
            <p className="text-sm text-gray-600 mb-3">
              Upgrade para PRO para lista ilimitada
            </p>
            <button
              onClick={() => router.push('/paywall')}
              className="bg-[#FF7043] text-white font-bold py-2 px-4 rounded-xl hover:bg-[#FF5722] transition-all text-sm"
            >
              Ver Planos PRO
            </button>
          </div>
        )}

        {/* Actions */}
        {user.shoppingList.length > 0 && (
          <div className="flex gap-3 mb-6">
            <button
              onClick={() => {
                user.shoppingList.forEach(item => {
                  if (!item.purchased) togglePurchased(item.id);
                });
              }}
              className="flex-1 bg-[#4CAF50] hover:bg-[#45a049] text-white font-bold py-3 px-4 rounded-2xl transition-all flex items-center justify-center gap-2"
            >
              <Check className="w-5 h-5" />
              Marcar Tudo
            </button>
            <button
              onClick={clearPurchased}
              disabled={purchasedCount === 0}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-4 rounded-2xl transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Trash2 className="w-5 h-5" />
              Remover Comprados
            </button>
          </div>
        )}

        {/* Shopping List */}
        {user.shoppingList.length > 0 ? (
          <div className="space-y-6">
            {categories.map(category => (
              <div key={category} className="bg-white rounded-3xl p-6 shadow-lg">
                <h2 className="text-xl font-bold text-gray-800 mb-4">{category}</h2>
                <div className="space-y-2">
                  {groupedItems[category].map(item => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-all"
                    >
                      <button
                        onClick={() => togglePurchased(item.id)}
                        className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all flex-shrink-0 ${
                          item.purchased
                            ? 'bg-[#4CAF50] border-[#4CAF50]'
                            : 'border-gray-300 hover:border-[#4CAF50]'
                        }`}
                      >
                        {item.purchased && <Check className="w-4 h-4 text-white" />}
                      </button>
                      
                      <span
                        className={`flex-1 ${
                          item.purchased ? 'line-through text-gray-400' : 'text-gray-800'
                        }`}
                      >
                        {item.ingredientName}
                      </span>
                      
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-gray-400 hover:text-red-500 transition-all p-2 rounded-lg hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-3xl shadow-lg">
            <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 mb-2">Lista vazia</p>
            <p className="text-sm text-gray-500 mb-4">
              Adicione ingredientes de receitas para começar
            </p>
            <button
              onClick={() => router.push('/countries')}
              className="bg-[#4CAF50] text-white font-bold py-3 px-6 rounded-full hover:bg-[#45a049] transition-all"
            >
              Explorar Receitas
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
