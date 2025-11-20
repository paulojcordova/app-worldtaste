'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/contexts/UserContext';
import { countries, foodTypes, restrictions, timeOptions } from '@/lib/db';
import { ChevronRight, Check } from 'lucide-react';

export default function OnboardingPage() {
  const router = useRouter();
  const { updatePreferences } = useUser();
  const [step, setStep] = useState(0);
  const [selectedCountries, setSelectedCountries] = useState<string[]>([]);
  const [selectedFoodTypes, setSelectedFoodTypes] = useState<string[]>([]);
  const [selectedRestrictions, setSelectedRestrictions] = useState<string[]>([]);
  const [selectedTime, setSelectedTime] = useState('');

  const welcomeMessages = [
    'Explore receitas do mundo inteiro',
    'Cozinhe com o que já tem em casa',
    'Receitas recomendadas para você',
  ];

  const toggleSelection = (item: string, list: string[], setter: (list: string[]) => void) => {
    if (list.includes(item)) {
      setter(list.filter(i => i !== item));
    } else {
      setter([...list, item]);
    }
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      updatePreferences({
        favoriteCountries: selectedCountries,
        foodTypes: selectedFoodTypes,
        restrictions: selectedRestrictions,
        availableTime: selectedTime,
        completedOnboarding: true,
      });
      router.push('/home');
    }
  };

  const canProceed = () => {
    if (step === 1) return selectedCountries.length > 0;
    if (step === 2) return selectedFoodTypes.length > 0;
    if (step === 4) return selectedTime !== '';
    return true;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FF7043] to-[#FF8A65] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {step === 0 ? (
          <div className="bg-white rounded-3xl p-8 shadow-2xl text-center space-y-8">
            <div className="text-6xl mb-4">🌍</div>
            <h1 className="text-4xl font-bold text-[#000000] mb-2">WorldTaste</h1>
            <p className="text-lg text-gray-600 mb-8">Receitas do Mundo</p>
            
            <div className="space-y-6">
              {welcomeMessages.map((msg, idx) => (
                <div key={idx} className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl">
                  <div className="w-10 h-10 rounded-full bg-[#4CAF50] flex items-center justify-center flex-shrink-0">
                    <Check className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-left text-gray-800 font-medium">{msg}</p>
                </div>
              ))}
            </div>

            <button
              onClick={handleNext}
              className="w-full bg-[#FF7043] hover:bg-[#FF5722] text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
            >
              Começar
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-8 shadow-2xl">
            <div className="mb-6">
              <div className="flex gap-2 mb-4">
                {[1, 2, 3, 4].map((s) => (
                  <div
                    key={s}
                    className={`h-2 flex-1 rounded-full transition-all ${
                      s <= step ? 'bg-[#4CAF50]' : 'bg-gray-200'
                    }`}
                  />
                ))}
              </div>
            </div>

            {step === 1 && (
              <div>
                <h2 className="text-2xl font-bold text-[#000000] mb-2">Países Favoritos</h2>
                <p className="text-gray-600 mb-6">Escolha seus países preferidos</p>
                <div className="grid grid-cols-2 gap-3 max-h-96 overflow-y-auto">
                  {countries.slice(0, 8).map((country) => (
                    <button
                      key={country.id}
                      onClick={() => toggleSelection(country.id, selectedCountries, setSelectedCountries)}
                      className={`p-4 rounded-2xl border-2 transition-all ${
                        selectedCountries.includes(country.id)
                          ? 'border-[#4CAF50] bg-green-50'
                          : 'border-gray-200 hover:border-[#FF7043]'
                      }`}
                    >
                      <div className="text-4xl mb-2">{country.flag}</div>
                      <div className="text-sm font-medium text-gray-800">{country.name}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h2 className="text-2xl font-bold text-[#000000] mb-2">Tipos de Comida</h2>
                <p className="text-gray-600 mb-6">O que você gosta de cozinhar?</p>
                <div className="space-y-3">
                  {foodTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => toggleSelection(type, selectedFoodTypes, setSelectedFoodTypes)}
                      className={`w-full p-4 rounded-2xl border-2 transition-all text-left flex items-center justify-between ${
                        selectedFoodTypes.includes(type)
                          ? 'border-[#4CAF50] bg-green-50'
                          : 'border-gray-200 hover:border-[#FF7043]'
                      }`}
                    >
                      <span className="font-medium text-gray-800">{type}</span>
                      {selectedFoodTypes.includes(type) && (
                        <Check className="w-5 h-5 text-[#4CAF50]" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <h2 className="text-2xl font-bold text-[#000000] mb-2">Restrições Alimentares</h2>
                <p className="text-gray-600 mb-6">Alguma restrição? (opcional)</p>
                <div className="space-y-3">
                  {restrictions.map((restriction) => (
                    <button
                      key={restriction}
                      onClick={() => toggleSelection(restriction, selectedRestrictions, setSelectedRestrictions)}
                      className={`w-full p-4 rounded-2xl border-2 transition-all text-left flex items-center justify-between ${
                        selectedRestrictions.includes(restriction)
                          ? 'border-[#4CAF50] bg-green-50'
                          : 'border-gray-200 hover:border-[#FF7043]'
                      }`}
                    >
                      <span className="font-medium text-gray-800">{restriction}</span>
                      {selectedRestrictions.includes(restriction) && (
                        <Check className="w-5 h-5 text-[#4CAF50]" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 4 && (
              <div>
                <h2 className="text-2xl font-bold text-[#000000] mb-2">Tempo Disponível</h2>
                <p className="text-gray-600 mb-6">Quanto tempo você tem para cozinhar?</p>
                <div className="space-y-3">
                  {timeOptions.map((time) => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`w-full p-4 rounded-2xl border-2 transition-all text-left flex items-center justify-between ${
                        selectedTime === time
                          ? 'border-[#4CAF50] bg-green-50'
                          : 'border-gray-200 hover:border-[#FF7043]'
                      }`}
                    >
                      <span className="font-medium text-gray-800">{time}</span>
                      {selectedTime === time && (
                        <Check className="w-5 h-5 text-[#4CAF50]" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-3 mt-8">
              {step > 1 && (
                <button
                  onClick={() => setStep(step - 1)}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-4 px-6 rounded-2xl transition-all"
                >
                  Voltar
                </button>
              )}
              <button
                onClick={handleNext}
                disabled={!canProceed()}
                className={`flex-1 font-bold py-4 px-6 rounded-2xl transition-all flex items-center justify-center gap-2 ${
                  canProceed()
                    ? 'bg-[#FF7043] hover:bg-[#FF5722] text-white'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                {step === 4 ? 'Finalizar' : 'Próximo'}
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
