import { useLanguage } from '../contexts/LanguageContext';
import { useEffect, useRef, useState } from 'react';

const Services = () => {
  const { t } = useLanguage();
  const videoRef = useRef(null);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    // Intentar reproducir el video cuando el componente se monta
    const playVideo = async () => {
      if (videoRef.current) {
        try {
          videoRef.current.load(); // Forzar la recarga del video
          await videoRef.current.play();
        } catch (error) {
          console.log('Error al reproducir video:', error);
          setVideoError(true);
        }
      }
    };

    // Pequeño delay para asegurar que el DOM está listo
    const timer = setTimeout(playVideo, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="servicios" className="py-16 sm:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-6 lg:px-8">
        {/* Título principal de la sección */}
        <div className="text-center mb-12 sm:mb-16 scroll-animate" data-animation="fade-in-scroll">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#001440] mb-1 px-4">
            {t.services.title} <span className="text-[#9EBF34]">{t.services.titleHighlight}</span> {t.services.titleEnd}
          </h2>
          <div className="w-24 sm:w-32 h-1 bg-[#9EBF34] mx-auto mt-4"></div>
        </div>

        {/* Grid de dos columnas */}
        <div className="grid md:grid-cols-2 gap-12 sm:gap-16 items-center">
          {/* Columna de texto */}
          <div className="space-y-5 sm:space-y-6 px-4 scroll-animate" data-animation="slide-in-left-scroll">
            <div className="inline-block">
              <span className="bg-[#9EBF34] bg-opacity-20 text-[#001440] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold">
                {t.services.specialty}
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#001440] leading-tight">
              {t.services.scanTitle}
              <span className="text-[#9EBF34]"> {t.services.scanTitleHighlight}</span>
            </h3>

            {t.services.scanDescription && (
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed font-sans">
                {t.services.scanDescription}
              </p>
            )}
          </div>

          {/* Columna de video */}
          <div className="flex justify-center md:justify-end px-4 scroll-animate" data-animation="slide-in-right-scroll">
            <div className="relative">
              {/* Video con marco decorativo */}
              <div className="relative w-full max-w-xs sm:max-w-sm">
                {/* Marco exterior con efecto glow */}
                <div className="absolute -inset-2 bg-gradient-to-r from-[#9EBF34] to-[#001440] rounded-2xl blur-lg opacity-30 animate-pulse"></div>
                
                {/* Container del video */}
                <div className="relative bg-white rounded-2xl p-2 shadow-2xl">
                  <div className="rounded-xl overflow-hidden shadow-inner bg-gray-900">
                    {videoError ? (
                      <div className="w-full aspect-video flex items-center justify-center text-white">
                        Error al cargar el video
                      </div>
                    ) : (
                      <video
                        ref={videoRef}
                        loop
                        muted
                        playsInline
                        preload="metadata"
                        disablePictureInPicture
                        disableRemotePlayback
                        controlsList="nodownload nofullscreen noremoteplayback noplaybackrate"
                        className="w-full h-auto bg-black pointer-events-none"
                        style={{ pointerEvents: 'none' }}
                        onError={() => setVideoError(true)}
                        onLoadedData={() => {
                          if (videoRef.current) {
                            videoRef.current.play().catch(e => console.log('Play error:', e));
                          }
                        }}
                      >
                        <source src="/images/videoservicio.mp4" type="video/mp4" />
                        Tu navegador no soporta el elemento de video.
                      </video>
                    )}
                  </div>
                </div>

                {/* Elemento decorativo superior derecho */}
                <div className="absolute -top-3 -right-3 w-20 h-20 bg-[#9EBF34] bg-opacity-20 rounded-full flex items-center justify-center animate-bounce" style={{ animationDuration: '3s' }}>
                  <div className="w-14 h-14 bg-[#001440] rounded-full flex items-center justify-center">
                    <svg className="w-7 h-7 text-[#9EBF34]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" />
                    </svg>
                  </div>
                </div>

                {/* Elemento decorativo inferior izquierdo */}
                <div className="absolute -bottom-3 -left-3 w-16 h-16 bg-[#9EBF34] rounded-full opacity-20 border-4 border-[#9EBF34] border-opacity-50"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
