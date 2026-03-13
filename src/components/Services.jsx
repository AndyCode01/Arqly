import { useLanguage } from '../contexts/LanguageContext';

const Services = () => {
  const { t } = useLanguage();

  return (
    <section id="servicios" className="py-12 sm:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 scroll-animate" data-animation="fade-in-scroll">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#001440] mb-2 sm:mb-3 px-4">
            {t.services.title} <span className="text-[#9EBF34]">{t.services.titleHighlight}</span>
          </h2>
          <div className="w-20 sm:w-24 h-1 bg-[#9EBF34] mx-auto mb-3 sm:mb-4"></div>
          <p className="text-sm sm:text-base text-gray-700 max-w-2xl mx-auto leading-relaxed font-sans px-4">
            {t.services.description}
          </p>
        </div>

        {/* Grid de dos columnas */}
        <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
          {/* Columna de texto - Scan to BIM */}
          <div className="space-y-4 sm:space-y-6 px-4 scroll-animate" data-animation="slide-in-left-scroll">
            <div className="inline-block">
              <span className="bg-[#9EBF34] bg-opacity-20 text-[#001440] px-3 py-1.5 rounded-full text-xs sm:text-sm font-semibold">
                {t.services.specialty}
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#001440] leading-tight">
              {t.services.scanTitle}
              <span className="text-[#9EBF34]"> {t.services.scanTitleHighlight}</span>
            </h3>

            <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-sans">
              {t.services.scanDescription}
            </p>

            <div className="space-y-3 sm:space-y-4">
              {t.services.benefits.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-2 sm:space-x-3">
                  <div className="w-5 h-5 sm:w-6 sm:h-6 bg-[#9EBF34] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                    </svg>
                  </div>
                  <span className="text-sm sm:text-base text-gray-700 font-sans flex-1 leading-relaxed">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Columna de imagen circular */}
          <div className="flex justify-center md:justify-end px-4 scroll-animate" data-animation="slide-in-right-scroll">
            <div className="relative">
              {/* Imagen principal circular */}
              <div className="w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full overflow-hidden shadow-2xl border-4 sm:border-8 border-white">
                <img
                  src="/images/scantobin.jpeg"
                  alt="Scan to BIM Technology"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Elemento decorativo */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#9EBF34] bg-opacity-20 rounded-full flex items-center justify-center">
                <div className="w-16 h-16 bg-[#001440] rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                  </svg>
                </div>
              </div>

              {/* Elemento decorativo inferior */}
              <div className="absolute -bottom-2 -left-2 w-16 h-16 bg-[#9EBF34] bg-opacity-10 rounded-full border-4 border-[#9EBF34] border-opacity-30"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
