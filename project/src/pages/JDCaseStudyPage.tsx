import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Gauge, Users } from 'lucide-react';
import { ContainerScroll } from '../components/ui/container-scroll-animation';
import { ShootingStars } from '../components/ui/shooting-stars';
import { StarsBackground } from '../components/ui/stars-background';
import { useLanguage } from '../contexts/LanguageContext';

const JDCaseStudyPage = () => {
  const { t } = useLanguage();
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [lighthouseScore, setLighthouseScore] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id === 'lighthouse-section') {
            animateLighthouse();
          }
        });
      },
      { threshold: 0.3 }
    );

    const lighthouseElement = document.getElementById('lighthouse-section');
    if (lighthouseElement) observer.observe(lighthouseElement);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  const animateLighthouse = () => {
    let start = 42;
    const end = 100;
    const duration = 2000;
    const startTime = Date.now();

    const animate = () => {
      const now = Date.now();
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const current = Math.floor(start + (end - start) * easeOutQuart);

      setLighthouseScore(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    animate();
  };

  const handleSliderMove = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging) return;

    const container = e.currentTarget.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const x = ((clientX - container.left) / container.width) * 100;

    setSliderPosition(Math.min(Math.max(x, 0), 100));
  };

  const heroStats = [
    { icon: Zap, val: "+234%", label: t('jdCaseStudy.stats.bookings') },
    { icon: Gauge, val: "12ms", label: t('jdCaseStudy.stats.loadTime') },
    { icon: Users, val: "100%", label: t('jdCaseStudy.stats.satisfaction') },
  ];

  const contextItems = [
    { label: t('jdCaseStudy.context.client'), value: t('jdCaseStudy.context.clientValue') },
    { label: t('jdCaseStudy.context.role'), value: t('jdCaseStudy.context.roleValue') },
    { label: t('jdCaseStudy.context.stack'), value: t('jdCaseStudy.context.stackValue') },
    { label: t('jdCaseStudy.context.year'), value: t('jdCaseStudy.context.yearValue') },
  ];

  const performanceFeatures = t('jdCaseStudy.performance.features');

  const mobileScreens = [
    {
      title: t('jdCaseStudy.mobile.screens.hero.title'),
      image: '/images/hero.png',
      desc: t('jdCaseStudy.mobile.screens.hero.desc'),
      rotate: -6,
      scale: 0.9,
      zIndex: 10,
      delay: 0
    },
    {
      title: t('jdCaseStudy.mobile.screens.services.title'),
      image: '/images/services.png',
      desc: t('jdCaseStudy.mobile.screens.services.desc'),
      rotate: 0,
      scale: 1.1,
      zIndex: 20,
      delay: 0.2
    },
    {
      title: t('jdCaseStudy.mobile.screens.booking.title'),
      image: '/images/booking.png',
      desc: t('jdCaseStudy.mobile.screens.booking.desc'),
      rotate: 6,
      scale: 0.9,
      zIndex: 10,
      delay: 0.4
    },
  ];

  const resultsMetrics = t('jdCaseStudy.results.metrics');

  return (
    <div className="bg-[#0F131A] text-[#E6EEF6] min-h-screen">

      {/* MOBILE HERO - Simple Clean Layout */}
      {isMobile && (
        <section className="relative overflow-hidden pt-24 pb-12 px-4">
          <ShootingStars />
          <StarsBackground />

          <div className="relative max-w-5xl mx-auto z-10">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl sm:text-5xl font-bold mb-4 text-white tracking-tight leading-[1.1] text-center"
            >
              {t('jdCaseStudy.title')}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-[#BAC8D6] mb-8 leading-relaxed text-center"
            >
              {t('jdCaseStudy.subtitle')}
              <span className="text-white font-medium"> {t('jdCaseStudy.capturesLeads')}</span>.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="backdrop-blur-2xl bg-black/40 border border-white/10 rounded-2xl p-4 sm:p-6 shadow-2xl mb-8 relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#cbb7e8]/5 via-transparent to-[#556a8a]/5 rounded-2xl pointer-events-none" />

              <div className="relative grid grid-cols-3 gap-3 sm:gap-4">
                {heroStats.map((stat, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 + (idx * 0.1) }}
                    className="flex flex-col items-center text-center"
                  >
                    <div className="p-2 sm:p-3 rounded-xl bg-gradient-to-br from-[#cbb7e8]/10 to-[#556a8a]/10 border border-[#cbb7e8]/20 mb-2 sm:mb-3">
                      <stat.icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#cbb7e8]" />
                    </div>
                    <div className="text-2xl sm:text-3xl font-bold text-white mb-1">{stat.val}</div>
                    <div className="text-[10px] sm:text-xs text-[#8892b0] uppercase tracking-wider font-mono">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="rounded-2xl overflow-hidden border-2 border-white/10 shadow-2xl"
            >
              <img
                src="/images/study_case.jpeg"
                alt={t('jdCaseStudy.title')}
                className="w-full h-auto object-cover"
                draggable={false}
              />
            </motion.div>
          </div>
        </section>
      )}

      {/* DESKTOP HERO - Tablet Scroll Effect */}
      {!isMobile && (
        <section className="relative overflow-hidden pt-8">
          <ShootingStars />
          <StarsBackground />
          <ContainerScroll
            titleComponent={
              <>
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 lg:mb-8 text-white tracking-tight leading-[1.1] px-4"
                >
                  {t('jdCaseStudy.title')}
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-xl lg:text-2xl text-[#BAC8D6] max-w-3xl mx-auto mb-12 lg:mb-16 leading-relaxed px-4"
                >
                  {t('jdCaseStudy.subtitle')}
                  <span className="text-white font-medium"> {t('jdCaseStudy.capturesLeads')}</span>.
                </motion.p>

                <div className="relative max-w-5xl mx-auto px-4">
                  <div className="backdrop-blur-2xl bg-black/40 border-2 rounded-3xl p-8 lg:p-12 shadow-2xl">
                    <div className="absolute inset-0 bg-gradient-to-r from-[#cbb7e8]/5 via-transparent to-[#556a8a]/5 rounded-3xl pointer-events-none" />

                    <div className="relative grid grid-cols-3 gap-8">
                      {heroStats.map((stat, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5, delay: 0.4 + (idx * 0.1) }}
                          className="flex flex-col items-center text-center"
                        >
                          <div className="p-4 rounded-2xl bg-gradient-to-br from-[#cbb7e8]/10 to-[#556a8a]/10 border border-[#cbb7e8]/20 mb-4">
                            <stat.icon className="w-8 h-8 text-[#cbb7e8]" />
                          </div>
                          <div className="text-5xl lg:text-6xl font-bold text-white mb-2">{stat.val}</div>
                          <div className="text-sm text-[#8892b0] uppercase tracking-wider font-mono">{stat.label}</div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            }
          >
            <img
              src="/images/better_hero.png"
              alt={t('jdCaseStudy.title')}
              className="w-full h-auto rounded-2xl object-contain"
              draggable={false}
            />
          </ContainerScroll>
        </section>
      )}


      <section className="relative py-12 sm:py-16 md:py-24 lg:py-32 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {contextItems.map((item, idx) => (
              <motion.div
                key={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeInUp}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="backdrop-blur-xl bg-white/[0.02] border border-white/10 rounded-xl md:rounded-2xl p-4 sm:p-5 md:p-6 lg:p-8 hover:bg-white/[0.05] transition-all duration-300 group"
              >
                <div className="text-[#8892b0] text-[10px] sm:text-xs md:text-sm uppercase tracking-wider mb-2 md:mb-3 font-mono">{item.label}</div>
                <div className="text-white text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl font-bold group-hover:text-[#cbb7e8] transition-colors leading-tight">{item.value}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-12 sm:py-16 md:py-24 lg:py-32 px-4 md:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} transition={{ duration: 0.6 }}
            className="text-center mb-8 md:mb-12 lg:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-3 md:mb-4 lg:mb-6 tracking-tight px-4">
              {t('jdCaseStudy.transformation.title')}
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-[#BAC8D6] max-w-2xl mx-auto px-4">
              {t('jdCaseStudy.transformation.subtitle')}
              <span className="text-white font-medium"> {t('jdCaseStudy.transformation.outdated')}</span>.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative max-w-5xl mx-auto rounded-2xl md:rounded-3xl overflow-hidden border border-white/10 md:border-2 shadow-2xl cursor-ew-resize select-none touch-none"
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            onMouseMove={handleSliderMove}
            onTouchStart={() => setIsDragging(true)}
            onTouchEnd={() => setIsDragging(false)}
            onTouchMove={handleSliderMove}
          >
            <div className="relative aspect-[4/3] sm:aspect-[16/10] md:aspect-[16/9] bg-[#0a0a0a]">
              <div className="absolute inset-0">
                <img
                  src="/images/trust_before.jpeg"
                  alt="Before"
                  className="w-full h-full object-cover grayscale opacity-60"
                />
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 md:top-6 md:left-6 px-2.5 py-1.5 sm:px-3 sm:py-1.5 md:px-4 md:py-2 bg-red-500/80 backdrop-blur-sm text-white text-[10px] sm:text-xs md:text-sm font-bold rounded-full">
                  {t('jdCaseStudy.transformation.before')}
                </div>
              </div>

              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
              >
                <img
                  src="/images/trusted_after.jpeg"
                  alt="After"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3 sm:top-4 sm:right-4 md:top-6 md:right-6 px-2.5 py-1.5 sm:px-3 sm:py-1.5 md:px-4 md:py-2 bg-green-500/80 backdrop-blur-sm text-white text-[10px] sm:text-xs md:text-sm font-bold rounded-full">
                  {t('jdCaseStudy.transformation.after')}
                </div>
              </div>

              <div
                className="absolute top-0 bottom-0 w-0.5 md:w-1 bg-white cursor-ew-resize z-20"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 bg-white rounded-full shadow-2xl flex items-center justify-center">
                  <div className="flex gap-0.5 md:gap-1">
                    <div className="w-0.5 h-4 sm:h-5 md:h-6 bg-[#0F131A]" />
                    <div className="w-0.5 h-4 sm:h-5 md:h-6 bg-[#0F131A]" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="lighthouse-section" className="relative py-12 sm:py-16 md:py-24 lg:py-32 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-10 lg:gap-12 items-center">

            <motion.div
               className="order-2 md:order-1"
               initial={{ opacity: 0, x: -30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6 }}
            >
              <div className="relative max-w-sm mx-auto md:mx-0">
                <div className="backdrop-blur-2xl bg-black/40 border border-white/10 md:border-2 rounded-2xl md:rounded-3xl p-6 sm:p-8 md:p-10 lg:p-12 text-center shadow-2xl">
                  <div className="text-xs sm:text-sm text-[#8892b0] uppercase tracking-wider mb-4 sm:mb-5 md:mb-6 font-mono">
                    {t('jdCaseStudy.performance.lighthouse.title')}
                  </div>

                  <div className="relative inline-block">
                    <svg className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 transform -rotate-90">
                      <circle
                        cx={window.innerWidth < 640 ? "64" : window.innerWidth < 768 ? "80" : "96"}
                        cy={window.innerWidth < 640 ? "64" : window.innerWidth < 768 ? "80" : "96"}
                        r={window.innerWidth < 640 ? "52" : window.innerWidth < 768 ? "66" : "80"}
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth={window.innerWidth < 640 ? "8" : window.innerWidth < 768 ? "10" : "12"}
                        fill="none"
                      />
                      <circle
                        cx={window.innerWidth < 640 ? "64" : window.innerWidth < 768 ? "80" : "96"}
                        cy={window.innerWidth < 640 ? "64" : window.innerWidth < 768 ? "80" : "96"}
                        r={window.innerWidth < 640 ? "52" : window.innerWidth < 768 ? "66" : "80"}
                        stroke="url(#scoreGradient)"
                        strokeWidth={window.innerWidth < 640 ? "8" : window.innerWidth < 768 ? "10" : "12"}
                        fill="none"
                        strokeDasharray={`${(lighthouseScore / 100) * (window.innerWidth < 640 ? 326.73 : window.innerWidth < 768 ? 414.69 : 502.65)} ${window.innerWidth < 640 ? 326.73 : window.innerWidth < 768 ? 414.69 : 502.65}`}
                        strokeLinecap="round"
                        className="transition-all duration-300"
                      />
                      <defs>
                        <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor={lighthouseScore < 50 ? '#ef4444' : lighthouseScore < 90 ? '#f59e0b' : '#22c55e'} />
                          <stop offset="100%" stopColor={lighthouseScore < 50 ? '#dc2626' : lighthouseScore < 90 ? '#d97706' : '#16a34a'} />
                        </linearGradient>
                      </defs>
                    </svg>

                    <div className="absolute inset-0 flex items-center justify-center">
                      <div>
                        <div className={`text-4xl sm:text-5xl md:text-6xl font-bold transition-colors duration-300 ${
                          lighthouseScore < 50 ? 'text-red-500' : lighthouseScore < 90 ? 'text-yellow-500' : 'text-green-500'
                        }`}>
                          {lighthouseScore}
                        </div>
                        <div className="text-[9px] sm:text-[10px] md:text-xs text-[#8892b0] uppercase tracking-wider font-mono mt-0.5 md:mt-1">
                          {lighthouseScore < 50 ? t('jdCaseStudy.performance.lighthouse.poor') : lighthouseScore < 90 ? t('jdCaseStudy.performance.lighthouse.good') : t('jdCaseStudy.performance.lighthouse.excellent')}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 sm:mt-7 md:mt-8 pt-4 sm:pt-5 md:pt-6 border-t border-white/10">
                    <div className="flex justify-between text-xs sm:text-sm">
                      <span className="text-[#8892b0]">{t('jdCaseStudy.performance.lighthouse.previous')}</span>
                      <span className="text-red-500 font-bold">42</span>
                    </div>
                    <div className="flex justify-between text-xs sm:text-sm mt-1.5 md:mt-2">
                      <span className="text-[#8892b0]">{t('jdCaseStudy.performance.lighthouse.current')}</span>
                      <span className="text-green-500 font-bold">100</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
               className="order-1 md:order-2"
               initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 md:mb-5 lg:mb-6 tracking-tight">
                {t('jdCaseStudy.performance.title')}
              </h2>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-[#BAC8D6] leading-relaxed mb-6 md:mb-7 lg:mb-8">
                {t('jdCaseStudy.performance.description')}
                <span className="text-white font-medium"> {t('jdCaseStudy.performance.improvement')}</span>.
              </p>

              <div className="space-y-3 md:space-y-4">
                {Array.isArray(performanceFeatures) && performanceFeatures.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + (idx * 0.1) }}
                    className="flex items-start gap-2.5 md:gap-3 text-sm sm:text-base text-[#BAC8D6]"
                  >
                    <svg className="w-4 h-4 md:w-5 md:h-5 text-[#cbb7e8] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="relative py-12 sm:py-16 md:py-24 lg:py-32 px-4 md:px-8 bg-gradient-to-b from-[#0F131A] via-[#12151A] to-[#0F131A]">
        <div className="max-w-7xl mx-auto">

          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} transition={{ duration: 0.6 }}
            className="text-center mb-12 md:mb-16 lg:mb-20"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 md:mb-5 lg:mb-6 tracking-tight">
              {t('jdCaseStudy.mobile.title')}
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-[#BAC8D6] leading-relaxed max-w-3xl mx-auto px-4">
              {t('jdCaseStudy.mobile.subtitle')}
              <span className="text-white font-medium"> {t('jdCaseStudy.mobile.thumbFriendly')}</span> {t('jdCaseStudy.mobile.fastInteractions').toLowerCase()}.
            </p>
          </motion.div>

          <div className="flex flex-col md:flex-row justify-center items-center md:items-end gap-12 md:gap-4 lg:gap-8 max-w-6xl mx-auto mt-16 md:mt-24 mb-12">
            {mobileScreens.map((phone, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: phone.delay, ease: "easeOut" }}
                viewport={{ once: true }}
                className={`relative group flex flex-col items-center ${idx === 1 ? 'md:-mb-8' : ''}`}
                style={{ zIndex: phone.zIndex }}
              >
                <div
                  className="relative transition-transform duration-500 ease-in-out hover:scale-[1.02] hover:z-30 hover:-translate-y-2 cursor-pointer"
                  style={{
                    transform: typeof window !== 'undefined' && window.innerWidth >= 768
                      ? `rotate(${phone.rotate}deg) scale(${phone.scale})`
                      : 'none'
                  }}
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-[#cbb7e8]/20 blur-[60px] rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <img
                    src={phone.image}
                    alt={phone.title}
                    className="relative w-[280px] sm:w-[300px] md:w-[340px] h-auto object-contain drop-shadow-2xl"
                    draggable={false}
                  />
                </div>

                <div className="text-center mt-6 md:mt-10 opacity-80 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="text-lg md:text-xl font-bold text-white mb-1">{phone.title}</h3>
                  <p className="text-xs md:text-sm text-[#BAC8D6] font-medium">{phone.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="relative pt-24 pb-24 px-4 md:px-8">

        <section className="max-w-7xl mx-auto mb-32">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row gap-8 md:items-end justify-between mb-16 border-b border-white/10 pb-12"
          >
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-4">
                {t('jdCaseStudy.results.title')} <span className="text-[#cbb7e8]">{t('jdCaseStudy.results.subtitle')}</span>
              </h2>
              <p className="text-lg text-[#BAC8D6]">
                {t('jdCaseStudy.results.description')}
              </p>
            </div>
            <div className="hidden md:block">
               <div className="px-4 py-2 rounded-full border border-[#cbb7e8]/30 text-[#cbb7e8] text-xs font-bold uppercase tracking-widest">
                 {t('jdCaseStudy.results.verified')}
               </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Array.isArray(resultsMetrics) && resultsMetrics.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-8 rounded-3xl bg-[#12151A] border border-white/5 hover:border-[#cbb7e8]/30 transition-colors duration-500"
              >
                <div className="text-5xl md:text-7xl font-bold text-white mb-4 group-hover:text-[#cbb7e8] transition-colors">
                  {stat.value}
                </div>
                <div className="h-px w-12 bg-white/20 mb-6 group-hover:w-full group-hover:bg-[#cbb7e8]/50 transition-all duration-500" />
                <h3 className="text-lg font-bold text-white mb-1">{stat.label}</h3>
                <p className="text-sm text-[#8892b0]">{stat.sub}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative rounded-[3rem] p-[1px] bg-gradient-to-br from-[#cbb7e8] via-[#556a8a] to-[#0F131A]"
          >

            <div className="relative rounded-[3rem] bg-[#0F131A] overflow-hidden">

              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none" />
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#cbb7e8]/10 blur-[120px] rounded-full pointer-events-none" />

              <div className="relative z-10 flex flex-col md:flex-row">

                <div className="flex-1 p-10 md:p-16 flex flex-col justify-center border-b md:border-b-0 md:border-r border-white/10">
                  <h3 className="text-3xl md:text-5xl font-bold text-white mb-6">
                    {t('jdCaseStudy.final.title')}
                  </h3>
                  <p className="text-[#BAC8D6] text-lg mb-10 max-w-md">
                    {t('jdCaseStudy.final.description')}
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <a
                      href="/contact?mode=project"
                      onClick={(e) => {
                        e.preventDefault();
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                        window.location.href = '/contact?mode=project';
                      }}
                      className="px-8 py-4 bg-[#cbb7e8] text-[#0F131A] rounded-full font-bold hover:shadow-[0_0_30px_rgba(203,183,232,0.4)] transition-all transform hover:-translate-y-1 cursor-pointer text-center"
                    >
                      {t('jdCaseStudy.final.startProject')}
                    </a>
                    <a
                      href="/contact?mode=general"
                      onClick={(e) => {
                        e.preventDefault();
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                        window.location.href = '/contact?mode=general';
                      }}
                      className="px-8 py-4 bg-transparent border border-white/20 text-white rounded-full font-bold hover:bg-white/5 transition-all cursor-pointer text-center"
                    >
                      {t('jdCaseStudy.final.scheduleCall')}
                    </a>
                  </div>
                </div>

                <a href="#" className="md:w-[400px] bg-white/[0.02] p-10 md:p-16 flex flex-col justify-center relative group cursor-pointer hover:bg-white/[0.04] transition-colors">
                  <div className="text-xs font-bold text-[#8892b0] uppercase tracking-widest mb-4">
                    {t('jdCaseStudy.final.nextCase')}
                  </div>

                  <h4 className="text-2xl font-bold text-white mb-2 group-hover:text-[#cbb7e8] transition-colors">
                    {t('jdCaseStudy.final.comingSoon')}
                  </h4>
                  <p className="text-sm text-[#8892b0] mb-8">
                    {t('jdCaseStudy.final.moreDetails')}
                  </p>

                  <div className="flex items-center gap-3 text-white font-bold text-sm">
                    {t('jdCaseStudy.final.workInProgress')}
                    <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-[#cbb7e8] group-hover:text-[#0F131A] group-hover:border-[#cbb7e8] transition-all">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </a>

              </div>
            </div>
          </motion.div>
        </section>

      </div>

    </div>
  );
};

export default JDCaseStudyPage;
