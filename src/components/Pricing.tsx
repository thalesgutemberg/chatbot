import { Check, Zap, Rocket, Building } from 'lucide-react';

export default function Pricing() {
  const plans = [
    {
      icon: Zap,
      name: 'Starter',
      description: 'Ideal para pequenas empresas',
      price: '197',
      features: [
        'Até 1.000 atendimentos/mês',
        '1 canal de integração',
        'Treinamento básico da IA',
        'Painel de métricas',
        'Suporte por e-mail',
        'Atualizações automáticas',
      ],
      highlighted: false,
    },
    {
      icon: Rocket,
      name: 'Pro',
      description: 'Para empresas em crescimento',
      price: '497',
      features: [
        'Até 5.000 atendimentos/mês',
        '3 canais de integração',
        'Treinamento avançado da IA',
        'Painel completo + relatórios',
        'Suporte prioritário',
        'Personalizações extras',
        'API de integração',
      ],
      highlighted: true,
    },
    {
      icon: Building,
      name: 'Enterprise',
      description: 'Solução completa para grandes negócios',
      price: 'Personalizado',
      features: [
        'Atendimentos ilimitados',
        'Canais ilimitados',
        'IA totalmente personalizada',
        'Relatórios avançados e BI',
        'Suporte dedicado 24/7',
        'Integrações customizadas',
        'Onboarding completo',
        'SLA garantido',
      ],
      highlighted: false,
    },
  ];

  return (
    <section id="planos" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Planos e preços
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Escolha o plano ideal para o tamanho e necessidades do seu negócio
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-2xl p-8 ${
                plan.highlighted
                  ? 'bg-gradient-to-br from-blue-600 to-blue-800 text-white shadow-2xl scale-105 border-4 border-blue-400'
                  : 'bg-white text-gray-900 shadow-lg border-2 border-gray-200'
              } hover:shadow-2xl transition-all`}
            >
              {plan.highlighted && (
                <div className="text-center mb-4">
                  <span className="bg-white/20 text-white text-sm font-bold px-4 py-1 rounded-full">
                    MAIS POPULAR
                  </span>
                </div>
              )}

              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${
                plan.highlighted ? 'bg-white/20' : 'bg-blue-100'
              }`}>
                <plan.icon size={28} className={plan.highlighted ? 'text-white' : 'text-blue-600'} />
              </div>

              <h3 className={`text-2xl font-bold mb-2 ${plan.highlighted ? 'text-white' : 'text-gray-900'}`}>
                {plan.name}
              </h3>
              <p className={`mb-6 ${plan.highlighted ? 'text-blue-100' : 'text-gray-600'}`}>
                {plan.description}
              </p>

              <div className="mb-6">
                {plan.price === 'Personalizado' ? (
                  <div className={`text-3xl font-bold ${plan.highlighted ? 'text-white' : 'text-gray-900'}`}>
                    Sob consulta
                  </div>
                ) : (
                  <div className="flex items-baseline">
                    <span className={`text-4xl font-bold ${plan.highlighted ? 'text-white' : 'text-gray-900'}`}>
                      R$ {plan.price}
                    </span>
                    <span className={`ml-2 ${plan.highlighted ? 'text-blue-100' : 'text-gray-600'}`}>
                      /mês
                    </span>
                  </div>
                )}
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <Check
                      size={20}
                      className={`flex-shrink-0 mt-0.5 mr-3 ${
                        plan.highlighted ? 'text-white' : 'text-blue-600'
                      }`}
                    />
                    <span className={plan.highlighted ? 'text-blue-50' : 'text-gray-700'}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href={`https://wa.me/5511999999999?text=Quero%20assinar%20o%20plano%20${plan.name}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`block w-full py-4 rounded-full font-semibold text-center transition-all ${
                  plan.highlighted
                    ? 'bg-white text-blue-600 hover:bg-blue-50'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                } shadow-lg hover:shadow-xl`}
              >
                {plan.price === 'Personalizado' ? 'Solicitar proposta' : 'Assinar agora'}
              </a>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-4">
            Todos os planos incluem 14 dias de teste grátis, sem necessidade de cartão de crédito
          </p>
          <a
            href="https://wa.me/5511999999999?text=Tenho%20d%C3%BAvidas%20sobre%20os%20planos"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 font-semibold hover:text-blue-700 transition-colors"
          >
            Tem dúvidas? Fale com nosso time
          </a>
        </div>
      </div>
    </section>
  );
}
