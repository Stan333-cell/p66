import { ArrowRight, Code, Palette, MapPin, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { ShootingStars } from '../components/ui/shooting-stars';
import { StarsBackground } from '../components/ui/stars-background';
import { useLanguage } from '../contexts/LanguageContext';

const ServicesPage = () => {
  const { t } = useLanguage();

  const services = [
    {
      icon: Palette,
      titleKey: "servicesPage.brandIdentity.tagline",
      descriptionKey: "servicesPage.brandIdentity.description",
      includedKey: "servicesPage.brandIdentity.included",
      image: "images/brand.jpg",
    },
    {
      icon: Code,
      titleKey: "servicesPage.customDevelopment.tagline",
      descriptionKey: "servicesPage.customDevelopment.description",
      includedKey: "servicesPage.customDevelopment.included",
      image: "images/dev.jpg",
    },
    {
      icon: MapPin,
      titleKey: "servicesPage.localDominance.tagline",
      descriptionKey: "servicesPage.localDominance.description",
      includedKey: "servicesPage.localDominance.included",
      image: "images/local.jpg",
    },
    {
      icon: ShieldCheck,
      titleKey: "servicesPage.completeManagement.tagline",
      descriptionKey: "servicesPage.completeManagement.description",
      includedKey: "servicesPage.completeManagement.included",
      image: "images/dash.jpg",
    },
  ];

  // Animation Variant for Header text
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
            {t('servicesPage.badge')}
          </motion.div>

          {/* 2. ANIMATED TITLE */}
          <motion.h1
            initial="hidden" animate="visible" variants={fadeInUp} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 text-white tracking-tight leading-[1.1]"
          >
            {t('servicesPage.title1')}
            <br />
            <span className="bg-gradient-to-r from-[#cbb7e8] via-[#a8bfe3] to-[#556a8a] bg-clip-text text-transparent">
              {t('servicesPage.title2')}
            </span>
          </motion.h1>

          {/* 3. ANIMATED SUBTITLE */}
          <motion.p
            initial="hidden" animate="visible" variants={fadeInUp} transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl md:text-2xl text-[#BAC8D6] max-w-3xl mx-auto leading-relaxed"
          >
            {t('servicesPage.subtitle')}
            <span className="text-white font-medium"> {t('servicesPage.standOut')}</span>,
            <span className="text-white font-medium"> {t('servicesPage.convertMore')}</span>, {t('servicesPage.scaleFaster')}.
          </motion.p>
        </div>
      </section>

      {/* SERVICES DEEP DIVE - ALTERNATING LAYOUT */}
      <section className="relative py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-32 md:space-y-40">
          {services.map((service, index) => {
            const isEven = index % 2 === 0;
            const serviceKey = service.titleKey.split('.')[1];
            const title = t(`services.${serviceKey}.title`);
            const tagline = t(service.titleKey);
            const description = t(service.descriptionKey);
            const included = t(service.includedKey);

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 md:gap-16 items-center`}
              >

                {/* VISUAL SIDE */}
                <div className="w-full md:w-1/2 group">
                  <div className="relative rounded-3xl overflow-hidden border-2 border-white/5 hover:border-[#cbb7e8]/30 transition-all duration-500">
                    <div className="aspect-[4/3] relative">
                      <img
                        src={service.image}
                        alt={title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-br from-[#cbb7e8]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>

                    {/* FLOATING ICON */}
                    <div className="absolute top-8 left-8 p-4 rounded-2xl bg-[#0F131A]/90 backdrop-blur-xl border border-white/10">
                      <service.icon className="w-10 h-10 text-[#cbb7e8]" strokeWidth={1.5} />
                    </div>
                  </div>
                </div>

                {/* CONTENT SIDE */}
                <div className="w-full md:w-1/2 space-y-6">

                  {/* TITLE & TAGLINE */}
                  <div>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-3 tracking-tight">
                      {title}
                    </h2>
                    <p className="text-xl text-[#cbb7e8] font-semibold">
                      {tagline}
                    </p>
                  </div>

                  {/* DESCRIPTION */}
                  <p className="text-lg text-[#BAC8D6] leading-relaxed">
                    {description}
                  </p>

                  {/* PRICING ANCHOR BOX */}
                  <div className="p-6 md:p-8 rounded-2xl bg-gradient-to-br from-[#12151A] to-[#0F131A] border border-white/10">
                    <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                      <span className="w-1 h-6 bg-gradient-to-b from-[#cbb7e8] to-[#556a8a] rounded-full"></span>
                      {t('servicesPage.typicallyIncluded')}
                    </h3>
                    <ul className="space-y-3">
                      {Array.isArray(included) && included.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-[#BAC8D6]">
                          <svg className="w-5 h-5 text-[#cbb7e8] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                          </svg>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA */}
                  <a
                    href="/contact?mode=project"
                    onClick={(e) => {
                      e.preventDefault();
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                      window.location.href = '/contact?mode=project';
                    }}
                    className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#cbb7e8] to-[#556a8a] text-[#0F131A] rounded-full text-lg font-bold transition-all duration-300 hover:shadow-[0_0_40px_rgba(203,183,232,0.4)] hover:-translate-y-1 cursor-pointer"
                  >
                    {t('servicesPage.getQuote')} {title}
                    <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* FINAL CTA SECTION (Zoom Effect) */}
      <section id="contact" className="relative py-16 md:py-32 px-4 md:px-8 overflow-hidden bg-[#0F131A] flex justify-center">

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-[#cbb7e8]/20 blur-[80px] md:blur-[120px] rounded-full pointer-events-none mix-blend-screen" />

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

export default ServicesPage;