import { useLanguage } from '../contexts/LanguageContext';

const Contact = () => {
  const { t } = useLanguage();

  return (
    <section id="geolocalizacion" className="py-12 sm:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#001440] mb-2 sm:mb-3 px-4 scroll-animate" data-animation="fade-in-scroll">
            {t.contact.title} <span className="text-[#9EBF34]">{t.contact.titleHighlight}</span> {t.contact.titleEnd}
          </h2>
          <div className="w-20 sm:w-24 h-1 bg-[#9EBF34] mx-auto mb-3 sm:mb-4"></div>
          <p className="text-sm sm:text-base text-gray-700 max-w-2xl mx-auto leading-relaxed font-sans px-4 scroll-animate delay-100" data-animation="fade-in-scroll">
            {t.contact.subtitle}
          </p>
        </div>

        {/* Grid de información y mapa */}
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-start">
          {/* Información de ubicación */}
          <div className="space-y-8 scroll-animate" data-animation="slide-in-left-scroll">
            {/* Información adicional */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-base sm:text-lg font-bold text-[#001440] mb-4">{t.contact.hoursTitle}</h3>
              <div className="space-y-2 text-sm sm:text-base text-gray-700 font-sans">
                <div className="flex justify-between gap-2">
                  <span>{t.contact.hoursMondayFriday}</span>
                  <span className="font-medium">{t.contact.hoursMondayFridayTime}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span>{t.contact.hoursSaturday}</span>
                  <span className="font-medium">{t.contact.hoursSaturdayTime}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span>{t.contact.hoursSunday}</span>
                  <span className="font-medium text-red-500">{t.contact.hoursSundayTime}</span>
                </div>
              </div>
            </div>

            {/* Contacto rápido */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-base sm:text-lg font-bold text-[#001440] mb-4">{t.contact.directContactTitle}</h3>
              <div className="space-y-3">
                <a
                  href="tel:+573204815776"
                  className="flex items-center text-sm sm:text-base text-gray-700 font-sans hover:text-[#9EBF34] transition-colors"
                >
                  <svg className="w-5 h-5 mr-3 text-[#9EBF34]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21L6.16 10.928c-.09.044-.171.099-.242.165a5.98 5.98 0 005.969 5.969c.066-.071.121-.152.165-.242l1.541-4.064a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                  </svg>
                  +57 320 237 2522
                </a>
                <a
                  href="mailto:info@arqly.com"
                  className="flex items-center text-sm sm:text-base text-gray-700 font-sans hover:text-[#9EBF34] transition-colors"
                >
                  <svg className="w-5 h-5 mr-3 text-[#9EBF34]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.256a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                  </svg>
                  stevens@arqly.co
                </a>
              </div>
            </div>
          </div>

          {/* Formulario de contacto */}
          <div className="space-y-8 scroll-animate" data-animation="slide-in-right-scroll">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl md:text-2xl font-bold text-[#001440] mb-4">
                {t.contact.formTitle} <span className="text-[#9EBF34]">{t.contact.formTitleHighlight}</span>
              </h3>

              <form className="space-y-6">
                {/* Nombre y Email en una fila */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-2">
                      {t.contact.formNameLabel}
                    </label>
                    <input
                      type="text"
                      id="nombre"
                      name="nombre"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#9EBF34] focus:border-transparent transition-colors"
                      placeholder={t.contact.formNamePlaceholder}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      {t.contact.formEmailLabel}
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#9EBF34] focus:border-transparent transition-colors"
                      placeholder={t.contact.formEmailPlaceholder}
                    />
                  </div>
                </div>

                {/* Teléfono y Empresa en una fila */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="telefono" className="block text-sm font-medium text-gray-700 mb-2">
                      {t.contact.formPhoneLabel}
                    </label>
                    <input
                      type="tel"
                      id="telefono"
                      name="telefono"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#9EBF34] focus:border-transparent transition-colors"
                      placeholder={t.contact.formPhonePlaceholder}
                    />
                  </div>
                  <div>
                    <label htmlFor="empresa" className="block text-sm font-medium text-gray-700 mb-2">
                      {t.contact.formCompanyLabel}
                    </label>
                    <input
                      type="text"
                      id="empresa"
                      name="empresa"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#9EBF34] focus:border-transparent transition-colors"
                      placeholder={t.contact.formCompanyPlaceholder}
                    />
                  </div>
                </div>

                {/* Mensaje */}
                <div>
                  <label htmlFor="mensaje" className="block text-sm font-medium text-gray-700 mb-2">
                    {t.contact.formMessageLabel}
                  </label>
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    rows="4"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#9EBF34] focus:border-transparent transition-colors resize-none"
                    placeholder={t.contact.formMessagePlaceholder}
                  ></textarea>
                </div>

                {/* Botón de envío */}
                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full bg-[#9EBF34] hover:bg-[#758C23] focus:bg-[#758C23] focus:ring-4 focus:ring-green-300 text-white font-bold py-4 px-6 rounded-lg transition-colors duration-300 flex items-center justify-center space-x-2 min-h-[48px]"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
                    </svg>
                    <span>{t.contact.formSubmitButton}</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Información adicional sobre respuesta */}
            <div className="bg-[#9EBF34] bg-opacity-10 rounded-lg p-4 border-l-4 border-[#9EBF34]">
              <div className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-[#9EBF34] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <div>
                  <p className="text-xs sm:text-sm font-medium text-[#001440]">{t.contact.responseTimeTitle}</p>
                  <p className="text-xs sm:text-sm text-gray-700 font-sans mt-1">
                    {t.contact.responseTimeText}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
