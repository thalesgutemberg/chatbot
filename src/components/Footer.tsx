import { Mail, Phone, Instagram, Linkedin, Facebook, Send } from 'lucide-react';
import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(`https://wa.me/5511999999999?text=Quero%20receber%20novidades%20sobre%20IA%20no%20e-mail%3A%20${email}`, '_blank');
    setEmail('');
  };

  const menuSections = [
    {
      title: 'Produto',
      links: [
        { label: 'Como funciona', href: '#como-funciona' },
        { label: 'Recursos', href: '#recursos' },
        { label: 'Benefícios', href: '#beneficios' },
        { label: 'Planos', href: '#planos' },
      ],
    },
    {
      title: 'Empresa',
      links: [
        { label: 'Sobre nós', href: '#inicio' },
        { label: 'Depoimentos', href: '#depoimentos' },
        { label: 'FAQ', href: '#faq' },
        { label: 'Contato', href: '#contato' },
      ],
    },
  ];

  return (
    <footer id="contato" className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent mb-4">
              Sua IA Comercial
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Transforme seu atendimento com inteligência artificial personalizada. Atenda mais, venda mais, automatize processos.
            </p>
            <div className="space-y-3">
              <a
                href="mailto:contato@suaiacomercial.com"
                className="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors"
              >
                <Mail size={20} />
                <span>contato@suaiacomercial.com</span>
              </a>
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors"
              >
                <Phone size={20} />
                <span>(11) 99999-9999</span>
              </a>
            </div>
          </div>

          {menuSections.map((section, index) => (
            <div key={index}>
              <h3 className="text-lg font-bold mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link, idx) => (
                  <li key={idx}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 pt-12 mb-12">
          <div className="max-w-md">
            <h3 className="text-lg font-bold mb-4">Receba novidades sobre IA para empresas</h3>
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Seu melhor e-mail"
                required
                className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-full text-white placeholder-gray-500 focus:outline-none focus:border-blue-600 transition-colors"
              />
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition-colors flex items-center space-x-2 font-semibold"
              >
                <Send size={20} />
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-8 border-t border-gray-800">
          <div className="text-gray-400 text-sm">
            © 2024 Sua IA Comercial. Todos os direitos reservados.
          </div>

          <div className="flex items-center space-x-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors"
            >
              <Instagram size={20} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors"
            >
              <Facebook size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
