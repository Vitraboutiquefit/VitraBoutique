import React, { useState } from 'react';
import { Mail, Send, Check } from 'lucide-react';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-[#cda05d] to-[#b8904a] rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl">
            <Mail className="w-10 h-10 text-white" />
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Receba novidades e conteúdos{' '}
            <span className="text-vitra-gold">exclusivos</span> da Vitra
          </h2>
          
          <p className="text-xl text-gray-300 mb-12 leading-relaxed">
            Fique por dentro das últimas tendências em fitness boutique, dicas de bem-estar e ofertas especiais
          </p>

          <form onSubmit={handleSubmit} className="max-w-lg mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Seu melhor e-mail"
                  className="w-full px-6 py-4 rounded-full text-vitra-gray placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-vitra-gold border border-gray-200 text-lg"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={isSubscribed}
                className="bg-gradient-to-r from-[#cda05d] to-[#b8904a] text-white px-8 py-4 rounded-full font-semibold hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3 min-w-fit"
              >
                {isSubscribed ? (
                  <>
                    <Check className="w-5 h-5" />
                    Cadastrado!
                  </>
                ) : (
                  <>
                    Cadastrar
                    <Send className="w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          </form>

          <p className="text-sm text-gray-400 mt-6">
            Não enviamos spam. Seus dados estão seguros conosco.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;