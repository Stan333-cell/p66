import { useEffect, useRef } from 'react';

const FilmGrain = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const patternSize = 128;
    const patternCanvas = document.createElement('canvas');
    const patternCtx = patternCanvas.getContext('2d');

    if (!patternCtx) return;

    patternCanvas.width = patternSize;
    patternCanvas.height = patternSize;

    const createNoise = () => {
      const imageData = patternCtx.createImageData(patternSize, patternSize);
      const buffer = new Uint32Array(imageData.data.buffer);

      for (let i = 0; i < buffer.length; i++) {
        if (Math.random() > 0.5) {
          const gray = Math.random() * 255;
          buffer[i] = (Math.random() * 25 << 24) | (gray << 16) | (gray << 8) | gray;
        }
      }

      patternCtx.putImageData(imageData, 0, 0);
    };

    let frame = 0;
    const animate = () => {
      if (frame % 3 === 0) {
        createNoise();
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.globalAlpha = 0.03;

        const pattern = ctx.createPattern(patternCanvas, 'repeat');
        if (pattern) {
          ctx.fillStyle = pattern;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
      }
      frame++;
      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50 mix-blend-overlay"
      style={{ opacity: 1 }}
    />
  );
};

export default FilmGrain;
