import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code, Palette, MapPin, ShieldCheck } from 'lucide-react';
import { ShootingStars } from './ui/shooting-stars';
import { StarsBackground } from './ui/stars-background';
import { CardContainer, CardBody, CardItem } from './ui/3d-card';
import { useLanguage } from '../contexts/LanguageContext';

const Services = () => {
  const { t } = useLanguage();
  const headerRef = useRef(null);
  const gridRef = useRef(null);

  const isHeaderInView = useInView(headerRef, { once: true, margin: "-100px" });
  const isGridInView = useInView(gridRef, { once: true, margin: "-100px" });

  const services = [
    {
      icon: Palette,
      titleKey: "services.brandIdentity.title",
      descriptionKey: "services.brandIdentity.description",
    },
    {
      icon: Code,
      titleKey: "services.customDevelopment.title",
      descriptionKey: "services.customDevelopment.description",
    },
    {
      icon: MapPin,
      titleKey: "services.localDominance.title",
      descriptionKey: "services.localDominance.description",
    },
    {
      icon: ShieldCheck,
      titleKey: "services.completeManagement.title",
      descriptionKey: "services.completeManagement.description",
    },
  ];

  return (
    <section id="services" className="relative py-24 md:py-32 px-4 md:px-8 overflow-hidden bg-[#0F131A]">
      
      <div className="absolute inset-0">
        <ShootingStars starColor="#cbb7e8" trailColor="#556a8a" />
        <StarsBackground />
      </div>

      <div className="relative max-w-7xl mx-auto z-10">
        {/* HEADER */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-16 md:mb-20 px-4 md:px-0 text-center"
        >
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white tracking-tight">
              {t('services.title')}
            </h2>

            <p className="text-lg md:text-xl text-[#BAC8D6] leading-relaxed">
              {t('services.subtitle')}
              <span className="text-white font-medium"> {t('services.standOut')}</span>,
              <span className="text-white font-medium"> {t('services.communicate')}</span>, and
              <span className="text-white font-medium"> {t('services.convert')}</span>.
            </p>
          </div>
        </motion.div>

        {/* GRID: 1 Column on Mobile, 2 on Desktop */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-8 place-items-center">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isGridInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.15 }}
              className="w-full"
            >
              <CardContainer className="w-full" containerClassName="w-full py-2">
              <CardBody className="bg-gradient-to-br from-[#12151A] to-[#0F131A] relative group/card dark:hover:shadow-2xl dark:hover:shadow-purple-500/[0.1] border border-white/[0.08] w-full h-auto rounded-3xl p-8 hover:border-white/[0.15] transition-all duration-300">
                
                {/* ICON & NUMBER ROW */}
                <div className="flex justify-between items-start mb-8">
                  <CardItem translateZ="40">
                    <service.icon className="w-12 h-12 md:w-14 md:h-14 text-[#cbb7e8]" strokeWidth={1} />
                  </CardItem>
                  <CardItem translateZ="30" className="text-5xl md:text-6xl font-bold text-white/[0.08]">
                    0{index + 1}
                  </CardItem>
                </div>

                <div className="space-y-4">
                  {/* TITLE */}
                  <CardItem translateZ="50" className="text-2xl font-bold text-[#E6EEF6]">
                    {t(service.titleKey)}
                  </CardItem>

                  {/* DESCRIPTION */}
                  <CardItem
                    as="p"
                    translateZ="60"
                    className="text-sm text-[#BAC8D6] leading-relaxed max-w-sm"
                  >
                    {t(service.descriptionKey)}
                  </CardItem>
                </div>

                {/* LEARN MORE LINK */}
                <CardItem
                  translateZ="80"
                  as="a"
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    window.location.href = '/services';
                  }}
                  className="mt-8 inline-flex items-center gap-2 text-[#cbb7e8] text-sm font-semibold hover:gap-3 transition-all cursor-pointer group/link"
                >
                  {t('services.learnMore')}
                  <span className="text-lg transition-transform group-hover/link:translate-x-1">→</span>
                </CardItem>

              </CardBody>
            </CardContainer>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;