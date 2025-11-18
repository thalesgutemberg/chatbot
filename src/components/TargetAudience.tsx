import { ShoppingCart, Briefcase, Building2, Store } from 'lucide-react';

export default function TargetAudience() {
  const audiences = [
    {
      icon: ShoppingCart,
      title: 'E-commerces',
      description: 'Recomende produtos, tire dúvidas sobre estoque e feche vendas automaticamente.',
    },
    {
      icon: Briefcase,
      title: 'Prestadores de serviço',
      description: 'Agende consultas, informe valores e qualifique leads enquanto você trabalha.',
    },
    {
      icon: Building2,
      title: 'Clínicas e escritórios',
      description: 'Gerencie agendamentos, confirme consultas e responda perguntas frequentes.',
    },
    {
      icon: Store,
      title: 'Pequenas e médias empresas',
      description: 'Escale seu atendimento sem aumentar custos com equipe.',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-blue-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Para quem é
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Soluções de IA para empresas de todos os tamanhos e segmentos
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {audiences.map((audience, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 border-2 border-transparent hover:border-blue-600"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl flex items-center justify-center mb-6">
                <audience.icon size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{audience.title}</h3>
              <p className="text-gray-600 leading-relaxed">{audience.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 md:p-12 text-white text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Do pequeno negócio à grande corporação
          </h3>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Nossa tecnologia se adapta ao tamanho e necessidades da sua empresa, crescendo junto com você.
          </p>
          <a
            href="https://wa.me/5511999999999?text=Quero%20uma%20solu%C3%A7%C3%A3o%20para%20minha%20empresa"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-blue-600 px-8 py-4 rounded-full hover:bg-blue-50 transition-all font-semibold shadow-lg"
          >
            Solicitar proposta personalizada
          </a>
        </div>
      </div>
    </section>
  );
}
