import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

// --- Internal Spotlight Component ---
const SpotlightWrapper = ({ children, className = "" }) => {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const div = divRef.current;
    const rect = div.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleFocus = () => { setOpacity(1); };
  const handleBlur = () => { setOpacity(0); };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleFocus}
      onMouseLeave={handleBlur}
      className={`relative overflow-hidden rounded-3xl border border-white/10 bg-[#12151A] transition-all duration-300 ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px transition opacity-0 duration-300 z-0"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(203, 183, 232, 0.15), transparent 40%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
};

const Testimonials = () => {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);

  // --- 1. SAFE DATA LOADING ---
  const rawData = t('testimonials.testimonial1'); 
  const testimonial1 = (rawData && typeof rawData === 'object') ? rawData : {};

  const testimonials = [
    {
      // --- 2. DEFENSIVE PROPERTIES ---
      quote: typeof testimonial1.quote === 'string' ? testimonial1.quote : "",
      author: testimonial1.author || "Unknown",
      role: testimonial1.role || "",
      company: testimonial1.company || "",
      image: "/images/500x500.jpg",
    },
  ];

  // Auto-rotate logic
  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 10000); 
    return () => clearInterval(interval);
  }, [activeIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const current = testimonials[activeIndex];

  // --- 3. TEXT PARSER HELPER ---
  // This handles [[bold:text]] AND [[color:text]]
  const renderFormattedText = (text: string) => {
    if (!text) return null;

    return text.split('\n\n').map((paragraph, pIdx, arr) => (
      <React.Fragment key={pIdx}>
        {/* Split by regex catching both bold and color tags */}
        {paragraph.split(/(\[\[(?:bold|color):.*?\]\])/).map((part, partIdx) => {
          
          // Case 1: Bold White Text -> [[bold:text]]
          if (part.startsWith('[[bold:')) {
            const content = part.replace('[[bold:', '').replace(']]', '');
            return <strong key={partIdx} className="text-white font-bold">{content}</strong>;
          }
          
          // Case 2: Custom Color Text -> [[color:text]]
          if (part.startsWith('[[color:')) {
            const content = part.replace('[[color:', '').replace(']]', '');
            return (
              <strong 
                key={partIdx} 
                style={{ color: '#c3b0df' }} // <-- The requested color
                className="font-bold"
              >
                {content}
              </strong>
            );
          }

          // Case 3: Regular Text
          return <span key={partIdx}>{part}</span>;
        })}
        {/* Add spacing between paragraphs */}
        {pIdx < arr.length - 1 && <><br /><br /></>}
      </React.Fragment>
    ));
  };

  // --- 4. FAILSAFE RENDER CHECK ---
  if (!current) return null;

  return (
    <section className="relative pt-20 pb-32 px-4 md:px-8 overflow-hidden bg-[#0F131A]">
      
      <div className="relative max-w-6xl mx-auto">
        
        {/* SECTION HEADER */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-24 text-center"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white tracking-tight">
            {t('testimonials.title')}
          </h2>
          <p className="text-lg md:text-xl text-[#BAC8D6] max-w-3xl mx-auto leading-relaxed px-4">
            {t('testimonials.subtitle')}
          </p>
        </motion.div>

        {/* CAROUSEL AREA */}
        <div className="relative">
          
          {/* DESKTOP LEFT BUTTON */}
          <button
            onClick={handlePrev}
            className="hidden md:flex absolute left-0 lg:-left-12 top-1/2 -translate-y-1/2 z-20 p-4 rounded-full bg-[#12151A] border border-white/10 hover:border-[#cbb7e8]/50 hover:bg-[#1a1f29] text-[#BAC8D6] hover:text-[#cbb7e8] transition-all duration-300 group shadow-2xl"
          >
            <ChevronLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
          </button>

          {/* MAIN CARD CONTAINER */}
          <div className="flex justify-center md:px-12">
            
            <AnimatePresence mode='wait'>
                <motion.div 
                  key={activeIndex} 
                  initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="w-full max-w-5xl"
                >
                  <SpotlightWrapper className="shadow-2xl h-full">
                    <div className="grid md:grid-cols-3 min-h-[400px]">
                      
                      {/* QUOTE SECTION */}
                      <div className="md:col-span-2 p-8 md:p-12 lg:p-16 relative flex flex-col justify-center overflow-hidden">
                        <div className="absolute top-0 left-4 text-[12rem] text-[#cbb7e8] opacity-[0.03] font-serif leading-none pointer-events-none select-none -translate-y-8">
                          &ldquo;
                        </div>
                        <div className="relative z-10">
                          <div className="text-lg md:text-xl leading-loose text-[#BAC8D6] font-light">
                            "{renderFormattedText(current.quote)}"
                          </div>
                        </div>
                      </div>

                      {/* AUTHOR SECTION */}
                      <div className="md:col-span-1 bg-white/[0.02] border-t md:border-t-0 md:border-l border-white/10 p-8 md:p-12 flex flex-col justify-center items-center md:items-start relative">
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none" />

                        <div className="relative z-10 flex flex-col items-center md:items-start text-center md:text-left">
                          <div className="relative mb-6 group">
                            <div className="absolute inset-0 bg-[#cbb7e8] blur-xl opacity-20 group-hover:opacity-40 transition-opacity" />
                            <img
                              src={current.image}
                              alt={current.author}
                              className="relative w-20 h-20 rounded-full object-cover border-2 border-white/10 group-hover:border-[#cbb7e8]/50 transition-colors"
                            />
                            <div className="absolute -bottom-2 -right-2 bg-[#12151A] p-1.5 rounded-full border border-white/10">
                               <div className="text-[10px] leading-none">⭐⭐⭐⭐⭐</div>
                            </div>
                          </div>
                          
                          <div>
                            <div className="font-bold text-white text-2xl mb-1">{current.author}</div>
                            <div className="text-sm text-[#cbb7e8] font-medium tracking-wide mb-2">{current.role}</div>
                            <div className="text-xs text-[#556a8a] font-bold uppercase tracking-widest">{current.company}</div>
                          </div>
                        </div>
                      </div>

                    </div>
                  </SpotlightWrapper>
                </motion.div>
            </AnimatePresence>
          </div>

          {/* DESKTOP RIGHT BUTTON */}
          <button
            onClick={handleNext}
            className="hidden md:flex absolute right-0 lg:-right-12 top-1/2 -translate-y-1/2 z-20 p-4 rounded-full bg-[#12151A] border border-white/10 hover:border-[#cbb7e8]/50 hover:bg-[#1a1f29] text-[#BAC8D6] hover:text-[#cbb7e8] transition-all duration-300 group shadow-2xl"
          >
            <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* MOBILE CONTROLS */}
          <div className="flex md:hidden items-center justify-center gap-8 mt-10">
            <button
              onClick={handlePrev}
              className="p-4 rounded-full bg-[#12151A] border border-white/10 text-[#BAC8D6] active:scale-95 transition-transform"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            <div className="flex gap-3">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-500 ${idx === activeIndex ? 'bg-[#cbb7e8] w-8' : 'bg-white/10 w-2 hover:bg-white/30'}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-4 rounded-full bg-[#12151A] border border-white/10 text-[#BAC8D6] active:scale-95 transition-transform"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Testimonials;