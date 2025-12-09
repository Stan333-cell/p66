import { useEffect, useState } from 'react';

const Preloader = ({ onComplete }: { onComplete: () => void }) => {
  const [count, setCount] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const duration = 800;
    const steps = 100;
    const stepDuration = duration / steps;

    let currentCount = 0;
    const interval = setInterval(() => {
      currentCount += 1;
      setCount(currentCount);

      if (currentCount >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsExiting(true);
          setTimeout(onComplete, 800);
        }, 300);
      }
    }, stepDuration);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#0F131A] flex items-center justify-center transition-all duration-700 ${
        isExiting ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
      }`}
    >
      <div className="text-center space-y-6">
        <div className="font-mono text-7xl md:text-9xl font-bold tracking-tighter">
          <span className="bg-gradient-to-r from-[#cbb7e8] to-[#556a8a] bg-clip-text text-transparent">
            {count.toString().padStart(3, '0')}
          </span>
          <span className="text-[#3a3a3a] ml-2">%</span>
        </div>

        <div className="space-y-2">
          <div className="h-px w-64 mx-auto bg-[#3a3a3a] overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#cbb7e8] to-[#556a8a] transition-all duration-75"
              style={{ width: `${count}%` }}
            />
          </div>
          <div className="text-[#BAC8D6] text-xs font-mono tracking-widest uppercase">
            Initializing Experience
          </div>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-[#cbb7e8]"
              style={{
                animation: `pulse 1.4s cubic-bezier(0.4, 0, 0.6, 1) infinite`,
                animationDelay: `${i * 0.2}s`,
              }}
            />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 0.2;
            transform: scale(0.8);
          }
          50% {
            opacity: 1;
            transform: scale(1.2);
          }
        }
      `}</style>
    </div>
  );
};

export default Preloader;
