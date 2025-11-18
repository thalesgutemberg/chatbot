import { Database, Sparkles, Share2, ShoppingBag, TrendingUp, PieChart } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Database,
      title: 'Treinamento personalizado',
      description: 'IA treinada com dados exclusivos da sua empresa: catálogo, FAQ e documentos internos.',
    },
    {
      icon: Sparkles,
      title: 'Respostas sob medida',
      description: 'Cada empresa tem sua própria IA com respostas alinhadas ao seu negócio.',
    },
    {
      icon: Share2,
      title: 'Múltiplos canais',
      description: 'Integração com site, WhatsApp, Instagram, Facebook Messenger e mais.',
    },
    {
      icon: ShoppingBag,
      title: 'Recomendações inteligentes',
      description: 'Sugestão automática de produtos e serviços baseada nas perguntas do cliente.',
    },
    {
      icon: TrendingUp,
      title: 'Funil de vendas automatizado',
      description: 'Do primeiro contato ao fechamento, guie o cliente pela jornada de compra.',
    },
    {
      icon: PieChart,
      title: 'Painel completo',
      description: 'Relatórios com número de atendimentos, horários de pico e métricas de conversão.',
    },
  ];

  return (
    <section id="recursos" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Recursos poderosos
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Tecnologia de ponta para elevar seu atendimento ao próximo nível
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-gray-50 to-white border-2 border-gray-200 rounded-2xl p-8 hover:border-blue-600 transition-all hover:shadow-xl"
            >
              <div className="w-14 h-14 bg-blue-100 group-hover:bg-blue-600 rounded-xl flex items-center justify-center mb-6 transition-colors">
                <feature.icon size={28} className="text-blue-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 md:p-12 text-white">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Integrações nativas
              </h3>
              <p className="text-blue-100 leading-relaxed mb-6">
                Conecte seu chatbot aos principais canais de comunicação e plataformas de e-commerce sem complicação.
              </p>
              <a
                href="https://wa.me/5511999999999?text=Quero%20saber%20sobre%20integra%C3%A7%C3%B5es"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-white text-blue-600 px-6 py-3 rounded-full hover:bg-blue-50 transition-all font-semibold"
              >
                Ver integrações disponíveis
              </a>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {['WhatsApp', 'Instagram', 'Facebook', 'Site', 'Email', 'Telegram'].map((channel, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20"
                >
                  <div className="w-10 h-10 bg-white/20 rounded-full mx-auto mb-2"></div>
                  <p className="text-sm font-medium">{channel}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
