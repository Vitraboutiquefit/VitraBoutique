import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Play, Timer, Users, Star, ArrowRight, Dumbbell } from 'lucide-react';

const Workouts = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const workouts = [
    {
      title: 'Musculação Premium',
      description: 'Acompanhamento personalizado ajustado à cada detalhe.',
      image: 'https://i.ibb.co/GfWKCbbP/servi-o-1.jpg',
      duration: '60 min',
      intensity: 'Personalizada',
      icon: <Dumbbell className="w-6 h-6" />
    },
    {
      title: 'Terapias Manuais',
      description: 'Terapias manuais com fisioterapeutas especialistas.',
      image: 'https://i.ibb.co/MDBt76g4/servi-o-2.jpg',
      duration: '45 min',
      intensity: 'Terapêutica',
      icon: <Users className="w-6 h-6" />
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % workouts.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + workouts.length) % workouts.length);
  };

  return (
    <section id="workouts" className="py-20 bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Descubra Nossos <span className="text-vitra-gold">Treinos</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Modalidades exclusivas pensadas para diferentes objetivos e preferências
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto">
          {/* Carousel */}
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {workouts.map((workout, index) => (
                <div key={index} className="w-full flex-shrink-0 px-4">
                  <div className="bg-white rounded-3xl overflow-hidden shadow-2xl max-w-4xl mx-auto">
                    <div className="md:flex">
                      <div className="md:w-1/2 h-80 md:h-auto">
                        <img 
                          src={workout.image}
                          alt={workout.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-[#cda05d] to-[#b8904a] rounded-full flex items-center justify-center">
                            <div className="text-white">{workout.icon}</div>
                          </div>
                          <h3 className="text-3xl font-bold text-vitra-gray">
                            {workout.title}
                          </h3>
                        </div>
                        
                        <p className="text-gray-600 text-lg leading-relaxed mb-8">
                          {workout.description}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                          <div className="text-center sm:text-left">
                            <div className="text-sm text-gray-500 mb-1">Duração</div>
                            <div className="font-semibold text-vitra-gray">{workout.duration}</div>
                          </div>
                          <div className="text-center sm:text-left">
                            <div className="text-sm text-gray-500 mb-1">Intensidade</div>
                            <div className="font-semibold text-vitra-gray">{workout.intensity}</div>
                          </div>
                        </div>

                        <button className="bg-gradient-to-r from-[#cda05d] to-[#b8904a] text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 w-fit">
                          <a 
                            href="https://wa.me/5587991155548?text=Olá! Gostaria de agendar uma aula na Vitra Boutique Fitness."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white"
                          >
                            Agendar Aula
                          </a>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button 
            onClick={prevSlide}
            className="hidden md:flex absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full items-center justify-center text-white hover:bg-white/30 transition-all duration-300"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button 
            onClick={nextSlide}
            className="hidden md:flex absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full items-center justify-center text-white hover:bg-white/30 transition-all duration-300"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Mobile Navigation Arrows */}
          <button 
            onClick={prevSlide}
            className="md:hidden absolute left-2 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-gray-500/80 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-gray-600/80 transition-all duration-300"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          <button 
            onClick={nextSlide}
            className="md:hidden absolute right-2 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-gray-500/80 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-gray-600/80 transition-all duration-300"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {workouts.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide ? 'bg-[#cda05d] scale-125' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <a 
            href="https://wa.me/5587991155548?text=Olá! Gostaria de conhecer os treinos da Vitra Boutique Fitness."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-r from-[#cda05d] to-[#b8904a] text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center gap-3 mx-auto w-fit"
          >
            Conhecer Treinos
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Workouts;