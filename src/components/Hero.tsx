import { MessageSquare, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section id="inicio" className="pt-24 pb-16 md:pt-32 md:pb-24 bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
              <Sparkles size={16} />
              <span>Tecnologia de Inteligência Artificial</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Seu próprio <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">Chatbot com IA</span>, treinado nos dados da sua empresa
            </h1>

            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
              Atenda clientes 24/7, responda dúvidas, recomende produtos e feche vendas automaticamente, com uma inteligência artificial personalizada para o seu negócio.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                to="/chat"
                className="bg-gray-100 text-gray-700 px-8 py-4 rounded-full hover:bg-gray-200 transition-all font-semibold text-center border-2 border-gray-300 flex items-center justify-center space-x-2"
              >
                <MessageSquare size={20} />
                <span>Experimentar Chat</span>
              </Link>
              <a
                href="https://wa.me/5511999999999?text=Quero%20testar%20gr%C3%A1tis"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 text-white px-8 py-4 rounded-full hover:bg-blue-700 transition-all font-semibold text-center shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Testar grátis
              </a>
              <a
                href="https://wa.me/5511999999999?text=Gostaria%20de%20falar%20com%20um%20especialista"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-blue-600 px-8 py-4 rounded-full hover:bg-gray-50 transition-all font-semibold text-center border-2 border-blue-600"
              >
                Falar com especialista
              </a>
            </div>

            <div className="flex items-center space-x-8 pt-4 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>Sem cartão de crédito</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>Configuração em minutos</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 shadow-2xl">
              <div className="bg-white rounded-xl p-6 space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex-shrink-0"></div>
                  <div className="flex-1 space-y-2">
                    <div className="bg-gray-100 rounded-2xl rounded-tl-none p-3">
                      <p className="text-sm text-gray-700">Olá! Gostaria de saber mais sobre seus produtos</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start space-x-3 justify-end">
                  <div className="flex-1 space-y-2">
                    <div className="bg-blue-600 text-white rounded-2xl rounded-tr-none p-3 ml-auto max-w-[85%]">
                      <p className="text-sm">Olá! Claro, temos várias opções. Qual categoria te interessa?</p>
                    </div>
                  </div>
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <MessageSquare size={20} className="text-white" />
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex-shrink-0"></div>
                  <div className="flex-1 space-y-2">
                    <div className="bg-gray-100 rounded-2xl rounded-tl-none p-3">
                      <p className="text-sm text-gray-700">Produtos para empresas</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start space-x-3 justify-end">
                  <div className="flex-1 space-y-2">
                    <div className="bg-blue-600 text-white rounded-2xl rounded-tr-none p-3 ml-auto max-w-[85%]">
                      <p className="text-sm">Perfeito! Temos soluções B2B com descontos especiais...</p>
                    </div>
                  </div>
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <MessageSquare size={20} className="text-white" />
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-center space-x-2 text-white text-sm">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span>IA respondendo em tempo real</span>
              </div>
            </div>

            <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-200 rounded-full blur-3xl opacity-50"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-blue-300 rounded-full blur-3xl opacity-50"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
