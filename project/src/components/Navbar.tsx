import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const Navbar = () => {
  const { t, language, setLanguage } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('nav.caseStudies'), href: '/case-studies' },
    { name: t('nav.services'), href: '/services' },
    { name: t('nav.process'), href: '/#process' },
    { name: t('nav.contact'), href: '/contact?mode=general' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    const [path, hash] = href.split('#');
    const isHomePage = window.location.pathname === '/';

    if (hash) {
      if (isHomePage) {
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          setActiveSection(hash);
        }
      } else {
        window.location.href = href;
      }
    } else if (href.startsWith('#')) {
      const sectionId = href.slice(1);
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setActiveSection(sectionId);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.location.href = href;
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex flex-col items-center pt-6 px-4">
      
      {/* 1. THE MAIN PILL NAVBAR */}
      <div
        className={`
          relative z-50 flex items-center justify-between
          gap-12
          px-8 py-3 
          rounded-full
          backdrop-blur-xl
          border-2
          transition-all duration-500
          ${scrolled || mobileMenuOpen
            ? 'bg-[#0F131A]/95 border-white/10 shadow-2xl shadow-[#cbb7e8]/5'
            : 'bg-[#0F131A]/70 border-white/5'
          }
        `}
      >
        {/* LOGO */}
        <a
          href="/"
          className="group relative shrink-0"
          onClick={(e) => {
            e.preventDefault();
            setMobileMenuOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
            window.location.href = '/';
          }}
        >
            <span className="text-xl md:text-2xl font-extrabold tracking-tight bg-gradient-to-r from-white via-[#E6EEF6] to-[#BAC8D6] bg-clip-text text-transparent transition-all duration-300 group-hover:from-[#cbb7e8] group-hover:to-[#556a8a]">
                WEBLYO
            </span>
        </a>

        {/* DESKTOP LINKS */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative text-sm font-medium text-[#E6EEF6] hover:text-[#cbb7e8] transition-colors duration-300 group whitespace-nowrap"
              onClick={(e) => handleNavClick(e, link.href)}
            >
              {link.name}
              <span
                className={`absolute -bottom-1 left-0 h-[2px] bg-gradient-to-r from-[#cbb7e8] to-[#556a8a] transition-all duration-300 ${
                  activeSection === link.href.split('#')[1] ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              />
            </a>
          ))}
        </div>

        {/* DESKTOP CTA */}
        <Link to="/contact?mode=project">
        <button className="hidden md:block px-8 py-2.5 bg-gradient-to-r from-[#cbb7e8] to-[#556a8a] text-[#0F131A] rounded-full text-sm font-bold tracking-wide transition-all duration-300 hover:shadow-[0_0_20px_rgba(85,106,138,0.12)] hover:scale-105 whitespace-nowrap">
          {t('nav.letsTalk')}
        </button>
          </Link>

        {/* MOBILE TOGGLE (HAMBURGER) */}
        <button 
          className="md:hidden text-[#E6EEF6] p-1 transition-transform duration-300"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>


      {/* 2. THE MOBILE DROPDOWN CARD */}
      {/* Absolute positioning places it relative to the <nav> flex column, directly under the pill */}
      <div 
        className={`
          absolute top-full mt-2 w-[90%] max-w-[400px]
          flex flex-col gap-2 p-4
          bg-[#0F131A]/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl
          origin-top transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]
          ${mobileMenuOpen 
            ? 'opacity-100 scale-100 translate-y-0 visible' 
            : 'opacity-0 scale-95 -translate-y-4 invisible pointer-events-none'
          }
        `}
      >
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={(e) => handleNavClick(e, link.href)}
            className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors group"
          >
            <span className="text-lg font-medium text-[#E6EEF6] group-hover:text-[#cbb7e8]">
              {link.name}
            </span>
            {/* Small arrow icon for premium feel */}
            <svg className="w-4 h-4 text-[#556a8a] group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg>
          </a>
        ))}

        {/* SEPARATOR LINE */}
        <div className="h-px bg-white/10 my-2" />

        {/* LANGUAGE SELECTOR */}
        <div className="px-3 py-4">
          <div className="text-[10px] font-bold text-[#556a8a] uppercase tracking-widest mb-3">
            Language
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                setLanguage('en');
                setMobileMenuOpen(false);
              }}
              className={`py-2.5 px-4 rounded-lg text-sm font-bold transition-all ${
                language === 'en'
                  ? 'bg-[#cbb7e8] text-[#0F131A]'
                  : 'bg-white/5 text-[#BAC8D6] hover:bg-white/10'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => {
                setLanguage('ro');
                setMobileMenuOpen(false);
              }}
              className={`py-2.5 px-4 rounded-lg text-sm font-bold transition-all ${
                language === 'ro'
                  ? 'bg-[#cbb7e8] text-[#0F131A]'
                  : 'bg-white/5 text-[#BAC8D6] hover:bg-white/10'
              }`}
            >
              RO
            </button>
          </div>
        </div>

        {/* SEPARATOR LINE */}
        <div className="h-px bg-white/10 my-2" />

        {/* MOBILE CTA */}
        <Link to="/contact?mode=project">
        <button className="w-full py-3 bg-gradient-to-r from-[#cbb7e8] to-[#556a8a] text-[#0F131A] rounded-xl text-sm font-bold tracking-wide hover:shadow-[0_0_20px_rgba(85,106,138,0.12)]">
            {t('nav.letsTalk')}
        </button>
          </Link>
      </div>
    </nav>
  );
};

export default Navbar;