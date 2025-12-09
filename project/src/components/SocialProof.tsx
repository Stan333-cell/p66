import { useEffect, useRef } from 'react';
import { ShootingStars } from './ui/shooting-stars';
import { StarsBackground } from './ui/stars-background';

const SocialProof = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const clients = [
    'TECHCORP',
    'INNOVATE',
    'DIGITAL',
    'QUANTUM',
    'NEXUS',
    'VERTEX',
    'FUSION',
    'CATALYST',
  ];

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let scrollAmount = 0;
    const speed = 0.5;

    const scroll = () => {
      scrollAmount += speed;
      if (scrollAmount >= scrollContainer.scrollWidth / 2) {
        scrollAmount = 0;
      }
      scrollContainer.scrollLeft = scrollAmount;
      requestAnimationFrame(scroll);
    };

    const animationId = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <section className="relative py-24 overflow-hidden bg-[#0F131A] border-y border-[#3a3a3a]">
      <div className="absolute inset-0">
        <ShootingStars starColor="#cbb7e8" trailColor="#556a8a" />
        <StarsBackground />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 mb-12 z-10">
        <p className="text-center text-sm text-[#BAC8D6] uppercase tracking-widest">
          Trusted by forward-thinking brands
        </p>
      </div>

      <div ref={scrollRef} className="relative flex gap-16 z-20" style={{ scrollBehavior: 'auto' }}>
        {[...clients, ...clients, ...clients].map((client, index) => (
          <div
            key={index}
            className="flex-shrink-0 text-3xl font-bold text-[#3a3a3a] hover:text-[#cbb7e8] transition-all duration-500 select-none"
            style={{
              filter: 'blur(0px)',
            }}
          >
            {client}
          </div>
        ))}
      </div>

      <div className="absolute inset-0 bg-gradient-to-r from-[#0F131A] via-transparent to-[#0F131A] pointer-events-none" />
    </section>
  );
};

export default SocialProof;
