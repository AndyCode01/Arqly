import { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Portfolio = () => {
  const { t, content } = useLanguage();
  const projects = content.projects;
  
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(null);
  const carouselRef = useRef(null);

  // Auto-scroll del carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % projects.length);
    }, 3000); // Cambia cada 3 segundos

    return () => clearInterval(interval);
  }, []);

  // Scroll automático cuando cambia el slide
  useEffect(() => {
    if (carouselRef.current) {
      const slides = carouselRef.current.querySelectorAll('.project-slide');
      if (slides[currentSlide]) {
        const container = carouselRef.current;
        const slide = slides[currentSlide];
        
        // Calcular posición para centrar perfectamente
        const slideLeft = slide.offsetLeft;
        const slideWidth = slide.offsetWidth;
        const containerWidth = container.clientWidth;
        const gap = parseInt(getComputedStyle(container).gap) || 24;
        
        // Centrar el slide en el viewport
        const scrollPosition = slideLeft - (containerWidth - slideWidth) / 2;
        
        container.scrollTo({
          left: scrollPosition,
          behavior: 'smooth'
        });
      }
    }
  }, [currentSlide]);

  const openProjectModal = (index) => {
    setSelectedProjectIndex(index);
  };

  const closeProjectModal = () => {
    setSelectedProjectIndex(null);
  };

  const goToPreviousProject = () => {
    if (selectedProjectIndex !== null) {
      setSelectedProjectIndex((prev) => (prev - 1 + projects.length) % projects.length);
    }
  };

  const goToNextProject = () => {
    if (selectedProjectIndex !== null) {
      setSelectedProjectIndex((prev) => (prev + 1) % projects.length);
    }
  };

  return (
    <section id="nosotros" className="py-12 sm:py-20 bg-white">
      {/* Carousel de proyectos */}
      <div className="max-w-7xl mx-auto px-6 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#001440] mb-2 sm:mb-3 px-4 scroll-animate" data-animation="fade-in-scroll">
            {t.portfolio.title} <span className="text-[#9EBF34]">{t.portfolio.titleHighlight}</span> {t.portfolio.titleEnd}
          </h2>
          <div className="w-20 sm:w-24 h-1 bg-[#9EBF34] mx-auto mb-3 sm:mb-4"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center px-6">
          <div className="order-2 md:order-1 scroll-animate" data-animation="slide-in-left-scroll">
            <div className="relative">
              <img
                src="/images/scan.jpg"
                alt="BIM specialist working on Scan to BIM project, transforming point cloud data into accurate Revit models"
                className="w-full h-96 object-cover rounded-lg shadow-2xl"
                loading="lazy"
              />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#9EBF34] bg-opacity-20 rounded-lg"></div>
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-[#001440] rounded-lg"></div>
            </div>
          </div>
          <div className="order-1 md:order-2 space-y-3 sm:space-y-4 md:space-y-6 flex flex-col justify-center px-4 scroll-animate" data-animation="slide-in-right-scroll">
            <div className="inline-block">
              <span className="bg-[#9EBF34] bg-opacity-20 text-[#001440] px-3 py-1.5 rounded-full text-xs sm:text-sm font-semibold">
                {t.portfolio.badge}
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#001440] leading-tight">
              {t.portfolio.focusText} <span className="text-[#9EBF34]">{t.portfolio.focusHighlight}</span> {t.portfolio.focusEnd}
            </h3>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-sans">
              {t.portfolio.description1}
            </p>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-sans">
              {t.portfolio.description2}
            </p>
          </div>
        </div>

        <div className="mt-16 relative scroll-animate" data-animation="scale-in-scroll">
          {/* Flechas de navegación - Desktop */}
          <button
            onClick={() => setCurrentSlide((prev) => (prev - 1 + projects.length) % projects.length)}
            aria-label="Ver proyecto anterior"
            className="hidden md:flex absolute left-4 lg:left-8 xl:left-16 top-1/2 -translate-y-1/2 z-20 w-14 h-14 lg:w-16 lg:h-16 items-center justify-center bg-white/90 hover:bg-white rounded-full shadow-xl transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#9EBF34]"
          >
            <svg className="w-7 h-7 lg:w-8 lg:h-8 text-[#001440]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={() => setCurrentSlide((prev) => (prev + 1) % projects.length)}
            aria-label="Ver siguiente proyecto"
            className="hidden md:flex absolute right-4 lg:right-8 xl:right-16 top-1/2 -translate-y-1/2 z-20 w-14 h-14 lg:w-16 lg:h-16 items-center justify-center bg-white/90 hover:bg-white rounded-full shadow-xl transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#9EBF34]"
          >
            <svg className="w-7 h-7 lg:w-8 lg:h-8 text-[#001440]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Flechas móvil */}
          <button
            onClick={() => setCurrentSlide((prev) => (prev - 1 + projects.length) % projects.length)}
            aria-label="Ver proyecto anterior"
            className="md:hidden absolute left-3 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center bg-white/90 backdrop-blur-sm hover:bg-white rounded-full shadow-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#9EBF34]"
          >
            <svg className="w-6 h-6 text-[#001440]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={() => setCurrentSlide((prev) => (prev + 1) % projects.length)}
            aria-label="Ver siguiente proyecto"
            className="md:hidden absolute right-3 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center bg-white/90 backdrop-blur-sm hover:bg-white rounded-full shadow-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#9EBF34]"
          >
            <svg className="w-6 h-6 text-[#001440]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <div
            ref={carouselRef}
            className="flex overflow-x-scroll space-x-6 scrollbar-hide snap-x snap-mandatory scroll-smooth"
            style={{ 
              scrollbarWidth: 'none', 
              msOverflowStyle: 'none'
            }}
          >
            {projects.map((project, index) => (
              <div
                key={project.id}
                role="button"
                tabIndex={0}
                onClick={() => openProjectModal(index)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openProjectModal(index);
                  }
                }}
                aria-label={`View project: ${project.description}`}
                className="project-slide flex-none w-[85vw] sm:w-[320px] md:w-[350px] lg:w-[380px] snap-center transition-transform duration-300 hover:scale-105"
              >
                <div className="relative h-[350px] sm:h-[280px] md:h-[300px] lg:h-[320px]">
                  <img
                    src={project.image}
                    alt={`BIM Project ${index + 1}: ${project.description}`}
                    className="w-full h-full object-cover border-4 sm:border-4 md:border-4 border-[#9EBF34] rounded-xl shadow-xl"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#001440]/90 via-[#001440]/20 to-transparent pointer-events-none rounded-xl"></div>
                  <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 pointer-events-none">
                    <h4 className="text-white font-bold text-lg sm:text-xl md:text-2xl leading-tight drop-shadow-lg">{project.description}</h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center mt-6 sm:mt-8 space-x-2 sm:space-x-3 flex-wrap gap-y-2 px-4">
          {projects.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setCurrentSlide(index);
                }
              }}
              aria-label={`Go to slide ${index + 1} of ${projects.length}`}
              className={`transition-all duration-300 rounded-full ${
                index === currentSlide 
                  ? 'w-8 sm:w-10 h-2.5 sm:h-3 bg-[#9EBF34]' 
                  : 'w-2.5 sm:w-3 h-2.5 sm:h-3 bg-gray-300 hover:bg-gray-400'
              }`}
            >
            </button>
          ))}
        </div>

        {/* Modal de proyectos (lightbox) */}
        {selectedProjectIndex !== null && (
          <div
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center px-4 py-8"
            onClick={closeProjectModal}
          >
            <div
              className="relative bg-white rounded-2xl shadow-2xl max-w-6xl w-full overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeProjectModal}
                aria-label="Cerrar vista de proyecto"
                className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 transition z-10"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              
              {/* Flecha izquierda */}
              <button
                onClick={goToPreviousProject}
                aria-label="Proyecto anterior"
                className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 transition z-10"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              
              <div className="bg-black flex items-center justify-center">
                <img
                  src={projects[selectedProjectIndex].image}
                  alt={projects[selectedProjectIndex].title}
                  className="w-full h-full max-h-[85vh] object-contain"
                />
              </div>
              
              {/* Flecha derecha */}
              <button
                onClick={goToNextProject}
                aria-label="Siguiente proyecto"
                className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 transition z-10"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        )}

        {/* Why Work With Us Section */}
        <div className="mt-12 sm:mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
              
              {/* Columna izquierda - Lista de beneficios */}
              <div className="relative z-20 bg-white/80 rounded-3xl shadow-xl p-6 sm:p-8 border-2 border-[#e6f7c2] backdrop-blur-md order-2 md:order-1 scroll-animate" data-animation="slide-in-left-scroll">
                <h4 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#001440] mb-4 sm:mb-5 text-center md:text-left scroll-animate delay-100" data-animation="fade-in-scroll">{t.portfolio.whyWorkTitle} <span className="text-[#9EBF34]">{t.portfolio.whyWorkHighlight}</span></h4>
                <ul className="space-y-4 sm:space-y-5">
                  {t.portfolio.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3 sm:gap-4">
                      <span className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-tr from-[#9EBF34] to-[#001440] text-white text-2xl shadow-lg border-4 border-white flex-shrink-0">
                        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                      </span>
                      <span className="text-sm sm:text-base md:text-lg font-medium text-[#001440] font-sans flex-1">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Columna derecha - Imagen circular */}
              <div className="relative flex items-center justify-center order-1 md:order-2 scroll-animate" data-animation="slide-in-right-scroll">
                <div className="absolute -top-10 -right-10 w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] rounded-full bg-[#9EBF34] opacity-30 blur-2xl z-0"></div>
                <div className="absolute top-6 right-6 w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-[#001440] bg-gradient-to-tr from-[#9EBF34] via-white to-[#e6f7c2] z-10 animate-pulse shadow-xl"></div>
                <div className="absolute -bottom-6 left-0 w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-[#001440] via-[#9EBF34] to-transparent opacity-20 rounded-full z-10 blur"></div>
                <div className="absolute bottom-10 left-20 sm:left-24 w-8 h-8 sm:w-10 sm:h-10 bg-[#9EBF34] opacity-40 rounded-full z-10 blur-sm border border-white"></div>
                <div className="w-full max-w-[20rem] sm:max-w-[24rem] md:max-w-[28rem] aspect-square rounded-full overflow-hidden shadow-2xl border-4 sm:border-[5px] border-[#9EBF34] flex items-center justify-center bg-gradient-to-br from-white via-[#f7ffe0] to-[#e6f7c2] relative z-20 transition-all duration-500">
                  <img
                    src="/images/oceanhouse.JPG"
                    alt="Scan to BIM principal"
                    className="w-full h-full object-cover object-center scale-110 drop-shadow-2xl"
                  />
                </div>
                {/* Elementos decorativos adicionales */}
                <div className="absolute -top-4 left-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-[#001440] opacity-10 rounded-full z-10 blur"></div>
                <div className="absolute bottom-4 right-1/3 w-6 h-6 sm:w-8 sm:h-8 bg-[#9EBF34] opacity-50 rounded-full z-10 blur-sm border border-[#001440]"></div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
