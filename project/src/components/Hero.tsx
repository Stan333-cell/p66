import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ShootingStars } from './ui/shooting-stars';
import { StarsBackground } from './ui/stars-background';
import { useLanguage } from '../contexts/LanguageContext';

const Hero = () => {
  const { t } = useLanguage();

  // Animation variants to keep code clean
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const scrollToCaseStudies = () => {
    const caseStudiesSection = document.getElementById('work');
    if (caseStudiesSection) {
      caseStudiesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0F131A] px-4 pt-32 pb-16 md:pt-0 md:pb-0">
      
      {/* 1. BACKGROUND ENGINE */}
      <div className="absolute inset-0 z-0">
         <ShootingStars starColor="#cbb7e8" trailColor="#556a8a" />
         <StarsBackground />
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#cbb7e8]/10 blur-[120px] rounded-full pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
        
        {/* 2. THE BADGE */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-[#BAC8D6] mb-4"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#cbb7e8] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#cbb7e8]"></span>
          </span>
          {t('hero.badge')}
        </motion.div>

        {/* 3. THE HEADLINE */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.1] text-white">
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            {t('hero.title1')}
          </motion.span>
          <motion.span
            className="block bg-gradient-to-r from-[#cbb7e8] via-[#a8bfe3] to-[#556a8a] bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          >
            {t('hero.title2')}
          </motion.span>
        </h1>

        {/* 4. THE SUBLINE */}
        <motion.p
          className="text-lg md:text-xl text-[#BAC8D6] max-w-2xl mx-auto leading-relaxed px-4"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {t('hero.subtitle')}
        </motion.p>

        {/* 5. THE BUTTONS */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 w-full px-6 md:px-0"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <Link to="/contact">
            <button className="group relative w-full sm:w-auto px-8 py-4 bg-white text-[#0F131A] rounded-full text-sm font-bold tracking-wide transition-all duration-300 hover:bg-[#cbb7e8] hover:scale-105 hover:shadow-[0_0_30px_rgba(203,183,232,0.3)] min-w-[160px] overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
               <span className="flex items-center justify-center gap-2">
                 {t('hero.startProject')}
                 <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
               </span>
            </button>
          </Link>

          <button onClick={scrollToCaseStudies} className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white/10 text-white rounded-full text-sm font-bold tracking-wide transition-all duration-300 hover:bg-white/5 hover:border-white/20 min-w-[160px]">
             {t('hero.viewWork')}
          </button>
        </motion.div>

      </div>
      
      {/* Note: I added the shimmer animation back into Tailwind utility class above: group-hover:animate-[shimmer_1.5s_infinite] 
          Make sure 'shimmer' is defined in your tailwind.config.js or use global CSS. 
          If you don't have it in config, let me know! */}
      
    </section>
  );
};

export default Hero;