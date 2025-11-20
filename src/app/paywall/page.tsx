'use client';

import { useRouter } from 'next/navigation';
import { useUser } from '@/contexts/UserContext';
import { Crown, Check, X } from 'lucide-react';

export default function PaywallPage() {
  const router = useRouter();
  const { upgradeToPro } = useUser();

  const handleUpgrade = (plan: 'monthly' | 'annual') => {
    // Simulação de upgrade (em produção, integrar com sistema de pagamento)
    upgradeToPro();
    alert(`Parabéns! Você agora é WorldTaste PRO (${plan === 'monthly' ? 'Mensal' : 'Anual'})`);
    router.push('/home');
  };

  const features = [
    { text: 'Todos os países desbloqueados', included: true },
    { text: 'Todas as receitas premium', included: true },
    { text: 'Sem anúncios', included: true },
    { text: 'Lista de compras ilimitada', included: true },
    { text: 'Modo Cozinhar avançado', included: true },
    { text: 'Recomendações completas', included: true },
    { text: 'Novas receitas semanais', included: true },
    { text: 'Suporte prioritário', included: true },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FF7043] to-[#FF8A65] p-6 flex items-center justify-center">
      <div className="max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full mb-4 shadow-2xl">
            <Crown className="w-10 h-10 text-[#FF7043]" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">WorldTaste PRO</h1>
          <p className="text-white/90 text-lg">Desbloqueie todo o potencial do app</p>
        </div>

        {/* Features */}
        <div className="bg-white rounded-3xl p-8 shadow-2xl mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Benefícios Inclusos</h2>
          <div className="space-y-4">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-[#4CAF50] flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <span className="text-gray-700">{feature.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing Plans */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {/* Monthly Plan */}
          <div className="bg-white rounded-3xl p-6 shadow-2xl">
            <div className="text-center mb-4">
              <h3 className="text-xl font-bold text-gray-800 mb-2">Mensal</h3>
              <div className="flex items-baseline justify-center gap-1">
                <span className="text-4xl font-bold text-[#FF7043]">€4,99</span>
                <span className="text-gray-600">/mês</span>
              </div>
            </div>
            <button
              onClick={() => handleUpgrade('monthly')}
              className="w-full bg-gradient-to-r from-[#FF7043] to-[#FF8A65] text-white font-bold py-4 px-6 rounded-2xl hover:shadow-lg transition-all"
            >
              Assinar Mensal
            </button>
          </div>

          {/* Annual Plan */}
          <div className="bg-gradient-to-br from-[#4CAF50] to-[#66BB6A] rounded-3xl p-6 shadow-2xl relative overflow-hidden">
            <div className="absolute top-3 right-3 bg-white text-[#4CAF50] text-xs font-bold px-3 py-1 rounded-full">
              ECONOMIZE 33%
            </div>
            <div className="text-center mb-4">
              <h3 className="text-xl font-bold text-white mb-2">Anual</h3>
              <div className="flex items-baseline justify-center gap-1">
                <span className="text-4xl font-bold text-white">€39,99</span>
                <span className="text-white/80">/ano</span>
              </div>
              <p className="text-white/80 text-sm mt-1">€3,33/mês</p>
            </div>
            <button
              onClick={() => handleUpgrade('annual')}
              className="w-full bg-white text-[#4CAF50] font-bold py-4 px-6 rounded-2xl hover:bg-gray-50 transition-all"
            >
              Assinar Anual
            </button>
          </div>
        </div>

        {/* Free Option */}
        <button
          onClick={() => router.back()}
          className="w-full bg-white/20 backdrop-blur-sm text-white font-medium py-3 px-6 rounded-2xl hover:bg-white/30 transition-all"
        >
          Continuar com anúncios
        </button>

        {/* Comparison */}
        <div className="mt-8 bg-white/10 backdrop-blur-sm rounded-2xl p-6">
          <h3 className="text-white font-bold mb-4 text-center">Versão Gratuita vs PRO</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="text-white/80">
              <div className="flex items-center gap-2 mb-2">
                <X className="w-4 h-4" />
                <span>5 países apenas</span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <X className="w-4 h-4" />
                <span>Máx 20 itens na lista</span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <X className="w-4 h-4" />
                <span>Com anúncios</span>
              </div>
              <div className="flex items-center gap-2">
                <X className="w-4 h-4" />
                <span>Máx 10 favoritos</span>
              </div>
            </div>
            <div className="text-white">
              <div className="flex items-center gap-2 mb-2">
                <Check className="w-4 h-4" />
                <span>Todos os países</span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <Check className="w-4 h-4" />
                <span>Lista ilimitada</span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <Check className="w-4 h-4" />
                <span>Sem anúncios</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4" />
                <span>Favoritos ilimitados</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
