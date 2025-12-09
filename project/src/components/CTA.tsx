import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

const CTA = () => {
  const { t } = useLanguage();

  return (
    <section id="contact" className="relative py-16 md:py-32 px-4 md:px-8 overflow-hidden bg-[#0F131A] flex justify-center">
      
      {/* 1. BACKGROUND GLOW - We leave this static so it anchors the scene */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-[#cbb7e8]/20 blur-[80px] md:blur-[120px] rounded-full pointer-events-none mix-blend-screen" />

      {/* 2. THE ANIMATED CARD WRAPPER */}
      <motion.div 
        className="relative w-full max-w-5xl z-10"
        
        // --- ANIMATION: Scale Up + Fade In ---
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        
        {/* THE GLASS CONTAINER */}
        <div className="group relative backdrop-blur-3xl bg-black/40 border border-white/10 border-t-white/20 rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl">
          
          {/* Internal Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-black/20 pointer-events-none" />
          
          {/* Hover highlight effect */}
          <div className="absolute -inset-[100%] bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 transition-transform duration-1000 ease-in-out group-hover:translate-x-full pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center text-center py-12 md:py-24 px-6 md:px-12 lg:px-20 space-y-6 md:space-y-10">
            
            {/* HEADLINE */}
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight text-white">
              {t('cta.title1')}
              <br className="hidden md:block" />
              <span className=" bg-gradient-to-r from-[#cbb7e8] via-[#a8bfe3] to-[#556a8a] bg-clip-text text-transparent pb-2">
                {" "}{t('cta.title2')}
              </span>
            </h2>

            {/* SUBLINE */}
            <p className="text-base sm:text-lg md:text-xl text-[#BAC8D6] max-w-2xl mx-auto leading-relaxed">
              {t('cta.subtitle')}
              <span className="text-white font-medium"> {t('cta.engage')}</span>.
            </p>

            {/* BUTTONS CONTAINER */}
            <div className="pt-4 md:pt-8 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full sm:w-auto">

              {/* PRIMARY BUTTON */}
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
              {/* SECONDARY LINK */}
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
  );
};

export default CTA;