import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

import { ShootingStars } from './ui/shooting-stars';
import { StarsBackground } from './ui/stars-background';
import { useLanguage } from '../contexts/LanguageContext';

const CaseStudies = () => {
  const { t } = useLanguage();
  const [width, setWidth] = useState(0);

  // 1. Separate Refs for the Viewport and the Moving Track
  const carouselWrapperRef = useRef(null);
  const carouselTrackRef = useRef(null);

  const headerRef = useRef(null);
  const carouselContainerRef = useRef(null);

  const isHeaderInView = useInView(headerRef, { once: true, margin: "-100px" });
  const isCarouselInView = useInView(carouselContainerRef, { once: true, margin: "-100px" });

  const studiesData = t('caseStudies.studies');
  const metricsLabels = t('caseStudies.metricsLabels');

  const studies = [
    {
      title: studiesData[0].title,
      category: studiesData[0].category,
      metrics: studiesData[0].metrics,
      image: '/images/500x500.jpg',
      isActive: true,
    },
    {
      title: studiesData[1].title,
      category: studiesData[1].category,
      metrics: studiesData[1].metrics,
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop',
      isActive: false,
    },
    {
      title: studiesData[2].title,
      category: studiesData[2].category,
      metrics: studiesData[2].metrics,
      image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2664&auto=format&fit=crop',
      isActive: false,
    },
    {
      title: studiesData[3].title,
      category: studiesData[3].category,
      metrics: studiesData[3].metrics,
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2670&auto=format&fit=crop',
      isActive: false,
    },
  ];

  // 2. Fixed Width Calculation
  useEffect(() => {
    const calculateWidth = () => {
      if (carouselTrackRef.current && carouselWrapperRef.current) {
        // Measure the full width of the content
        const trackWidth = carouselTrackRef.current.scrollWidth;
        // Measure the width of the visible window
        const wrapperWidth = carouselWrapperRef.current.offsetWidth;
        
        // The drag constraint is the difference + a little buffer
        // If track is smaller than wrapper, width should be 0 (no drag needed)
        const constraint = trackWidth - wrapperWidth;
        setWidth(constraint > 0 ? constraint + 48 : 0);
      }
    };

    // Calculate immediately and after a short delay to ensure DOM is painted
    calculateWidth();
    const timer = setTimeout(calculateWidth, 100);

    window.addEventListener('resize', calculateWidth);
    return () => {
      window.removeEventListener('resize', calculateWidth);
      clearTimeout(timer);
    };
  }, []);

  return (
    <section id="work" className="relative py-24 md:py-32 overflow-hidden bg-[#0F131A]">
      
      {/* BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none">
        <StarsBackground />
        <ShootingStars />
      </div>

      <motion.div
        ref={headerRef}
        initial={{ opacity: 0, y: 20 }}
        animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-7xl mx-auto px-6 lg:px-12 mb-12 md:mb-24 relative z-10"
      >
        <div className="flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6">
              {t('caseStudies.title')}
            </h2>
            <p className="text-lg md:text-xl text-[#BAC8D6] leading-relaxed">
              {t('caseStudies.subtitle')}
              <span className="text-white font-medium"> {t('caseStudies.impression')}</span>,
              <span className="text-white font-medium"> {t('caseStudies.engage')}</span>, {t('caseStudies.results').toLowerCase()}.
            </p>
          </div>
          <a
            href="/case-studies"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
              window.location.href = '/case-studies';
            }}
            className="hidden md:flex items-center gap-2 text-white hover:text-[#cbb7e8] transition-colors group cursor-pointer"
          >
            <span className="font-medium">{t('caseStudies.viewAll')}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </motion.div>

      {/* DRAG CAROUSEL CONTAINER */}
      <motion.div
        ref={carouselContainerRef}
        initial={{ opacity: 0, y: 30 }}
        animate={isCarouselInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
        className="relative z-20 overflow-hidden"
      >
        {/* VIEWPORT WRAPPER (Static) */}
        <div 
            ref={carouselWrapperRef} 
            className="px-6 lg:px-12 pb-20 overflow-visible"
        >
          {/* MOVING TRACK (Draggable) */}
          <motion.div 
            ref={carouselTrackRef}
            drag="x" 
            dragConstraints={{ right: 0, left: -width }}
            dragElastic={0.1} // Adds a nice rubber-band effect
            whileTap={{ cursor: "grabbing" }}
            className="flex gap-6 md:gap-8 cursor-grab active:cursor-grabbing touch-pan-y" 
          >
            {studies.map((study, index) => {
              const sizes = [
                { rotation: '-1deg', margin: '20px' },
                { rotation: '2deg',  margin: '80px' },
                { rotation: '-1.5deg', margin: '0px' },
                { rotation: '1deg',  margin: '60px' },
              ];
              const config = sizes[index % sizes.length];

              return (
                <motion.div
                  key={index}
                  className="
                    relative flex-shrink-0 
                    w-[85vw] h-[500px] mt-0 rotate-0
                    md:w-[500px] md:h-[600px]
                    md:mt-[var(--desktop-margin)]
                    md:rotate-[var(--desktop-rotate)]
                    rounded-3xl overflow-hidden 
                    transition-all duration-500
                    group
                    border border-white/5
                  "
                  style={{
                    '--desktop-margin': config.margin,
                    '--desktop-rotate': config.rotation,
                  }}
                >
                  {/* IMAGE */}
                  <div className="absolute inset-0">
                    <img
                      src={study.image}
                      alt={study.title}
                      className={`w-full h-full object-cover transition-all duration-700 pointer-events-none ${
                        study.isActive ? 'group-hover:scale-110' : 'grayscale blur-[2px]'
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F131A] via-[#0F131A]/60 to-transparent" />
                  </div>

                  {/* COMING SOON TAG */}
                  {!study.isActive && (
                    <div className="absolute top-6 right-6 z-20">
                      <span className="px-4 py-2 rounded-full bg-[#cbb7e8]/20 border border-[#cbb7e8] text-[#cbb7e8] text-xs font-bold tracking-wider uppercase backdrop-blur-xl">
                        {t('caseStudiesPage.comingSoon')}
                      </span>
                    </div>
                  )}

                  {/* BORDER GLOW */}
                  <div className="absolute inset-0 border-2 border-white/5 group-hover:border-[#cbb7e8]/50 rounded-3xl transition-all duration-500" />

                  {/* CONTENT */}
                  <div className="relative h-full flex flex-col justify-end p-6 md:p-10 select-none">
                    <div className="mb-4">
                      <span className="text-xs md:text-sm text-[#cbb7e8] font-bold tracking-wider uppercase bg-[#cbb7e8]/10 px-3 py-1 rounded-full border border-[#cbb7e8]/20">
                        {study.category}
                      </span>
                    </div>

                    <h3 className="text-4xl md:text-5xl font-bold mb-6 text-white group-hover:text-[#cbb7e8] transition-colors duration-500 relative z-10">
                      <span className="absolute -left-2 -top-12 text-8xl md:text-9xl font-bold text-transparent stroke-white opacity-10 pointer-events-none"
                            style={{ WebkitTextStroke: '1px rgba(255,255,255,0.2)' }}>
                        {(index + 1).toString().padStart(2, '0')}
                      </span>
                      {study.title}
                    </h3>

                    <div className="grid grid-cols-3 gap-4 mb-6 md:mb-8 border-t border-white/10 pt-6">
                      {Object.entries(study.metrics || {}).map(([key, value]) => (
                        <div key={key}>
                          <div className={`text-lg md:text-2xl font-bold mb-1 ${study.isActive ? 'text-white' : 'text-[#556a8a]'}`}>
                            {value}
                          </div>
                          <div className="text-[10px] md:text-xs text-[#8892b0] uppercase tracking-wide">{metricsLabels[key]}</div>
                        </div>
                      ))}
                    </div>

                    {study.isActive && (
                      <a
                        href="/case-study/jd-mobile-detailing"
                        onClick={(e) => {
                          e.preventDefault();
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                          window.location.href = '/case-study/jd-mobile-detailing';
                        }}
                        className="flex items-center gap-2 text-sm font-semibold text-white group-hover:gap-4 transition-all duration-300 cursor-pointer"
                      >
                        {t('caseStudies.viewCaseStudy')} <ArrowRight className="w-4 h-4 text-[#cbb7e8]" />
                      </a>
                    )}

                    {!study.isActive && (
                      <div className="text-sm text-[#8892b0] italic">
                        {t('caseStudies.availableSoon')}
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default CaseStudies;