import { Clock, TrendingUp, Users, CheckCircle, BarChart3, Headphones } from 'lucide-react';

export default function Benefits() {
  const benefits = [
    {
      icon: Clock,
      title: 'Atendimento 24/7',
      description: 'Sua IA nunca dorme. Atenda clientes a qualquer hora, todos os dias da semana.',
    },
    {
      icon: Users,
      title: 'Redução de fila',
      description: 'Elimine tempo de espera e responda múltiplos clientes simultaneamente.',
    },
    {
      icon: TrendingUp,
      title: 'Aumento de vendas',
      description: 'Conversões mais rápidas com respostas imediatas e recomendações inteligentes.',
    },
    {
      icon: CheckCircle,
      title: 'Padronização',
      description: 'Atendimento consistente e alinhado com as políticas da sua empresa.',
    },
    {
      icon: BarChart3,
      title: 'Dados e relatórios',
      description: 'Acesse métricas detalhadas de todas as conversas e interações.',
    },
    {
      icon: Headphones,
      title: 'Menos sobrecarga',
      description: 'Libere sua equipe para focar em atendimentos complexos e estratégicos.',
    },
  ];

  return (
    <section id="beneficios" className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Benefícios para seu negócio
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Transforme a experiência do cliente e otimize resultados com IA
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center mb-6">
                <benefit.icon size={28} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
              <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white rounded-2xl p-8 md:p-12 shadow-xl">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent mb-2">
                90%
              </div>
              <p className="text-gray-600 font-medium">Redução no tempo de resposta</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent mb-2">
                24/7
              </div>
              <p className="text-gray-600 font-medium">Disponibilidade contínua</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent mb-2">
                3x
              </div>
              <p className="text-gray-600 font-medium">Mais conversões</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
