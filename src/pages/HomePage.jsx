import { useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Portfolio from '../components/Portfolio';
import CaseStudy from '../components/CaseStudy';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const HomePage = () => {
  const { t, language } = useLanguage();
  const [showHeroAnimation, setShowHeroAnimation] = useState(false);

  useEffect(() => {
    // console.log('HomePage: Language changed to', language);
    
    // Scroll to top when language changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Reset hero animation
    setShowHeroAnimation(false);
    
    // Reset all scroll animations
    const elementsToReset = document.querySelectorAll('[data-animation]');
    // console.log('🔄 Resetting', elementsToReset.length, 'animated elements');
    elementsToReset.forEach(element => {
      // Remove any existing animation classes
      const animationType = element.getAttribute('data-animation');
      if (animationType) {
        element.classList.remove(animationType);
      }
      // Ensure scroll-animate class is present
      if (!element.classList.contains('scroll-animate')) {
        element.classList.add('scroll-animate');
      }
    });
    
    // Trigger hero animation
    const heroTimer = setTimeout(() => {
      setShowHeroAnimation(true);
    }, 100);

    // Scroll animations observer
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.15
    };

    const observerCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const animationType = entry.target.getAttribute('data-animation');
          if (animationType) {
            // console.log('✨ Activating animation:', animationType, 'on', entry.target.tagName);
            // Add the animation class directly - CSS will handle the animation
            entry.target.classList.add(animationType);
            // Don't unobserve so it can re-animate on language change
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    // Wait a bit for components to render before observing
    const setupObserverTimer = setTimeout(() => {
      const elementsToAnimate = document.querySelectorAll('.scroll-animate');
      // console.log('🎬 Observing', elementsToAnimate.length, 'elements for scroll animations');
      elementsToAnimate.forEach(element => {
        // console.log('Element:', element.tagName, 'Animation:', element.getAttribute('data-animation'));
        observer.observe(element);
      });
    }, 500); // Increased delay to ensure components are fully rendered

    return () => {
      clearTimeout(heroTimer);
      clearTimeout(setupObserverTimer);
      observer.disconnect();
    };
  }, [language]); // Changed from [t] to [language] for more direct dependency

  return (
    <main className="w-full">
      <Hero showAnimation={showHeroAnimation} />
      <Services />
      <Portfolio />
      <CaseStudy />
      <Contact />
      <Footer />
    </main>
  );
};

export default HomePage;
