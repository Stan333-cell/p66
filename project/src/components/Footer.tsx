import { Github, Twitter, Linkedin, Instagram } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Instagram, href: 'https://www.instagram.com/jodimodesign/', label: 'Instagram' },
  ];

  return (
    <motion.footer 
      // --- ANIMATION CONFIG ---
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }} // Ensures it stays visible once loaded
      // ------------------------
      className="relative py-12 px-6 lg:px-12 bg-[#0F131A] overflow-hidden"
    >
      
      {/* THE "LINE" - Top Gradient Separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#cbb7e8]/20 to-transparent" />

      <div className="max-w-7xl mx-auto">
        
        {/* UPPER TIER: Identity & Socials */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
          
          {/* LEFT: Brand Identity */}
          <div>
            {/* THE WEBLYO LOGO */}
            <button
              className="group relative shrink-0 cursor-pointer"
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <span className="text-xl md:text-2xl font-extrabold tracking-tight bg-gradient-to-r from-white via-[#E6EEF6] to-[#BAC8D6] bg-clip-text text-transparent transition-all duration-300 group-hover:from-[#cbb7e8] group-hover:to-[#556a8a]">
                WEBLYO
              </span>
            </button>
            <p className="text-[#8892b0] text-sm max-w-xs leading-relaxed">
              {t('footer.tagline')}
            </p>
          </div>

          {/* RIGHT: Socials & Status */}
          <div className="flex flex-col items-start md:items-end gap-4">
            {/* Status Indicator */}
            <div className="flex items-center gap-2 text-xs font-medium text-[#cbb7e8] bg-[#cbb7e8]/5 px-3 py-1 rounded-full border border-[#cbb7e8]/10">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#cbb7e8] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#cbb7e8]"></span>
              </span>
              {t('footer.status')}
            </div>

            {/* Glass Social Icons */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="group flex items-center justify-center w-9 h-9 rounded-lg border border-white/5 bg-white/[0.02] hover:bg-white/[0.08] hover:border-white/20 transition-all duration-300"
                >
                  <social.icon className="w-4 h-4 text-[#8892b0] group-hover:text-[#cbb7e8] transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* SEPARATOR LINE */}
        <div className="w-full h-px bg-white/5 mb-8" />

        {/* LOWER TIER: Legal & Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-[#64748b]">

          {/* Copyright Update */}
          <p>© {currentYear} {t('footer.copyright')}</p>

          {/* Minimal Legal Links 
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#cbb7e8] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#cbb7e8] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[#cbb7e8] transition-colors">Sitemap</a>
          </div> */}

        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;