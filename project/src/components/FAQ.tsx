import { useState } from 'react';
import { Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

const FAQ = () => {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(null);

  const FAQS = [
    { questionKey: 'faq.questions.q1.question', answerKey: 'faq.questions.q1.answer' },
    { questionKey: 'faq.questions.q2.question', answerKey: 'faq.questions.q2.answer' },
    { questionKey: 'faq.questions.q3.question', answerKey: 'faq.questions.q3.answer' },
    { questionKey: 'faq.questions.q4.question', answerKey: 'faq.questions.q4.answer' },
    { questionKey: 'faq.questions.q5.question', answerKey: 'faq.questions.q5.answer' },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative py-16 md:py-32 px-4 md:px-8 overflow-hidden bg-[#0F131A]">

      <div className="relative max-w-3xl mx-auto z-10">
        
        {/* 2. HEADER ANIMATION: Fades in when you reach the section */}
        <motion.div 
          className="mb-12 md:mb-20 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 text-white tracking-tight">
            {t('faq.title')}
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-[#BAC8D6] max-w-2xl mx-auto leading-relaxed px-4">
            {t('faq.subtitle')}
            <span className="text-white font-medium"> {t('faq.confidence')}</span>.
          </p>
        </motion.div>

        {/* 3. STAGGERED LIST ANIMATION */}
        {/* We use 'variants' to orchestrate the children appearing one by one */}
        <div className="space-y-3 md:space-y-4">
          {FAQS.map((faq, index) => {
            const isActive = activeIndex === index;
            
            return (
              <motion.div
                key={index}
                // --- Animation Configuration ---
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }} // Stagger effect: Index 0 waits 0s, Index 1 waits 0.1s, etc.
                // -------------------------------
                
                className={`
                  group relative rounded-2xl md:rounded-3xl border transition-all duration-300 overflow-hidden
                  ${isActive 
                    ? 'bg-[#12151A] border-[#cbb7e8]/30 shadow-2xl shadow-[#cbb7e8]/5' 
                    : 'bg-[#12151A]/50 border-white/5 hover:border-white/10 hover:bg-[#12151A]'
                  }
                `}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isActive}
                  aria-controls={`faq-answer-${index}`}
                  className="w-full p-5 sm:p-6 md:p-8 flex items-start justify-between gap-4 md:gap-6 text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#cbb7e8]/50 rounded-2xl md:rounded-3xl"
                >
                  <span className={`text-base sm:text-lg md:text-xl font-semibold transition-colors duration-300 ${isActive ? 'text-white' : 'text-[#E6EEF6] group-hover:text-white'}`}>
                    {t(faq.questionKey)}
                  </span>

                  <span className={`
                    flex-shrink-0 flex items-center justify-center w-6 h-6 md:w-8 md:h-8 rounded-full border transition-all duration-300
                    ${isActive
                      ? 'bg-[#cbb7e8] border-[#cbb7e8] text-[#0F131A] rotate-45'
                      : 'border-white/20 text-[#cbb7e8] group-hover:border-[#cbb7e8] group-hover:bg-[#cbb7e8]/10'
                    }
                  `}>
                    <Plus className="w-4 h-4 md:w-5 md:h-5" />
                  </span>
                </button>

                {/* THE CSS GRID ANIMATION (Kept unchanged because it is efficient) */}
                <div
                  id={`faq-answer-${index}`}
                  className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                    isActive ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 sm:px-6 md:px-8 pb-6 md:pb-8 pt-0">
                      <div className="pt-4 md:pt-6 border-t border-white/5">
                        <p className="text-sm sm:text-base md:text-lg text-[#BAC8D6] leading-relaxed">
                          {t(faq.answerKey)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;