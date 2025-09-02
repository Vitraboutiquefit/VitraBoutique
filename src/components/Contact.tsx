import React from 'react';
import { MapPin, Phone, Mail, Instagram, ExternalLink } from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      label: 'Telefone',
      value: '+55 87 99115-5548',
      link: 'https://wa.me/5587991155548',
      color: 'text-white'
    },
    {
      icon: <Mail className="w-6 h-6" />,
      label: 'E-mail',
      value: 'pulse.studio.personal@outlook.com',
      link: 'mailto:pulse.studio.personal@outlook.com',
      color: 'text-white'
    },
    {
      icon: <Instagram className="w-6 h-6" />,
      label: 'Instagram',
      value: '@vitraboutiquefitness',
      link: 'https://www.instagram.com/vitraboutiquefitness',
      color: 'text-white'
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      label: 'Endereço',
      value: 'Av. Monsenhor Ângelo Sampaio, Nº 690A, Vila Eduardo, Petrolina-PE',
      link: 'https://maps.google.com/?q=Av. Monsenhor Ângelo Sampaio, 690A, Vila Eduardo, Petrolina-PE',
      color: 'text-white'
    }
  ];

  return (
    <section id="contact" className="py-20" style={{ backgroundColor: '#1C224D' }}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Entre em <span className="text-vitra-gold">Contato</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Venha conhecer nosso espaço e descobrir uma nova forma de se exercitar
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {contactInfo.map((info, index) => (
              <a
                key={index}
                href={info.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white p-4 md:p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 block"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-[#cda05d] to-[#b8904a] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                    <div className={info.color}>
                      {info.icon}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-vitra-gray mb-1 group-hover:text-vitra-gold transition-colors duration-300 text-sm md:text-base">
                      {info.label}
                    </h4>
                    <p className="text-gray-600 group-hover:text-gray-800 transition-colors duration-300 text-xs md:text-sm break-words">
                      {info.value}
                    </p>
                  </div>
                  <ExternalLink className="w-4 h-4 md:w-5 md:h-5 text-gray-400 group-hover:text-vitra-gold transition-colors duration-300 flex-shrink-0" />
                </div>
              </a>
            ))}
          </div>

          <div className="bg-gradient-to-br from-[#cda05d] to-[#b8904a] p-6 md:p-8 rounded-2xl text-white mt-8 max-w-md mx-auto">
              <h3 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">Horário de Funcionamento</h3>
              <div className="space-y-3 text-sm md:text-base">
                <div className="flex justify-between">
                  <span>Segunda - Sexta:</span>
                  <span className="font-semibold text-right">5h-12h / 15h-21h</span>
                </div>
                <div className="flex justify-between">
                  <span>Sábado:</span>
                  <span className="font-semibold">7h - 11h</span>
                </div>
                <div className="flex justify-between">
                  <span>Domingo:</span>
                  <span className="font-semibold">Fechado</span>
                </div>
              </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;