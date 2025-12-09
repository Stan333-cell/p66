import { useEffect, useRef, useState } from 'react';

const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [cursorState, setCursorState] = useState<'default' | 'link' | 'image'>('default');
  const positionRef = useRef({ x: 0, y: 0 });
  const targetRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const handleMouseMove = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY };

      const target = e.target as HTMLElement;

      if (target.closest('a, button')) {
        setCursorState('link');
      } else if (target.closest('img, video, [data-cursor="image"]')) {
        setCursorState('image');
      } else {
        setCursorState('default');
      }
    };

    const animate = () => {
      positionRef.current.x += (targetRef.current.x - positionRef.current.x) * 0.15;
      positionRef.current.y += (targetRef.current.y - positionRef.current.y) * 0.15;

      cursor.style.transform = `translate(${positionRef.current.x}px, ${positionRef.current.y}px)`;

      requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove);
    animate();

    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <style>{`
        * {
          cursor: none !important;
        }

        @media (pointer: coarse) {
          * {
            cursor: auto !important;
          }
          .custom-cursor {
            display: none !important;
          }
        }
      `}</style>
      <div
        ref={cursorRef}
        className="custom-cursor fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference"
        style={{
          transform: 'translate(0, 0)',
        }}
      >
        <div
          className={`transition-all duration-300 ease-out ${
            cursorState === 'default'
              ? 'w-2 h-2 -translate-x-1 -translate-y-1 bg-white'
              : cursorState === 'link'
              ? 'w-14 h-14 -translate-x-7 -translate-y-7 border-2 border-white bg-transparent scale-110'
              : 'w-20 h-20 -translate-x-10 -translate-y-10 border-2 border-white bg-transparent'
          } rounded-full flex items-center justify-center`}
        >
          {cursorState === 'link' && (
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          )}
          {cursorState === 'image' && (
            <span className="text-xs font-bold text-black mix-blend-difference">VIEW</span>
          )}
        </div>
      </div>
    </>
  );
};

export default CustomCursor;
