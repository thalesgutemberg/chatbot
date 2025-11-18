import { Upload, Brain, Link2, MessageCircle } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      icon: Upload,
      title: 'Envie seus dados',
      description: 'Compartilhe FAQ, catálogo de produtos, políticas da empresa e scripts de atendimento.',
    },
    {
      icon: Brain,
      title: 'IA personalizada',
      description: 'Nossa inteligência artificial é treinada especificamente para o seu negócio.',
    },
    {
      icon: Link2,
      title: 'Integração simples',
      description: 'Conecte o chatbot ao seu site, WhatsApp ou outros canais em minutos.',
    },
    {
      icon: MessageCircle,
      title: 'Atendimento inteligente',
      description: 'Seus clientes recebem respostas rápidas, precisas e personalizadas 24/7.',
    },
  ];

  return (
    <section id="como-funciona" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Como funciona
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Em apenas 4 passos simples, você terá sua própria IA atendendo clientes
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="relative">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl flex items-center justify-center shadow-lg">
                    <step.icon size={32} className="text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {index + 1}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </div>

              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[60%] w-full h-0.5 bg-gradient-to-r from-blue-600 to-transparent"></div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a
            href="https://wa.me/5511999999999?text=Quero%20saber%20mais%20sobre%20como%20funciona"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-blue-600 text-white px-8 py-4 rounded-full hover:bg-blue-700 transition-all font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            Ver demonstração
          </a>
        </div>
      </div>
    </section>
  );
}
