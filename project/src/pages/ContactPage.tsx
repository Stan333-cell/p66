import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Sparkles, MessageSquare, Send, CheckCircle2, Loader2 } from 'lucide-react';
import { StarsBackground } from '../components/ui/stars-background';
import { ShootingStars } from '../components/ui/shooting-stars';
import { useLanguage } from '../contexts/LanguageContext';
// 1. IMPORT reCAPTCHA HOOKS
import { GoogleReCaptchaProvider, useGoogleReCaptcha } from 'react-google-recaptcha-v3';

// --- CONFIGURATION ---
const RECAPTCHA_SITE_KEY = "6LfBcyYsAAAAAKF-GFLPGOo4gHmIneM-tFhg05Sa"; 

const ContactFormContent = () => {
  const { t } = useLanguage();
  const [searchParams] = useSearchParams();
  const { executeRecaptcha } = useGoogleReCaptcha();

  const initialMode = searchParams.get('mode') === 'general' ? 'general' : 'project';
  const [mode, setMode] = useState<'project' | 'general'>(initialMode);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [budget, setBudget] = useState<string>('');
  
  // Security State: Time Check
  const [startTime, setStartTime] = useState(0);

  // Form States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    // Start the timer when component mounts
    setStartTime(Date.now());

    const urlMode = searchParams.get('mode');
    if (urlMode === 'general' || urlMode === 'project') {
      setMode(urlMode);
    }
  }, [searchParams]);

  const services = [
    "Web Development", "Brand Identity", "Local SEO", 
    "UI/UX Design", "E-Commerce", "Maintenance", "Free Consultation"
  ];

  const toggleService = (service: string) => {
    setSelectedServices(prev => 
      prev.includes(service) ? prev.filter(s => s !== service) : [...prev, service]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus('idle');

    // reCAPTCHA Safety Check
    if (!executeRecaptcha) {
      console.error("ReCAPTCHA not ready");
      setStatus('error');
      setIsSubmitting(false);
      return;
    }

    try {
      // 1. Generate ReCAPTCHA Token
      const token = await executeRecaptcha('contact_submit');

      const form = e.target as HTMLFormElement;
      const formData = new FormData(form);

      // 2. Prepare Payload for Netlify Function
      const payload = {
        name: formData.get('name'),
        email: formData.get('email'),
        message: formData.get('message'),
        services: mode === 'project' ? selectedServices.join(', ') : 'N/A',
        budget: mode === 'project' ? budget : 'N/A',
        mode: mode,
        // --- SECURITY FIELDS ---
        recaptchaToken: token,
        hp_email: formData.get('hp_email'), // Honeypot
        ts_start: startTime // Time Check
      };

      // 3. Send to Netlify Function
      const response = await fetch('/.netlify/functions/submit-contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus('success');
        form.reset();
        setSelectedServices([]);
        setBudget('');
        setStartTime(Date.now()); // Reset timer
      } else {
        throw new Error(result.error || 'Submission failed');
      }

    } catch (error) {
      console.error("Error:", error);
      setStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
      <div className="w-full max-w-6xl relative z-10">
        
        <div className="grid lg:grid-cols-5 bg-[#12151A]/80 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl">
          
          {/* LEFT SIDE: INFO (Restored Original Design) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-2 bg-white/[0.02] p-8 md:p-12 flex flex-col justify-between relative border-b lg:border-b-0 lg:border-r border-white/10"
          >
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none" />
            
            <div className="relative z-10">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight leading-[1.1]">
                {t('contact.title1')} <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#cbb7e8] to-[#556a8a]">
                  {t('contact.title2')}
                </span>
              </h1>
              <p className="text-[#BAC8D6] text-lg leading-relaxed mb-12">
                {t('contact.subtitle')}
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#cbb7e8] group-hover:bg-[#cbb7e8] group-hover:text-[#0F131A] transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-widest text-[#556a8a] mb-1">{t('contact.email')}</div>
                    <div className="text-white font-medium text-sm md:text-base">jodimodesign@gmail.com</div>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#cbb7e8] group-hover:bg-[#cbb7e8] group-hover:text-[#0F131A] transition-colors">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-widest text-[#556a8a] mb-1">{t('contact.hq')}</div>
                    <div className="text-white font-medium text-sm md:text-base">{t('contact.location')}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-12 p-6 rounded-2xl bg-[#0F131A]/50 border border-white/10">
              <div className="flex items-center gap-2 text-[#cbb7e8] font-bold mb-2 text-sm">
                <CheckCircle2 className="w-4 h-4" />
                {t('contact.guarantee')}
              </div>
              <p className="text-xs text-[#BAC8D6] leading-relaxed">
                {t('contact.guaranteeText')} <span className="text-white">{t('contact.hours')}</span>.
              </p>
            </div>
          </motion.div>

          {/* RIGHT SIDE: THE FORM (With New Security Logic) */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-3 p-8 md:p-12 bg-[#0F131A]/40"
          >
            
            {/* Mode Toggle */}
            <div className="flex p-1 bg-white/5 rounded-full border border-white/10 mb-8 w-full sm:w-fit mx-auto sm:mx-0">
              <button
                onClick={() => setMode('project')}
                className={`flex-1 sm:flex-none px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 flex justify-center items-center gap-2 ${
                  mode === 'project'
                    ? 'bg-[#cbb7e8] text-[#0F131A] shadow-lg'
                    : 'text-[#BAC8D6] hover:text-white'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                {t('contact.mode.project')}
              </button>
              <button
                onClick={() => setMode('general')}
                className={`flex-1 sm:flex-none px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 flex justify-center items-center gap-2 ${
                  mode === 'general'
                    ? 'bg-[#cbb7e8] text-[#0F131A] shadow-lg'
                    : 'text-[#BAC8D6] hover:text-white'
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                {t('contact.mode.general')}
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              
               {/* --- SECURITY FIELDS (HIDDEN) --- */}
               <div className="hidden">
                 <label>Do not fill this out</label>
                 <input type="text" name="hp_email" tabIndex={-1} autoComplete="off" />
              </div>
              {/* --- END SECURITY FIELDS --- */}

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-[#556a8a] uppercase tracking-widest ml-1">{t('contact.form.name')}</label>
                  <input required name="name" type="text" placeholder={t('contact.form.namePlaceholder')} className="w-full bg-[#0F131A] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#cbb7e8]/50 focus:ring-1 focus:ring-[#cbb7e8]/50 transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-[#556a8a] uppercase tracking-widest ml-1">{t('contact.form.email')}</label>
                  <input required name="email" type="email" placeholder={t('contact.form.emailPlaceholder')} className="w-full bg-[#0F131A] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#cbb7e8]/50 focus:ring-1 focus:ring-[#cbb7e8]/50 transition-all" />
                </div>
              </div>

              {/* DYNAMIC SECTION (Services + Smart Budget) */}
              <AnimatePresence mode='wait'>
                {mode === 'project' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6 overflow-hidden"
                  >
                    {/* SERVICES */}
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold text-[#556a8a] uppercase tracking-widest ml-1">{t('contact.form.services')}</label>
                      <div className="flex flex-wrap gap-2">
                        {services.map(service => (
                          <button
                            key={service}
                            type="button"
                            onClick={() => toggleService(service)}
                            className={`px-3 py-2 rounded-lg text-xs font-medium border transition-all duration-200 ${
                              selectedServices.includes(service)
                                ? 'bg-[#cbb7e8] border-[#cbb7e8] text-[#0F131A]'
                                : 'bg-[#0F131A] border-white/10 text-[#BAC8D6] hover:border-white/30'
                            }`}
                          >
                            {service}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* SMART BUDGET */}
                    {selectedServices.length > 0 && !selectedServices.every(s => ['Maintenance', 'Free Consultation'].includes(s)) && (
                        <div className="space-y-3">
                          <label className="text-[10px] font-bold text-[#556a8a] uppercase tracking-widest ml-1">
                            {t('contact.form.budget')}
                          </label>
                          <div className="relative">
                            <input
                              type="text"
                              value={budget}
                              onChange={(e) => setBudget(e.target.value)}
                              placeholder={t('contact.form.budgetPlaceholder')}
                              className="w-full bg-[#0F131A] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#cbb7e8]/50 focus:ring-1 focus:ring-[#cbb7e8]/50 transition-all"
                            />
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-white/20 pointer-events-none font-mono text-xs">
                              USD
                            </div>
                          </div>
                        </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-[#556a8a] uppercase tracking-widest ml-1">{t('contact.form.message')}</label>
                <textarea
                  required
                  name="message"
                  rows={4}
                  placeholder={mode === 'project' ? t('contact.form.messagePlaceholderProject') : t('contact.form.messagePlaceholderGeneral')}
                  className="w-full bg-[#0F131A] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#cbb7e8]/50 focus:ring-1 focus:ring-[#cbb7e8]/50 transition-all resize-none"
                />
              </div>

              <button
                disabled={isSubmitting}
                className="w-full py-4 bg-gradient-to-r from-[#cbb7e8] to-[#556a8a] text-[#0F131A] rounded-xl font-bold text-base hover:shadow-[0_0_30px_rgba(203,183,232,0.4)] transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> {t('contact.form.sending')}
                  </>
                ) : (
                  <>
                    {mode === 'project' ? t('contact.form.submitProject') : t('contact.form.submitGeneral')}
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>

              {/* Status Feedback */}
              {status === 'success' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-3 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-sm text-center font-medium">
                  {t('contact.form.success')}
                </motion.div>
              )}
              {status === 'error' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center font-medium">
                  {t('contact.form.error')}
                </motion.div>
              )}

            </form>
          </motion.div>

        </div>
      </div>
  );
};

// COMPONENT WRAPPER (This handles the background + reCAPTCHA provider)
const ContactPage = () => {
  return (
    <div className="min-h-screen bg-[#0F131A] text-[#E6EEF6] pt-32 pb-12 px-4 md:px-8 relative overflow-hidden flex items-center justify-center">
      
      {/* BACKGROUND ELEMENTS (Restored) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <StarsBackground />
        <ShootingStars />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#cbb7e8]/5 blur-[120px] rounded-full" />
      </div>

      <GoogleReCaptchaProvider reCaptchaKey={RECAPTCHA_SITE_KEY}>
        <ContactFormContent />
      </GoogleReCaptchaProvider>
    </div>
  );
};

export default ContactPage;