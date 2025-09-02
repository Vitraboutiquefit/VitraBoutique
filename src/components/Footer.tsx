import React from 'react';
import { Instagram, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const socialLinks = [
    {
      icon: <Instagram className="w-6 h-6" />,
      href: 'https://www.instagram.com/vitraboutiquefitness',
      label: 'Instagram'
    },
    {
      icon: <Phone className="w-6 h-6" />,
      href: 'https://wa.me/5587991155548',
      label: 'WhatsApp'
    },
    {
      icon: <Mail className="w-6 h-6" />,
      href: 'mailto:pulse.studio.personal@outlook.com',
      label: 'E-mail'
    }
  ];

  const quickLinks = [
    { label: 'Home', id: 'home' },
    { label: 'Sobre', id: 'about' },
    { label: 'Programas', id: 'programs' },
    { label: 'Treinos', id: 'workouts' },
    { label: 'Contato', id: 'contact' }
  ];

  return (
    <footer className="bg-black text-white">
      <div className="container mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Logo and Description */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <img 
                src="https://i.ibb.co/tfGv68q/logo.png" 
                alt="Vitra Boutique Fitness" 
                className="h-16 w-auto"
              />
            </div>
            <p className="text-gray-300 leading-relaxed mb-8 max-w-md">
              Exclusividade em movimento. Uma experiência única de boutique fitness que conecta corpo, mente e espírito.
            </p>
            <div className="flex items-center gap-2 text-gray-300 mb-2">
              <MapPin className="w-5 h-5 text-vitra-gold" />
              <span className="text-sm">
                Av. Monsenhor Ângelo Sampaio, Nº 690A<br />
                Vila Eduardo, Petrolina-PE
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold text-vitra-gold mb-6">Links Úteis</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button 
                    onClick={() => scrollToSection(link.id)}
                    className="text-gray-300 hover:text-vitra-gold transition-colors duration-300 text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-xl font-bold text-vitra-gold mb-6">Redes Sociais</h3>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-gradient-to-br from-[#cda05d] to-[#b8904a] rounded-full flex items-center justify-center text-white hover:shadow-lg transition-all duration-300 transform hover:scale-110"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            Copyright © {new Date().getFullYear()} Vitra Boutique Fitness - Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;