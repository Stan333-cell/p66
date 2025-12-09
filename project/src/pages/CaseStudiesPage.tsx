import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ShootingStars } from '../components/ui/shooting-stars';
import { StarsBackground } from '../components/ui/stars-background';
import { useLanguage } from '../contexts/LanguageContext';

const CaseStudiesPage = () => {
  const { t } = useLanguage();
  const studiesData = t('caseStudies.studies');
  const metricsLabels = t('caseStudies.metricsLabels');

  const studies = [
    {
      title: studiesData[0].title,
      category: studiesData[0].category,
      metrics: studiesData[0].metrics,
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop',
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

  // Helper variant for text staggering
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="bg-[#0F131A] text-[#E6EEF6] min-h-screen">

      {/* HEADER SECTION */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 px-4 md:px-8 overflow-hidden">
        <div className="absolute inset-0">
          <ShootingStars starColor="#cbb7e8" trailColor="#556a8a" />
          <StarsBackground />
        </div>

        <div className="relative max-w-5xl mx-auto text-center z-10">
          
          {/* 1. ANIMATED BADGE */}
          <motion.div
            initial="hidden" animate="visible" variants={fadeInUp} transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-[#BAC8D6] mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#cbb7e8] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#cbb7e8]"></span>
            </span>
            {t('caseStudiesPage.badge')}
          </motion.div>

          {/* 2. ANIMATED TITLE */}
          <motion.h1
            initial="hidden" animate="visible" variants={fadeInUp} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 text-white tracking-tight leading-[1.1]"
          >
            {t('caseStudiesPage.title1')}
            <br />
            <span className="bg-gradient-to-r from-[#cbb7e8] via-[#a8bfe3] to-[#556a8a] bg-clip-text text-transparent">
              {t('caseStudiesPage.title2')}
            </span>
          </motion.h1>

          {/* 3. ANIMATED SUBTITLE */}
          <motion.p
            initial="hidden" animate="visible" variants={fadeInUp} transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl md:text-2xl text-[#BAC8D6] max-w-3xl mx-auto leading-relaxed"
          >
            {t('caseStudiesPage.subtitle')}
            <span className="text-white font-medium"> {t('caseStudiesPage.standOut')}</span>,
            <span className="text-white font-medium"> {t('caseStudiesPage.engage')}</span>, {t('caseStudiesPage.convert')}.
          </motion.p>
        </div>
      </section>

      {/* CASE STUDIES GRID */}
      <section className="relative py-16 md:py-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {studies.map((study, index) => (
              <motion.div
                key={index}
                // UPDATED: Use whileInView so they fade in on scroll, not just on load
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }} // Triggers slightly before element hits bottom of screen
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative group"
              >
                <div className="relative h-[600px] rounded-3xl overflow-hidden border-2 border-white/5 hover:border-[#cbb7e8]/50 transition-all duration-500">

                  {/* IMAGE */}
                  <div className="absolute inset-0">
                    <img
                      src={study.image}
                      alt={study.title}
                      className={`w-full h-full object-cover transition-all duration-700 ${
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

                  {/* CONTENT */}
                  <div className="relative h-full flex flex-col justify-end p-8 select-none">
                    <div className="mb-4">
                      <span className="text-sm text-[#cbb7e8] font-bold tracking-wider uppercase bg-[#cbb7e8]/10 px-3 py-1 rounded-full border border-[#cbb7e8]/20">
                        {study.category}
                      </span>
                    </div>

                    <h3 className="text-4xl font-bold mb-6 text-white group-hover:text-[#cbb7e8] transition-colors duration-500 relative z-10">
                      <span className="absolute -left-2 -top-12 text-8xl font-bold text-transparent stroke-white opacity-10 pointer-events-none"
                            style={{ WebkitTextStroke: '1px rgba(255,255,255,0.2)' }}>
                        {(index + 1).toString().padStart(2, '0')}
                      </span>
                      {study.title}
                    </h3>

                    <div className="grid grid-cols-3 gap-4 mb-8 border-t border-white/10 pt-6">
                      {Object.entries(study.metrics || {}).map(([key, value]) => (
                        <div key={key}>
                          <div className={`text-2xl font-bold mb-1 ${study.isActive ? 'text-white' : 'text-[#556a8a]'}`}>
                            {value}
                          </div>
                          <div className="text-xs text-[#8892b0] uppercase tracking-wide">{metricsLabels[key]}</div>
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
                        {t('caseStudiesPage.viewCaseStudy')} <ArrowRight className="w-4 h-4 text-[#cbb7e8]" />
                      </a>
                    )}

                    {!study.isActive && (
                      <div className="text-sm text-[#8892b0] italic">
                        {t('caseStudiesPage.availableSoon')}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section id="contact" className="relative py-16 md:py-32 px-4 md:px-8 overflow-hidden bg-[#0F131A] flex justify-center">

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-[#cbb7e8]/20 blur-[80px] md:blur-[120px] rounded-full pointer-events-none mix-blend-screen" />

        {/* 4. CTA CARD ANIMATION (Scale Up) */}
        <motion.div 
          className="relative w-full max-w-5xl z-10"
          initial={{ opacity: 0, scale: 0.9, y: 40 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >

          <div className="group relative backdrop-blur-3xl bg-black/40 border border-white/10 border-t-white/20 rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl">

            <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-black/20 pointer-events-none" />

            <div className="absolute -inset-[100%] bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 transition-transform duration-1000 ease-in-out group-hover:translate-x-full pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center text-center py-12 md:py-24 px-6 md:px-12 lg:px-20 space-y-6 md:space-y-10">

              <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight text-white">
                {t('cta.title1')}
                <br className="hidden md:block" />
                <span className=" bg-gradient-to-r from-[#cbb7e8] via-[#a8bfe3] to-[#556a8a] bg-clip-text text-transparent pb-2">
                  {" "}{t('cta.title2')}
                </span>
              </h2>

              <p className="text-base sm:text-lg md:text-xl text-[#BAC8D6] max-w-2xl mx-auto leading-relaxed">
                {t('cta.subtitle')}
                <span className="text-white font-medium"> {t('cta.engage')}</span>.
              </p>

              <div className="pt-4 md:pt-8 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full sm:w-auto">

                <a
                  href="/contact?mode=project"
                  onClick={(e) => {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    window.location.href = '/contact?mode=project';
                  }}
                  className="w-full sm:w-auto group relative px-8 md:px-10 py-4 md:py-5 bg-gradient-to-r from-[#cbb7e8] to-[#556a8a] text-[#0F131A] rounded-full text-lg font-bold transition-all duration-300 hover:shadow-[0_0_40px_rgba(203,183,232,0.4)] hover:-translate-y-1 active:scale-95 active:translate-y-0 cursor-pointer flex items-center justify-center"
                >
                  <span className="flex items-center justify-center gap-3">
                    {t('cta.startProject')}
                    <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </a>

                <a
                  href="/contact?mode=general"
                  onClick={(e) => {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    window.location.href = '/contact?mode=general';
                  }}
                  className="w-full sm:w-auto py-3 text-[#cbb7e8] font-medium text-base hover:text-white transition-colors duration-300 underline-offset-4 hover:underline cursor-pointer text-center"
                >
                  {t('cta.scheduleCall')}
                </a>
              </div>

            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default CaseStudiesPage;