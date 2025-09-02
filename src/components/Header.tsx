import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <header className={`fixed w-full z-50 transition-all duration-500 ${
      scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
    }`}>
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <img 
              src="https://i.ibb.co/tfGv68q/logo.png" 
              alt="Vitra Boutique Fitness" 
              className="h-12 w-auto"
            />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('home')}
              className={`font-medium transition-colors duration-300 ${
                scrolled ? 'text-vitra-gray hover:text-vitra-gold' : 'text-white hover:text-vitra-gold'
              }`}
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className={`font-medium transition-colors duration-300 ${
                scrolled ? 'text-vitra-gray hover:text-vitra-gold' : 'text-white hover:text-vitra-gold'
              }`}
            >
              Sobre
            </button>
            <button 
              onClick={() => scrollToSection('programs')}
              className={`font-medium transition-colors duration-300 ${
                scrolled ? 'text-vitra-gray hover:text-vitra-gold' : 'text-white hover:text-vitra-gold'
              }`}
            >
              Programas
            </button>
            <button 
              onClick={() => scrollToSection('workouts')}
              className={`font-medium transition-colors duration-300 ${
                scrolled ? 'text-vitra-gray hover:text-vitra-gold' : 'text-white hover:text-vitra-gold'
              }`}
            >
              Treinos
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className={`font-medium transition-colors duration-300 ${
                scrolled ? 'text-vitra-gray hover:text-vitra-gold' : 'text-white hover:text-vitra-gold'
              }`}
            >
              Contato
            </button>
            <button 
              onClick={() => window.open('https://wa.me/5587991155548?text=Olá! Gostaria de conhecer os planos da Vitra Boutique Fitness.', '_blank')}
              className="bg-gradient-to-r from-[#cda05d] to-[#b8904a] text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              Fale conosco
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden transition-colors duration-300 ${
              scrolled ? 'text-vitra-gray' : 'text-white'
            }`}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`lg:hidden transition-all duration-300 ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        } overflow-hidden`}>
          <div className="pt-4 pb-2 space-y-2">
            <button 
              onClick={() => scrollToSection('home')}
              className={`block w-full text-left py-2 font-medium transition-colors duration-300 ${
                scrolled ? 'text-vitra-gray hover:text-vitra-gold' : 'text-white hover:text-vitra-gold'
              }`}
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className={`block w-full text-left py-2 font-medium transition-colors duration-300 ${
                scrolled ? 'text-vitra-gray hover:text-vitra-gold' : 'text-white hover:text-vitra-gold'
              }`}
            >
              Sobre
            </button>
            <button 
              onClick={() => scrollToSection('programs')}
              className={`block w-full text-left py-2 font-medium transition-colors duration-300 ${
                scrolled ? 'text-vitra-gray hover:text-vitra-gold' : 'text-white hover:text-vitra-gold'
              }`}
            >
              Programas
            </button>
            <button 
              onClick={() => scrollToSection('workouts')}
              className={`block w-full text-left py-2 font-medium transition-colors duration-300 ${
                scrolled ? 'text-vitra-gray hover:text-vitra-gold' : 'text-white hover:text-vitra-gold'
              }`}
            >
              Treinos
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className={`block w-full text-left py-2 font-medium transition-colors duration-300 ${
                scrolled ? 'text-vitra-gray hover:text-vitra-gold' : 'text-white hover:text-vitra-gold'
              }`}
            >
              Contato
            </button>
            <button 
              onClick={() => window.open('https://wa.me/5587991155548?text=Olá! Gostaria de conhecer os planos da Vitra Boutique Fitness.', '_blank')}
              className="w-full mt-4 bg-gradient-to-r from-[#cda05d] to-[#b8904a] text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300"
            >
              Conhecer Planos
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;