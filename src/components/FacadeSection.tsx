import React from 'react';
import { MapPin, Clock, Users, Star } from 'lucide-react';

const FacadeSection = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: 'url(https://i.ibb.co/9mKFT0Pt/backogrund-correto.jpg)',
          filter: 'brightness(0.3)'
        }}
      ></div>
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Image */}
            <div className="relative">
              <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                <img 
                  src="https://i.ibb.co/zkMzmKr/fachada-do-negocio.png"
                  alt="Fachada Vitra Boutique Fitness"
                  className="w-full h-96 object-cover transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
              </div>
            </div>

            {/* Right Side - Content */}
            <div className="text-white space-y-8">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                  Nosso <span className="text-vitra-gold">Espaço</span>
                </h2>
                <p className="text-xl text-gray-200 leading-relaxed mb-8">
                  Um ambiente exclusivo projetado para sua transformação completa. 
                  Cada detalhe foi pensado para proporcionar uma experiência única 
                  de boutique fitness, onde conforto e sofisticação se encontram.
                </p>
              </div>

              {/* Features Grid */}
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20 text-center group hover:bg-white/20 transition-all duration-300">
                  <div className="w-12 h-12 bg-[#cda05d] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-bold text-white mb-2">Professores Especialistas</h4>
                  <p className="text-gray-300 text-sm">Profissionais qualificados</p>
                </div>

                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20 text-center group hover:bg-white/20 transition-all duration-300">
                  <div className="w-12 h-12 bg-[#cda05d] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-bold text-white mb-2">Horários Flexíveis</h4>
                  <p className="text-gray-300 text-sm">Segunda a Sábado</p>
                </div>

                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20 text-center group hover:bg-white/20 transition-all duration-300">
                  <div className="w-12 h-12 bg-[#cda05d] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-bold text-white mb-2">Turmas Exclusivas</h4>
                  <p className="text-gray-300 text-sm">Grupos reduzidos</p>
                </div>

                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20 text-center group hover:bg-white/20 transition-all duration-300">
                  <div className="w-12 h-12 bg-[#cda05d] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Star className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-bold text-white mb-2">Experiência Premium</h4>
                  <p className="text-gray-300 text-sm">Qualidade excepcional</p>
                </div>
              </div>

              <div className="pt-4">
                <a 
                  href="https://wa.me/5587991155548?text=Olá! Gostaria de agendar uma visita à Vitra Boutique Fitness."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#cda05d] text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#b8904a] hover:shadow-2xl transition-all duration-300 transform hover:scale-105 inline-block"
                >
                  Agendar Visita
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FacadeSection;