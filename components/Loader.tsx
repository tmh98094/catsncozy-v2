import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { withBase } from '../utils/assetUrl';

interface LoaderProps {
  onComplete: () => void;
  imageUrl?: string;
  imageUrls?: string[];
  dataLoaded?: boolean;
}

const Loader: React.FC<LoaderProps> = ({
  onComplete,
  imageUrl,
  imageUrls = [],
  dataLoaded = true,
}) => {
  const [progress, setProgress] = useState(0);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const onCompleteRef = useRef(onComplete);
  const hasCompletedRef = useRef(false);

  onCompleteRef.current = onComplete;

  useEffect(() => {
    const rawImages = imageUrl ? [imageUrl, ...imageUrls] : imageUrls;
    const allImages = rawImages.map((url) => withBase(url)).filter(Boolean);

    if (allImages.length === 0) {
      setImagesLoaded(true);
      return;
    }

    let loadedCount = 0;
    const totalImages = allImages.length;

    const checkAllLoaded = () => {
      loadedCount++;
      if (loadedCount >= totalImages) {
        setImagesLoaded(true);
      }
    };

    allImages.forEach((url) => {
      const img = new Image();
      img.src = url;
      img.onload = checkAllLoaded;
      img.onerror = checkAllLoaded;
    });

    const timer = setTimeout(() => {
      setImagesLoaded(true);
    }, 4500);

    return () => clearTimeout(timer);
  }, [imageUrl, imageUrls]);

  const isReady = imagesLoaded && dataLoaded;

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (!isReady && prev >= 95) {
          return 95;
        }
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const increment = Math.floor(Math.random() * 5) + 3;
        const next = prev + increment;
        if (!isReady) {
          return Math.min(next, 95);
        }
        return Math.min(next, 100);
      });
    }, 40);

    return () => clearInterval(interval);
  }, [isReady]);

  // Safety guarantee so the loader can never stall even if animations are interrupted
  useEffect(() => {
    const safetyTimer = setTimeout(() => {
      setImagesLoaded(true);
    }, 4500);
    return () => clearTimeout(safetyTimer);
  }, []);

  useEffect(() => {
    if (progress < 100 || hasCompletedRef.current) return;
    hasCompletedRef.current = true;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onCompleteRef.current();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => onCompleteRef.current(),
    });

    tl.to(textRef.current, {
      scale: 1.5,
      opacity: 0,
      duration: 0.45,
      ease: 'back.in(1.7)',
    }).to(containerRef.current, {
      yPercent: -100,
      duration: 0.75,
      ease: 'power4.inOut',
    });
  }, [progress]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#c4e9f2] text-cat-black"
    >
      <div className="relative px-4 text-center">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-12 h-12 bg-cat-yellow rounded-full animate-bounce border-4 border-cat-black shadow-[4px_4px_0px_0px_#1a1a1a]" />
        <h1 ref={textRef} className="text-5xl sm:text-6xl md:text-9xl font-black tracking-tighter">
          LOADING {Math.min(progress, 100)}%
        </h1>
      </div>
    </div>
  );
};

export default Loader;
