'use client';

import { useRouter } from 'next/navigation';
import { useUser } from '@/contexts/UserContext';
import { countries } from '@/lib/db';
import { FREE_LIMITS } from '@/lib/types';
import { ArrowLeft, Lock } from 'lucide-react';

export default function CountriesPage() {
  const router = useRouter();
  const { user } = useUser();

  const handleCountryClick = (countryId: string, isPremium: boolean) => {
    if (isPremium && !user.isPro) {
      router.push('/paywall');
      return;
    }
    router.push(`/countries/${countryId}`);
  };

  const freeCountries = countries.filter(c => !c.isPremium);
  const premiumCountries = countries.filter(c => c.isPremium);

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
          <h1 className="text-3xl font-bold mb-2">Explorar Países</h1>
          <p className="text-white/90">
            {user.isPro ? 'Todos os países liberados' : `${FREE_LIMITS.countries} países gratuitos`}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto p-6">
        {/* Free Countries */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Países Gratuitos</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {freeCountries.map((country) => (
              <button
                key={country.id}
                onClick={() => handleCountryClick(country.id, false)}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                <div className="text-6xl mb-3">{country.flag}</div>
                <h3 className="text-lg font-bold text-gray-800">{country.name}</h3>
              </button>
            ))}
          </div>
        </div>

        {/* Premium Countries */}
        {!user.isPro && (
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Lock className="w-5 h-5 text-[#FF7043]" />
              <h2 className="text-xl font-bold text-gray-800">Países Premium</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {premiumCountries.map((country) => (
                <button
                  key={country.id}
                  onClick={() => handleCountryClick(country.id, true)}
                  className="relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 opacity-75"
                >
                  <div className="absolute top-2 right-2 bg-[#FF7043] text-white p-1 rounded-full">
                    <Lock className="w-4 h-4" />
                  </div>
                  <div className="text-6xl mb-3 grayscale">{country.flag}</div>
                  <h3 className="text-lg font-bold text-gray-800">{country.name}</h3>
                  <p className="text-xs text-[#FF7043] mt-2 font-medium">PRO</p>
                </button>
              ))}
            </div>
            
            <div className="mt-6 bg-gradient-to-r from-[#FF7043] to-[#FF8A65] rounded-2xl p-6 text-white text-center">
              <h3 className="text-xl font-bold mb-2">Desbloqueie Todos os Países</h3>
              <p className="mb-4 text-white/90">Acesse receitas de todo o mundo com WorldTaste PRO</p>
              <button
                onClick={() => router.push('/paywall')}
                className="bg-white text-[#FF7043] font-bold py-3 px-8 rounded-full hover:bg-gray-100 transition-all"
              >
                Ver Planos PRO
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
