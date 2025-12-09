import { useLanguage } from '../contexts/LanguageContext';

const LanguageSwitcher = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="fixed left-6 bottom-0 z-50 hidden md:flex flex-col items-center gap-6 pb-10">

      <div className="flex flex-col gap-6 text-xs font-bold tracking-widest font-mono">
        <button
          onClick={() => setLanguage('en')}
          className={`transition-all duration-300 -rotate-90 ${
            language === 'en'
              ? 'text-[#cbb7e8] scale-110'
              : 'text-[#556a8a] hover:text-white'
          }`}
        >
          EN
        </button>

        <button
          onClick={() => setLanguage('ro')}
          className={`transition-all duration-300 -rotate-90 ${
            language === 'ro'
              ? 'text-[#cbb7e8] scale-110'
              : 'text-[#556a8a] hover:text-white'
          }`}
        >
          RO
        </button>
      </div>

      <div className="w-px h-24 bg-gradient-to-b from-[#556a8a]/20 via-[#cbb7e8]/50 to-transparent" />

    </div>
  );
};

export default LanguageSwitcher;
