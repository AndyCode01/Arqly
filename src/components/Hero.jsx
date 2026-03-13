import { useLanguage } from '../contexts/LanguageContext';

const Hero = ({ showAnimation }) => {
  const { t } = useLanguage();

  return (
    <section className="relative bg-gradient-to-r from-[#001440] to-[#003F7F] text-white py-12 sm:py-20 min-h-[70vh] sm:min-h-[80vh] flex items-center overflow-hidden">
      {/* Imagen de fondo con corte paralelogramo */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/hero.jpg')"
        }}
      ></div>
      <div
        className="absolute inset-0 bg-[#001440] bg-opacity-60"
        style={{
          clipPath: "polygon(15% 0, 100% 0, 85% 100%, 0 100%)",
          transform: "scale(1.1)"
        }}
      ></div>

      {/* Contenido del hero */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-6 lg:px-8 text-center">
        <h1 className={`text-3xl sm:text-4xl md:text-6xl font-bold mb-4 sm:mb-6 text-white drop-shadow-lg ${showAnimation ? 'animate-fade-in-up' : 'opacity-0'}`}>
          {t.hero.title}
        </h1>
        <h2 className={`text-lg sm:text-xl md:text-3xl lg:text-4xl font-semibold mb-3 sm:mb-4 text-[#9EBF34] drop-shadow-lg px-4 leading-tight ${showAnimation ? 'animate-fade-in-up-delay' : 'opacity-0'}`}>
          {t.hero.subtitle}
        </h2>
        <p className={`text-sm sm:text-base md:text-lg lg:text-xl mb-6 sm:mb-8 text-gray-100 drop-shadow-lg max-w-4xl mx-auto leading-relaxed font-sans px-6 ${showAnimation ? 'animate-fade-in-up-delay' : 'opacity-0'}`}>
          {t.hero.description}
        </p>
      </div>
    </section>
  );
};

export default Hero;
