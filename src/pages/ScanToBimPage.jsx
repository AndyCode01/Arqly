import { useLanguage } from '../contexts/LanguageContext';
import { useEffect } from 'react';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const ScanToBimPage = () => {
  const { t, language } = useLanguage();

  useEffect(() => {
    // Scroll to top on page load
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      {/* Hero Section Específico para Scan to BIM */}
      <section className="relative bg-gradient-to-r from-[#001440] to-[#003F7F] text-white py-20 sm:py-32 min-h-[80vh] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{
            backgroundImage: "url('/images/scantobin.jpeg')"
          }}
        ></div>
        <div
          className="absolute inset-0 bg-[#001440] bg-opacity-70"
          style={{
            clipPath: "polygon(15% 0, 100% 0, 85% 100%, 0 100%)",
            transform: "scale(1.1)"
          }}
        ></div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <div className="inline-block mb-4">
              <span className="bg-[#9EBF34] text-[#001440] px-4 py-2 rounded-full text-sm font-bold">
                {language === 'en' ? 'SPECIALIZED SERVICE' : 'SERVICIO ESPECIALIZADO'}
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-white drop-shadow-lg">
              {language === 'en' ? 'Scan to BIM' : 'Scan to BIM'}
              <br />
              <span className="text-[#9EBF34]">
                {language === 'en' ? 'Specialists' : 'Especialistas'}
              </span>
            </h1>
            <p className="text-xl sm:text-2xl mb-8 text-gray-100 leading-relaxed">
              {language === 'en' 
                ? 'Transform point cloud data into precise, intelligent BIM models. Professional laser scanning to Revit modeling services.'
                : 'Transforma datos de nube de puntos en modelos BIM precisos e inteligentes. Servicios profesionales de modelado láser a Revit.'}
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="bg-[#9EBF34] hover:bg-[#758C23] text-white font-bold py-4 px-8 rounded-lg transition-all duration-300 inline-flex items-center space-x-2"
              >
                <span>{language === 'en' ? 'Get a Free Quote' : 'Solicita una Cotización Gratis'}</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
              <a
                href="tel:+573204815776"
                className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-bold py-4 px-8 rounded-lg transition-all duration-300 inline-flex items-center space-x-2 border-2 border-white/30"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-4.064 1.64a1 1 0 00-.502 1.21l1.498 4.493a1 1 0 00.948.684H19a2 2 0 002-2v-1" />
                </svg>
                <span>{language === 'en' ? 'Call Now' : 'Llamar Ahora'}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Beneficios Clave */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-[#001440] mb-4">
              {language === 'en' ? 'Why Choose Our ' : 'Por Qué Elegir Nuestro '}
              <span className="text-[#9EBF34]">Scan to BIM</span>
              {language === 'en' ? ' Service' : ' Servicio'}
            </h2>
            <div className="w-24 h-1 bg-[#9EBF34] mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Beneficio 1 */}
            <div className="bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[#9EBF34] rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#001440] mb-3">
                {language === 'en' ? 'Millimetric Accuracy' : 'Precisión Milimétrica'}
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {language === 'en' 
                  ? 'We transform laser scan data into highly accurate Revit models with millimetric precision for critical coordination.'
                  : 'Transformamos datos de escaneo láser en modelos Revit de alta precisión milimétrica para coordinación crítica.'}
              </p>
            </div>

            {/* Beneficio 2 */}
            <div className="bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[#9EBF34] rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#001440] mb-3">
                {language === 'en' ? 'Fast Delivery' : 'Entrega Rápida'}
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {language === 'en' 
                  ? 'Dedicated team working on your timeline. We deliver quality BIM models within agreed deadlines.'
                  : 'Equipo dedicado trabajando en tu cronograma. Entregamos modelos BIM de calidad dentro de plazos acordados.'}
              </p>
            </div>

            {/* Beneficio 3 */}
            <div className="bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[#9EBF34] rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#001440] mb-3">
                {language === 'en' ? 'MEP Coordination Ready' : 'Listo para Coordinación MEP'}
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {language === 'en' 
                  ? 'Models prepared for clash detection and MEP coordination, following your BIM standards and protocols.'
                  : 'Modelos preparados para detección de conflictos y coordinación MEP, siguiendo tus estándares y protocolos BIM.'}
              </p>
            </div>

            {/* Beneficio 4 */}
            <div className="bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[#9EBF34] rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#001440] mb-3">
                {language === 'en' ? 'Seamless Integration' : 'Integración Perfecta'}
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {language === 'en' 
                  ? 'We integrate with your team as technical extension. Work directly in your Revit environment and standards.'
                  : 'Nos integramos con tu equipo como extensión técnica. Trabajamos directamente en tu entorno y estándares Revit.'}
              </p>
            </div>

            {/* Beneficio 5 */}
            <div className="bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[#9EBF34] rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#001440] mb-3">
                {language === 'en' ? 'Secure & Confidential' : 'Seguro y Confidencial'}
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {language === 'en' 
                  ? 'Full NDA protection and secure file transfer protocols. Your project data stays confidential.'
                  : 'Protección completa con NDA y protocolos seguros de transferencia. Tus datos de proyecto permanecen confidenciales.'}
              </p>
            </div>

            {/* Beneficio 6 */}
            <div className="bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[#9EBF34] rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#001440] mb-3">
                {language === 'en' ? 'Cost-Effective' : 'Rentable'}
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {language === 'en' 
                  ? 'Scale your production capacity without hiring. Pay only for what you need, when you need it.'
                  : 'Escala tu capacidad de producción sin contratar. Paga solo por lo que necesitas, cuando lo necesitas.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SIMPLE AND CLEAR PROCESS */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold text-[#001440] mb-4">
              {language === 'en' ? 'Simple and Clear ' : 'Proceso Simple y Claro '}
              <span className="text-[#9EBF34]">{language === 'en' ? 'Process' : ''}</span>
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              {language === 'en' 
                ? 'We turn your scan data into a clean BIM model in Revit file.'
                : 'Convertimos tus datos de escaneo en un modelo BIM limpio en archivo Revit.'}
            </p>
          </div>

          {/* Process Banner Image */}
          <div className="mb-12 max-w-6xl mx-auto">
            <img 
              src="/images/banner.png" 
              alt={language === 'en' ? 'Scan to BIM Process' : 'Proceso Scan to BIM'} 
              className="w-full h-auto rounded-xl shadow-2xl"
            />
          </div>

          {/* Process Cards Container */}
          <div className="bg-[#00162E] rounded-3xl p-8 md:p-12 shadow-2xl max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-center">
              
              {/* Card 1: PLAN & SCAN */}
              <div className="relative">
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  {/* Green Circle with Number */}
                  <div className="flex justify-center mb-6">
                    <div className="w-16 h-16 bg-[#9EBF34] rounded-full flex items-center justify-center">
                      <span className="text-white text-2xl font-bold">1</span>
                    </div>
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-xl font-bold text-[#001440] mb-6 text-center">
                    {language === 'en' ? 'PLAN & SCAN' : 'PLANIFICAR Y ESCANEAR'}
                  </h3>
                  
                  {/* Bullet Points */}
                  <ul className="space-y-3 text-gray-700 text-sm">
                    <li className="flex items-start">
                      <span className="text-[#001440] mr-2 font-bold">•</span>
                      <span>{language === 'en' ? 'Defined scope' : 'Alcance definido'}</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#001440] mr-2 font-bold">•</span>
                      <span>{language === 'en' ? 'Check scope and LOD' : 'Verificar alcance y LOD'}</span>
                    </li>
                  </ul>
                </div>
                
                {/* Arrow between cards - hidden on mobile */}
                <div className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 z-10">
                  <svg className="w-8 h-8 text-[#9EBF34]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M13.025 1l-2.847 2.828 6.176 6.176h-16.354v3.992h16.354l-6.176 6.176 2.847 2.828 10.975-11z"/>
                  </svg>
                </div>
              </div>

              {/* Card 2: PROCESS & MODEL */}
              <div className="relative">
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  {/* Green Circle with Number */}
                  <div className="flex justify-center mb-6">
                    <div className="w-16 h-16 bg-[#9EBF34] rounded-full flex items-center justify-center">
                      <span className="text-white text-2xl font-bold">2</span>
                    </div>
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-xl font-bold text-[#001440] mb-6 text-center">
                    {language === 'en' ? 'PROCESS & MODEL' : 'PROCESAR Y MODELAR'}
                  </h3>
                  
                  {/* Bullet Points */}
                  <ul className="space-y-3 text-gray-700 text-sm">
                    <li className="flex items-start">
                      <span className="text-[#001440] mr-2 font-bold">•</span>
                      <span>{language === 'en' ? 'Organized model' : 'Modelo organizado'}</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#001440] mr-2 font-bold">•</span>
                      <span>{language === 'en' ? 'Modeling (Revit, Recap, Navisworks)' : 'Modelado (Revit, Recap, Navisworks)'}</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#001440] mr-2 font-bold">•</span>
                      <span>{language === 'en' ? 'Collaboration (Teams, Zoom)' : 'Colaboración (Teams, Zoom)'}</span>
                    </li>
                  </ul>
                </div>
                
                {/* Arrow between cards - hidden on mobile */}
                <div className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 z-10">
                  <svg className="w-8 h-8 text-[#9EBF34]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M13.025 1l-2.847 2.828 6.176 6.176h-16.354v3.992h16.354l-6.176 6.176 2.847 2.828 10.975-11z"/>
                  </svg>
                </div>
              </div>

              {/* Card 3: DELIVER & VERIFY */}
              <div className="relative">
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  {/* Green Circle with Number */}
                  <div className="flex justify-center mb-6">
                    <div className="w-16 h-16 bg-[#9EBF34] rounded-full flex items-center justify-center">
                      <span className="text-white text-2xl font-bold">3</span>
                    </div>
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-xl font-bold text-[#001440] mb-6 text-center">
                    {language === 'en' ? 'DELIVER & VERIFY' : 'ENTREGAR Y VERIFICAR'}
                  </h3>
                  
                  {/* Bullet Points */}
                  <ul className="space-y-3 text-gray-700 text-sm">
                    <li className="flex items-start">
                      <span className="text-[#001440] mr-2 font-bold">•</span>
                      <span>{language === 'en' ? 'Control quality' : 'Control de calidad'}</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#001440] mr-2 font-bold">•</span>
                      <span>{language === 'en' ? 'You receive clean model' : 'Recibes modelo limpio'}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA y Contacto */}
      <section id="contact" className="scroll-mt-20">
        <Contact />
      </section>
      
      <Footer />
    </>
  );
};

export default ScanToBimPage;
