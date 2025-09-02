import React from 'react';

const AboutUs = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-vitra-gray mb-6">
            Sobre <span className="text-vitra-gold">Nós</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Conheça mais sobre nossa filosofia e metodologia através dos nossos vídeos
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Video 1 */}
            <div className="flex justify-center">
              <div className="relative overflow-hidden rounded-2xl shadow-2xl max-w-sm w-full">
                <video
                  controls
                  className="w-full h-auto"
                  poster=""
                >
                  <source src="https://res.cloudinary.com/dis2easfx/video/upload/v1756833623/video_1_kcgxdr.mp4" type="video/mp4" />
                  Seu navegador não suporta o elemento de vídeo.
                </video>
              </div>
            </div>

            {/* Video 2 */}
            <div className="flex justify-center">
              <div className="relative overflow-hidden rounded-2xl shadow-2xl max-w-sm w-full">
                <video
                  controls
                  className="w-full h-auto"
                  poster=""
                >
                  <source src="https://res.cloudinary.com/dis2easfx/video/upload/v1756833624/video_2_eoxjbg.mp4" type="video/mp4" />
                  Seu navegador não suporta o elemento de vídeo.
                </video>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;