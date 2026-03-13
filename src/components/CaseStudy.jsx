import { useLanguage } from '../contexts/LanguageContext';

const CaseStudy = () => {
  const { t, language } = useLanguage();

  return (
    <section id="case-study" className="py-12 sm:py-20 bg-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#9EBF34] opacity-5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#001440] opacity-5 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-6 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-block mb-4">
            <span className="bg-[#9EBF34] text-[#001440] px-4 py-2 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider scroll-animate" data-animation="fade-in-scroll">
              {t.caseStudy.badge}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#001440] mb-2 sm:mb-3 px-4 scroll-animate delay-100" data-animation="fade-in-scroll">
            {t.caseStudy.title} <span className="text-[#9EBF34]">{t.caseStudy.titleHighlight}</span>
          </h2>
          <div className="w-20 sm:w-24 h-1 bg-[#9EBF34] mx-auto mb-3 sm:mb-4"></div>
          <p className="text-xl sm:text-2xl text-[#001440] font-semibold max-w-4xl mx-auto leading-relaxed px-4 scroll-animate delay-200" data-animation="fade-in-scroll">
            {t.caseStudy.subtitle}
          </p>
        </div>

        {/* Introduction */}
        <div className="max-w-4xl mx-auto mb-12 scroll-animate" data-animation="fade-in-scroll">
          <div className="bg-gray-50 rounded-2xl p-6 sm:p-8 border-2 border-[#9EBF34]/20 shadow-lg">
            <p className="text-base text-gray-700 leading-relaxed font-sans text-center" dangerouslySetInnerHTML={{ __html: t.caseStudy.introduction }}>
            </p>
          </div>
        </div>

        {/* Grid Layout */}
        <div className="grid md:grid-cols-2 gap-8 sm:gap-12 mb-12">
          {/* The Context */}
          <div className="scroll-animate" data-animation="slide-in-left-scroll">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border-2 border-[#001440]/10 shadow-lg h-full hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#001440] to-[#002460] flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#001440]">{t.caseStudy.contextTitle}</h3>
              </div>
              <ul className="space-y-4">
                {t.caseStudy.contextPoints.map((point, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#9EBF34] text-[#001440] flex-shrink-0 mt-0.5">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </span>
                    <span className="text-base text-gray-700 leading-relaxed font-sans flex-1">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Our Role */}
          <div className="scroll-animate" data-animation="slide-in-right-scroll">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border-2 border-[#9EBF34]/30 shadow-lg h-full hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#9EBF34] to-[#7a9e2a] flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#001440]">{t.caseStudy.roleTitle}</h3>
              </div>
              <p className="text-base text-gray-700 leading-relaxed font-sans mb-4">
                {t.caseStudy.roleDescription}
              </p>
              <ul className="space-y-3">
                {t.caseStudy.rolePoints.map((point, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#9EBF34] text-[#001440] flex-shrink-0 mt-0.5">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </span>
                    <span className="text-base text-gray-700 leading-relaxed font-sans flex-1">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* The Result */}
        <div className="scroll-animate" data-animation="fade-in-scroll">
          {/* Título fuera de la imagen en móvil */}
          <div className={`text-center ${language === 'es' ? 'mb-10' : 'mb-8'} lg:hidden`}>
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-[#9EBF34] to-[#7a9e2a] px-6 sm:px-8 py-3 sm:py-4 rounded-full shadow-2xl">
              <svg className="w-7 h-7 sm:w-8 sm:h-8 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="text-xl sm:text-2xl font-bold text-white">The Result</h3>
            </div>
          </div>

          {/* Container principal */}
          <div className="lg:relative">
            {/* Imagen principal */}
            <div className="relative h-[400px] sm:h-[500px] lg:h-[600px] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/images/CasoEstudio.jpg"
                alt="Caso de Estudio - Plumbing BIM Model"
                className="w-full h-full object-contain lg:object-cover bg-[#001440]"
              />
              {/* Overlay con gradiente - solo en desktop */}
              <div className="hidden lg:block absolute inset-0 bg-gradient-to-t from-[#001440]/90 via-[#001440]/50 to-transparent"></div>
              
              {/* Título dentro de la imagen - solo desktop */}
              <div className={`hidden lg:block absolute ${language === 'es' ? 'bottom-[220px]' : 'bottom-[160px]'} left-1/2 -translate-x-1/2 z-10`}>
                <div className="inline-flex items-center gap-3 bg-gradient-to-r from-[#9EBF34] to-[#7a9e2a] px-6 sm:px-8 py-3 sm:py-4 rounded-full shadow-2xl">
                  <svg className="w-7 h-7 sm:w-8 sm:h-8 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">{t.caseStudy.resultTitle}</h3>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute top-4 right-4 w-20 h-20 bg-[#9EBF34] opacity-20 rounded-full blur-2xl"></div>
              <div className="absolute bottom-4 left-4 w-32 h-32 bg-[#9EBF34] opacity-20 rounded-full blur-2xl"></div>
            </div>

            {/* Cards - Debajo de la imagen en móvil, flotantes en desktop */}
            <div className={`${language === 'es' ? 'mt-12' : 'mt-10'} lg:mt-0 lg:absolute lg:bottom-0 lg:left-0 lg:right-0 lg:p-8`}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5">
                {t.caseStudy.results.map((result, index) => (
                  <div key={index} className={`bg-white lg:bg-white/95 lg:backdrop-blur-lg rounded-2xl ${language === 'es' ? 'p-6 lg:p-7' : 'p-5'} shadow-2xl border-2 border-[#9EBF34]/30 hover:scale-105 transition-all duration-300 hover:shadow-[#9EBF34]/20`}>
                    <div className={`flex items-start ${language === 'es' ? 'gap-4' : 'gap-3'}`}>
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#9EBF34] to-[#7a9e2a] flex items-center justify-center flex-shrink-0 shadow-lg">
                        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <p className={`${language === 'es' ? 'text-sm sm:text-base' : 'text-base'} font-bold text-[#001440] leading-snug`}>{result}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudy;
