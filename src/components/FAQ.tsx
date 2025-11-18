import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Como a IA é treinada com os dados da minha empresa?',
      answer: 'Você compartilha documentos como FAQ, catálogo de produtos, políticas da empresa e scripts de atendimento. Nossa equipe processa essas informações e treina uma IA exclusiva para o seu negócio, garantindo respostas precisas e alinhadas com sua marca.',
    },
    {
      question: 'Preciso saber programar ou ter conhecimento técnico?',
      answer: 'Não! Nosso time cuida de toda a configuração e treinamento da IA. Você só precisa fornecer as informações do seu negócio. A interface é intuitiva e não requer conhecimento técnico para uso diário.',
    },
    {
      question: 'Posso integrar com meu site atual ou WhatsApp?',
      answer: 'Sim! Oferecemos integração com diversos canais: site (via widget ou chat), WhatsApp Business, Instagram, Facebook Messenger, Telegram e mais. A configuração é simples e nossa equipe te auxilia em todo o processo.',
    },
    {
      question: 'É seguro trabalhar com os dados da minha empresa?',
      answer: 'Absolutamente. Utilizamos criptografia de ponta a ponta, servidores seguros e seguimos rigorosos protocolos de proteção de dados (LGPD). Seus dados são exclusivos e jamais compartilhados com terceiros ou outras empresas.',
    },
    {
      question: 'A IA substitui totalmente o time humano?',
      answer: 'Não, ela complementa! A IA cuida de perguntas frequentes, qualificação de leads e atendimentos padrão 24/7. Sua equipe fica livre para focar em casos complexos, vendas estratégicas e situações que exigem toque humano. Você pode configurar quando transferir para um atendente.',
    },
    {
      question: 'Posso testar antes de assinar?',
      answer: 'Sim! Oferecemos 14 dias de teste grátis em todos os planos, sem necessidade de cartão de crédito. Você pode testar todas as funcionalidades e ver o impacto na prática antes de tomar sua decisão.',
    },
    {
      question: 'E se eu precisar fazer alterações na IA depois?',
      answer: 'Você pode solicitar atualizações e ajustes no treinamento da IA a qualquer momento. Novos produtos, mudanças de política ou expansão de serviços podem ser facilmente incorporados ao conhecimento do chatbot.',
    },
    {
      question: 'Quanto tempo leva para implementar?',
      answer: 'A implementação básica leva de 3 a 7 dias úteis, dependendo da complexidade do seu negócio. Isso inclui o treinamento da IA, testes e integração com seus canais. Planos Enterprise podem ter prazos personalizados.',
    },
  ];

  return (
    <section id="faq" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Perguntas frequentes
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Tire suas dúvidas sobre como funciona nossa solução de IA
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white border-2 border-gray-200 rounded-2xl overflow-hidden hover:border-blue-600 transition-colors"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <h3 className="text-lg font-bold text-gray-900 pr-8">{faq.question}</h3>
                <ChevronDown
                  size={24}
                  className={`flex-shrink-0 text-blue-600 transition-transform ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-4 text-lg">Ainda tem dúvidas?</p>
          <a
            href="https://wa.me/5511999999999?text=Tenho%20algumas%20d%C3%BAvidas"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-blue-600 text-white px-8 py-4 rounded-full hover:bg-blue-700 transition-all font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            Fale com nossa equipe
          </a>
        </div>
      </div>
    </section>
  );
}
