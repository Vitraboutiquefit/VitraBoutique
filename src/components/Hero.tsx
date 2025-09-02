import React from 'react';
import { ArrowRight, Dumbbell } from 'lucide-react';

const Hero = () => {
  const scrollToWorkouts = () => {
    const element = document.getElementById('workouts');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
          style={{ filter: 'brightness(0.3)' }}
        >
          <source src="https://res.cloudinary.com/dis2easfx/video/upload/v1756493564/V%C3%ADdeo_background_cedt2x.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6 animate-fade-in mt-20">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          Exclusividade em{' '}
          <span className="bg-gradient-to-r from-vitra-gold via-amber-400 to-vitra-gold bg-clip-text text-transparent animate-float">
            Movimento
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-200 mb-12 font-light leading-relaxed max-w-2xl mx-auto">
          Hipertrofia, emagrecimento, Reabilitação e Longevidade
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <a 
            href="https://wa.me/5587991155548?text=Olá! Gostaria de conhecer os planos da Vitra Boutique Fitness."
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-gradient-to-r from-[#cda05d] to-[#b8904a] text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center gap-3"
          >
            Fale conosco
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </a>
          
          <button 
            onClick={scrollToWorkouts}
            className="group text-white border-2 border-white/30 px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition-all duration-300 flex items-center gap-3"
          >
            <Dumbbell className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
            Nossos Treinos
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;