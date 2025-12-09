import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ValueProps from './components/ValueProps';
import CaseStudies from './components/CaseStudies';
import SocialProof from './components/SocialProof';
import Services from './components/Services';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import FilmGrain from './components/FilmGrain';
import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader';
import ScrollToTop from './components/ScrollToTop';
import LanguageSwitcher from './components/LanguageSwitcher';
import ServicesPage from './pages/ServicesPage';
import CaseStudiesPage from './pages/CaseStudiesPage';
import JDCaseStudyPage from './pages/JDCaseStudyPage';
import ContactPage from './pages/ContactPage';

function App() {
  const [isLoading, setIsLoading] = useState(() => {
    if (typeof window !== 'undefined') {
      const hasVisited = localStorage.getItem('hasVisitedBefore');
      return !hasVisited;
    }
    return true;
  });

  useEffect(() => {
    if (isLoading === false) {
      localStorage.setItem('hasVisitedBefore', 'true');
    }
  }, [isLoading]);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const parallaxElements = document.querySelectorAll('[data-parallax]');

      parallaxElements.forEach((el) => {
        const speed = parseFloat(el.getAttribute('data-parallax') || '0.5');
        const yPos = -(scrolled * speed);
        (el as HTMLElement).style.transform = `translateY(${yPos}px)`;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const HomePage = () => {
    useEffect(() => {
      const hash = window.location.hash.slice(1);
      if (hash) {
        setTimeout(() => {
          const element = document.getElementById(hash);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 100);
      }
    }, []);

    return (
      <>
        {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}
        <div className="bg-[#0F131A] text-[#E6EEF6]">
          <FilmGrain />
          <CustomCursor />
          <LanguageSwitcher />
          <Navbar />
          <Hero />
          <CaseStudies />
          <Services />
          <Process />
          <Testimonials />
          <FAQ />
          <CTA />
          <Footer />
        </div>
      </>
    );
  };

  return (
    <LanguageProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={
            <>
              {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}
              <div className="bg-[#0F131A] text-[#E6EEF6]">
                <FilmGrain />
                <CustomCursor />
                <LanguageSwitcher />
                <Navbar />
                <ServicesPage />
                <Footer />
              </div>
            </>
          } />
          <Route path="/case-studies" element={
            <>
              {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}
              <div className="bg-[#0F131A] text-[#E6EEF6]">
                <FilmGrain />
                <CustomCursor />
                <LanguageSwitcher />
                <Navbar />
                <CaseStudiesPage />
                <Footer />
              </div>
            </>
          } />
          <Route path="/case-study/jd-mobile-detailing" element={
            <>
              {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}
              <div className="bg-[#0F131A] text-[#E6EEF6]">
                <FilmGrain />
                <CustomCursor />
                <LanguageSwitcher />
                <Navbar />
                <JDCaseStudyPage />
                <Footer />
              </div>
            </>
          } />
          <Route path="/contact" element={
            <>
              {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}
              <div className="bg-[#0F131A] text-[#E6EEF6]">
                <FilmGrain />
                <CustomCursor />
                <LanguageSwitcher />
                <Navbar />
                <ContactPage />
                <Footer />
              </div>
            </>
          } />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}
export default App;
