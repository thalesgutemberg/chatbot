import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Carolina Mendes',
      role: 'Diretora de Marketing',
      company: 'TechStore E-commerce',
      text: 'Em apenas 2 meses, aumentamos nossas conversões em 45%. O chatbot responde dúvidas técnicas sobre produtos com precisão impressionante, e nossos clientes adoram a agilidade no atendimento.',
      rating: 5,
    },
    {
      name: 'Roberto Silva',
      role: 'Proprietário',
      company: 'Consultoria Jurídica RS',
      text: 'Antes, perdíamos clientes que entravam em contato fora do horário comercial. Agora, a IA qualifica os leads 24/7, agenda consultas e responde as dúvidas iniciais. Nossa equipe só atende casos já pré-qualificados.',
      rating: 5,
    },
    {
      name: 'Fernanda Costa',
      role: 'Gerente de Atendimento',
      company: 'Clínica Saúde Integral',
      text: 'Reduzimos o tempo de resposta de horas para segundos. O chatbot gerencia agendamentos, confirmações e reagendamentos automaticamente. Nossa equipe agora foca no que realmente importa: cuidar dos pacientes.',
      rating: 5,
    },
  ];

  return (
    <section id="depoimentos" className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            O que nossos clientes dizem
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Empresas reais transformando resultados com nossa IA
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1"
            >
              <div className="flex items-center mb-6">
                <Quote size={40} className="text-blue-600 opacity-20" />
              </div>

              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={20} className="text-yellow-400 fill-current" />
                ))}
              </div>

              <p className="text-gray-700 leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>

              <div className="flex items-center pt-6 border-t border-gray-200">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {testimonial.name.charAt(0)}
                </div>
                <div className="ml-4">
                  <div className="font-bold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                  <div className="text-sm text-blue-600 font-medium">{testimonial.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a
            href="https://wa.me/5511999999999?text=Quero%20ver%20mais%20casos%20de%20sucesso"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-blue-600 text-white px-8 py-4 rounded-full hover:bg-blue-700 transition-all font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            Ver mais casos de sucesso
          </a>
        </div>
      </div>
    </section>
  );
}
