import { Sparkles, ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iIzRhOWZmZiIgc3Ryb2tlLXdpZHRoPSIuNSIgb3BhY2l0eT0iLjEiLz48L2c+PC9zdmc+')] opacity-10"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm text-white px-6 py-3 rounded-full text-sm font-medium mb-8">
            <Sparkles size={20} />
            <span>Comece hoje mesmo</span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            Pronto para ter sua própria IA atendendo seus clientes?
          </h2>

          <p className="text-xl md:text-2xl text-blue-100 mb-12 leading-relaxed">
            Comece hoje mesmo e veja o impacto de um atendimento automático, rápido e inteligente no seu negócio.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <a
              href="https://wa.me/5511999999999?text=Quero%20come%C3%A7ar%20agora"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white text-blue-600 px-8 py-4 rounded-full hover:bg-blue-50 transition-all font-bold text-lg shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 flex items-center space-x-2"
            >
              <span>Começar agora</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="https://wa.me/5511999999999?text=Quero%20agendar%20uma%20demonstra%C3%A7%C3%A3o"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-transparent text-white px-8 py-4 rounded-full hover:bg-white/10 transition-all font-bold text-lg border-2 border-white"
            >
              Agendar demonstração
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-8 pt-12 border-t border-white/20">
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">14 dias</div>
              <p className="text-blue-100">Teste grátis</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">24/7</div>
              <p className="text-blue-100">Atendimento contínuo</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">5 min</div>
              <p className="text-blue-100">Para começar</p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-10 left-10 w-40 h-40 bg-blue-400 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-10 right-10 w-60 h-60 bg-blue-300 rounded-full blur-3xl opacity-20"></div>
    </section>
  );
}
