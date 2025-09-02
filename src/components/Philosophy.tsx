import React from 'react';
import { Brain, Users, Crown } from 'lucide-react';

const Philosophy = () => {
  const pillars = [
    {
      icon: <Brain className="w-12 h-12 text-white" />,
      title: 'Treino Humanizado',
      description: 'Programas que unem fortalecimento, respiração e reflexão para uma experiência completa.',
      color: 'from-[#cda05d] to-[#b8904a]'
    },
    {
      icon: <Users className="w-12 h-12 text-white" />,
      title: 'Boutique como Filosofia',
      description: 'Turmas reduzidas, ambiente íntimo e sereno para maior conexão e resultados.',
      color: 'from-[#cda05d] to-[#b8904a]'
    },
    {
      icon: <Crown className="w-12 h-12 text-white" />,
      title: 'Exclusividade Premium',
      description: 'Cada detalhe pensado para o bem-estar, oferecendo uma experiência única e personalizada.',
      color: 'from-[#cda05d] to-[#b8904a]'
    }
  ];

  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Nossa <span className="text-vitra-gold">Filosofia</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Uma abordagem única que combina exclusividade, humanização e bem-estar em cada treino
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pillars.map((pillar, index) => (
            <div 
              key={index}
              className="group text-center"
            >
              <div className={`w-24 h-24 mx-auto mb-6 bg-gradient-to-br ${pillar.color} rounded-full flex items-center justify-center shadow-xl group-hover:shadow-2xl transition-all duration-300 transform group-hover:scale-110`}>
                <div className="text-white">
                  {pillar.icon}
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-vitra-gold transition-colors duration-300">
                {pillar.title}
              </h3>
              
              <p className="text-gray-300 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Philosophy;