import { useLanguage } from '../contexts/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <section id="contactenos" className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#001440] mb-2 sm:mb-3 px-4">
            {t.footer.ctaTitle} <span className="text-[#9EBF34]">{t.footer.ctaTitleHighlight}</span>!
          </h2>
          <div className="w-20 sm:w-24 h-1 bg-[#9EBF34] mx-auto mb-3 sm:mb-4"></div>
          <p className="text-sm sm:text-base text-gray-700 max-w-2xl mx-auto leading-relaxed font-sans px-4">
            {t.footer.ctaDescription}
          </p>
        </div>

        {/* Redes sociales */}
        <div className="text-center">
          <h3 className="text-base sm:text-lg md:text-xl font-bold text-[#001440] mb-4">{t.footer.socialMediaTitle}</h3>
          <div className="flex justify-center space-x-4">
            {/* Instagram */}
            <a 
              href="https://www.instagram.com/arqly.co/" 
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow us on Instagram" 
              className="bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 hover:from-pink-500 hover:to-yellow-400 focus:ring-4 focus:ring-pink-300 text-white w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-pink-500/50"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5A4.25 4.25 0 0 0 20.5 16.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zm4.25 3.25a5.25 5.25 0 1 1 0 10.5 5.25 5.25 0 0 1 0-10.5zm0 1.5a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5zm5.25.75a1 1 0 1 1-2 0 1 1 0 0 1 2 0z" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a 
              href="https://www.linkedin.com/in/arqly/" 
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow us on LinkedIn" 
              className="bg-[#003F7F] hover:bg-[#001440] focus:bg-[#001440] focus:ring-4 focus:ring-blue-300 text-white w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-blue-500/50"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Footer inferior */}
      <div className="mt-12 border-t border-gray-200 pt-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="mb-3 md:mb-0 text-center md:text-left">
              <h3 className="text-lg sm:text-xl font-bold text-[#9EBF34]">Arqly</h3>
              <p className="text-xs sm:text-sm text-gray-700 font-sans mt-1">{t.footer.tagline}</p>
            </div>
            <div className="text-center md:text-right">
              <p className="text-xs sm:text-sm text-gray-700 font-sans">
                {t.footer.copyright}
              </p>
              <p className="text-xs text-gray-600 font-sans mt-1">
                {t.footer.specialization}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Footer;
