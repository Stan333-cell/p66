import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionTemplate, useInView } from "framer-motion";
import { Search, Code2, Rocket } from "lucide-react";
import { useLanguage } from '../contexts/LanguageContext';

// --- Card Component ---
// --- Card Component ---
const Card = ({ i, titleKey, descriptionKey, highlightKey, extraKey, icon: Icon, totalSteps }) => {
  const { t } = useLanguage();
  const container = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end']
  });

  const targetScale = 1 - ((totalSteps - 1 - i) * 0.05);
  const rawScale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);
  const scale = useSpring(rawScale, { stiffness: 100, damping: 30, restDelta: 0.001 });
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div 
      ref={container} 
      className="h-screen flex justify-center sticky top-0"
      style={{ 
        top: `calc(10vh + ${i * 30}px)`,
        alignItems: "flex-start", 
        paddingTop: "20px" 
      }} 
    >
      <motion.div
        style={{ 
          scale,
          marginTop: 0
        }}
        // --- ADD THESE LINES FOR FADE IN ---
        initial={{ opacity: 0, y: 50 }}        // Start transparent and slightly lower
        whileInView={{ opacity: 1, y: 0 }}     // Animate to visible and correct spot
        viewport={{ once: true, margin: "-10%" }} // Trigger when 10% of card is visible
        transition={{ duration: 0.5, ease: "easeOut" }} // Smooth easing
        // -----------------------------------
        
        className="
          flex flex-col relative 
          w-full max-w-5xl 
          h-auto min-h-[450px] md:h-[500px]
          rounded-3xl p-6 md:p-12 
          border border-[#3a3a3a] bg-[#12151A] 
          shadow-2xl overflow-hidden group origin-top
        "
        onMouseMove={handleMouseMove}
      >
        {/* ... Rest of your content remains exactly the same ... */}
        <motion.div
          className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: useMotionTemplate`
              radial-gradient(
                650px circle at ${mouseX}px ${mouseY}px,
                rgba(203, 183, 232, 0.10),
                transparent 80%
              )
            `,
          }}
        />

        <div className="relative z-10 flex flex-col md:flex-row h-full gap-8 md:gap-10">
          
          {/* LEFT COLUMN */}
          <div className="w-full md:w-[30%] flex flex-row md:flex-col justify-between items-center md:items-start border-b md:border-b-0 md:border-r border-[#3a3a3a] pb-6 md:pb-0 md:pr-8">
             <span className="text-6xl md:text-8xl font-bold text-[#1c212b] leading-[0.8] tracking-tighter">
                0{i + 1}
             </span>
             <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br from-[#cbb7e8] to-[#556a8a] flex items-center justify-center p-[1px]">
               <div className="w-full h-full bg-[#12151A] rounded-2xl flex items-center justify-center">
                  <Icon size={32} className="text-[#E6EEF6] md:w-10 md:h-10" />
               </div>
             </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="w-full md:w-[70%] flex flex-col justify-center md:pl-4">
             <h2 className="text-3xl md:text-5xl font-bold text-[#E6EEF6] mb-4 md:mb-6 tracking-tight">
                {t(titleKey)}
             </h2>
             <p className="text-base md:text-xl text-[#BAC8D6] leading-relaxed">
                {t(descriptionKey)}
                <strong className="text-white font-medium"> {t(highlightKey)}</strong>
                {extraKey && ` ${t(extraKey)}`}
             </p>
             <div className="mt-8 md:mt-10 flex items-center gap-4">
               <div className="px-3 py-1 rounded-full border border-[#3a3a3a] text-xs text-[#556a8a] font-mono">
                 PHASE_0{i + 1}
               </div>
               <div className="h-[1px] flex-grow bg-[#3a3a3a]" />
             </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

// --- Main Component ---
export default function Process() {
  const { t } = useLanguage();
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-100px" });

  const steps = [
    {
      titleKey: "process.discover.title",
      descriptionKey: "process.discover.description",
      highlightKey: "process.discover.highlight",
      icon: Search,
    },
    {
      titleKey: "process.build.title",
      descriptionKey: "process.build.description",
      highlightKey: "process.build.highlight",
      extraKey: "process.build.extra",
      icon: Code2,
    },
    {
      titleKey: "process.grow.title",
      descriptionKey: "process.grow.description",
      highlightKey: "process.grow.highlight",
      extraKey: "process.grow.extra",
      icon: Rocket,
    },
  ];

  return (
    <section id="process" className="relative bg-[#0F131A] pt-24 pb-10 overflow-visible">

      {/* Title Section */}
      <motion.div
        ref={headerRef}
        initial={{ opacity: 0, y: 20 }}
        animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex flex-col items-center justify-center text-center mb-10 md:mb-20 relative z-10 px-4"
      >
        <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold text-[#E6EEF6] mb-6">
            {t('process.title')}
        </h2>
        <p className="text-lg md:text-xl text-[#BAC8D6] max-w-3xl mx-auto leading-relaxed">
            {t('process.subtitle')}
            <span className="text-white font-medium"> {t('process.results')}</span>.
        </p>
      </motion.div>

      {/* Cards Wrapper */}
      <div className="w-full relative px-4 md:px-8 z-20 pb-[20vh]">
        {steps.map((step, i) => (
           <Card 
             key={i} 
             i={i} 
             {...step} 
             totalSteps={steps.length} 
           />
        ))}
      </div>
      
    </section>
  );
}