import { useEffect, useRef, useState } from 'react';

interface PixelCanvasImageProps {
  src: string;
  alt: string;
  pixelWidth?: number;
  className?: string;
  onError?: () => void;
}

/**
 * Downsamples an image onto a true low-resolution pixel grid and scales it up
 * with nearest-neighbor crisp pixels so game backdrops & hero art look unmistakably pixelated.
 */
export function PixelCanvasImage({
  src,
  alt,
  pixelWidth = 180,
  className = '',
  onError,
}: PixelCanvasImageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setFailed(false);
    setLoaded(false);

    const img = new Image();
    img.referrerPolicy = 'no-referrer';

    img.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ratio = img.naturalHeight / (img.naturalWidth || 1);
      const targetW = Math.max(64, Math.round(pixelWidth));
      const targetH = Math.max(36, Math.round(targetW * ratio));

      canvas.width = targetW;
      canvas.height = targetH;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, targetW, targetH);
      ctx.drawImage(img, 0, 0, targetW, targetH);
      setLoaded(true);
    };

    img.onerror = () => {
      setFailed(true);
      onError?.();
    };

    img.src = src;
  }, [src, pixelWidth, onError]);

  if (failed) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={alt}
      className={`pixelated transition-opacity duration-200 ${loaded ? 'opacity-100' : 'opacity-0'} ${className}`}
    />
  );
}
