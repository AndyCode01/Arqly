import { useLanguage } from '../contexts/LanguageContext';

const Hero = ({ showAnimation }) => {
  const { t } = useLanguage();

  return (
    <section className="relative bg-gradient-to-r from-[#001440] to-[#003F7F] text-white py-16 sm:py-20 lg:py-24 overflow-hidden">
      {/* Contenedor principal con grid */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          
          {/* Columna izquierda - Texto */}
          <div className="text-left space-y-6">
            <h1 className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight ${showAnimation ? 'animate-fade-in-up' : 'opacity-0'}`}>
              {t.hero.title}
            </h1>
            
            <p className={`text-base sm:text-lg md:text-xl text-gray-200 leading-relaxed max-w-2xl ${showAnimation ? 'animate-fade-in-up-delay' : 'opacity-0'}`}>
              {t.hero.description}
            </p>
          </div>

          {/* Columna derecha - Imagen */}
          <div className={`relative ${showAnimation ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <div className="relative w-full h-auto">
              <img 
                src="/images/herodos.png" 
                alt="Scan to BIM - Point Cloud to Revit Model" 
                className="w-full h-auto object-contain drop-shadow-2xl"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
