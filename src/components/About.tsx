import React from 'react';
import { Sparkles, Heart, Users } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-black">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
            Uma Nova Experiência de{' '}
            <span className="text-vitra-gold">Boutique Fitness</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-16 items-center mt-16">
            <div className="space-y-8 text-left">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#cda05d] to-[#b8904a] rounded-full flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Para Quem é a Vitra?</h3>
                  <p className="text-gray-300 leading-relaxed">
                    Para quem quer mais do que músculos definidos: busca energia vital.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#cda05d] to-[#b8904a] rounded-full flex items-center justify-center flex-shrink-0">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Autocuidado é Equilíbrio</h3>
                  <p className="text-gray-300 leading-relaxed">
                    Para quem acredita que autocuidado é equilíbrio, não sacrifício.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#cda05d] to-[#b8904a] rounded-full flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Espírito em Movimento</h3>
                  <p className="text-gray-300 leading-relaxed">
                    O exercício físico como reconexão com si mesmo.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-2xl border border-gray-100">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-[#cda05d] to-[#b8904a] rounded-full flex items-center justify-center mx-auto mb-6">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-vitra-gray mb-4">
                  Exclusividade com Alma
                </h3>
                <p className="text-gray-700 leading-relaxed mb-8">
                  Turmas reduzidas, atenção individualizada e ambiente íntimo para uma experiência única de fitness boutique.
                </p>
                <a 
                  href="https://wa.me/5587991155548?text=Olá! Gostaria de conhecer mais sobre a Vitra Boutique Fitness."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-[#cda05d] to-[#b8904a] text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 inline-block"
                >
                  Encontre sua Essência
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;