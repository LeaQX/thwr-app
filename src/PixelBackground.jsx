import { useEffect, useRef } from 'react';

export default function PixelBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    const pixelSize = 14; // chunky retro pixel size

    // Soft, earthy pixel palette (low contrast so white cards pop)
    const palette = [
      '#ece7d9', // warm cream
      '#e3ddcb', // soft sand
      '#d8dfd0', // pale sage
      '#cfd8c5', // light moss
      '#d6d0c0', // muted stone
      '#dfe5d6', // mist green
    ];

    function draw() {
      const w = Math.ceil(window.innerWidth / pixelSize);
      const h = Math.ceil(window.innerHeight / pixelSize);

      canvas.width = w;
      canvas.height = h;
      canvas.style.width = '100vw';
      canvas.style.height = '100vh';
      ctx.imageSmoothingEnabled = false;

      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          // Smooth noise pattern (sine/cosine mix)
          const v =
            Math.sin(x * 0.18) +
            Math.cos(y * 0.18) +
            Math.sin((x + y) * 0.09) +
            Math.cos((x - y) * 0.07);

          const t = (v + 4) / 8; // normalize roughly 0..1
          const idx = Math.floor(t * palette.length) % palette.length;

          ctx.fillStyle = palette[idx];
          ctx.fillRect(x, y, 1, 1);
        }
      }
    }

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none"
      style={{ imageRendering: 'pixelated' }}
    />
  );
}