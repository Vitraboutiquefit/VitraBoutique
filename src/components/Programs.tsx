import React from 'react';
import { Dumbbell, Target, ArrowRight } from 'lucide-react';

const Programs = () => {
  const programs = [
    {
      id: 1,
      title: 'Hipertrofia',
      description: 'Metodologia focada em ganho de massa e definição muscular com acompanhamento personalizado.',
      image: 'https://i.ibb.co/bg3vNXVY/Hipertrofia.png',
      icon: <Dumbbell className="w-8 h-8 text-white" />,
      gradient: 'from-[#cda05d] to-[#b8904a]',
      iconColor: 'text-white'
    },
    {
      id: 2,
      title: 'Emagrecimento',
      description: 'Treinos intensos e planejados para perder peso com saúde e melhorar condicionamento físico.',
      image: 'https://i.ibb.co/zVts7V89/emagrecimento.png',
      icon: <Target className="w-8 h-8 text-white" />,
      gradient: 'from-[#cda05d] to-[#b8904a]',
      iconColor: 'text-white'
    }
  ];

  return (
    <section id="programs" className="py-20" style={{ backgroundColor: '#1C224D' }}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Nossos <span className="text-vitra-gold">Programas</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Programas exclusivos desenvolvidos para transformar sua relação com o fitness
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {programs.map((program) => (
            <div 
              key={program.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2 max-w-md mx-auto"
            >
              <div className="relative h-40 overflow-hidden">
                <img 
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className={`absolute top-4 left-4 w-10 h-10 bg-gradient-to-br ${program.gradient} rounded-full flex items-center justify-center shadow-lg`}>
                  <div className={program.iconColor}>
                    {program.icon}
                  </div>
                </div>
              </div>
              
              <div className="p-5">
                <h3 className="text-xl font-bold text-vitra-gray mb-3 group-hover:text-vitra-gold transition-colors duration-300">
                  {program.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4 text-sm">
                  {program.description}
                </p>
                <a 
                  href={`https://wa.me/5587991155548?text=Olá! Gostaria de saber mais sobre o programa de ${program.title} da Vitra Boutique Fitness.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-vitra-gold font-semibold hover:text-amber-500 transition-colors duration-300 group"
                >
                  Saber mais
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;