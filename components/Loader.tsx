
import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface LoaderProps {
  onComplete: () => void;
  imageUrl?: string;
  imageUrls?: string[]; // Support multiple images
  dataLoaded?: boolean;
}

const Loader: React.FC<LoaderProps> = ({ onComplete, imageUrl, imageUrls = [], dataLoaded = true }) => {
  const [progress, setProgress] = useState(0);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    // Combine single imageUrl with imageUrls array
    const allImages = imageUrl ? [imageUrl, ...imageUrls] : imageUrls;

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

    // Preload all images
    allImages.forEach((url) => {
      const img = new Image();
      img.src = url;
      img.onload = checkAllLoaded;
      img.onerror = checkAllLoaded; // Still count failed images
    });

    // Fallback timeout - max 5 seconds for all images
    const timer = setTimeout(() => {
      setImagesLoaded(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, [imageUrl, imageUrls]);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        // If images not loaded yet, cap at 95% to avoid jumping
        if (!imagesLoaded && prev >= 95) {
          return 95;
        }

        // If images loaded, allow going to 100%
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }

        // Calculate next progress
        const increment = Math.floor(Math.random() * 5) + 2;
        const next = prev + increment;

        // If images not loaded, don't exceed 95%
        if (!imagesLoaded) {
          return Math.min(next, 95);
        }

        return Math.min(next, 100);
      });
    }, 50);

    return () => clearInterval(interval);
  }, [imagesLoaded]);

  useEffect(() => {
    if (progress >= 100) {
      const tl = gsap.timeline({
        onComplete: onComplete
      });

      tl.to(textRef.current, {
        scale: 1.5,
        opacity: 0,
        duration: 0.5,
        ease: "back.in(1.7)"
      })
        .to(containerRef.current, {
          yPercent: -100,
          duration: 0.8,
          ease: "power4.inOut"
        });
    }
  }, [progress, onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#c4e9f2] text-cat-black"
    >
      <div className="relative">
        <h1 ref={textRef} className="text-6xl md:text-9xl font-black tracking-tighter">
          LOADING {Math.min(progress, 100)}%
        </h1>
        {/* Bouncing ball decorative element */}
        <div className="absolute -top-20 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-cat-yellow rounded-full animate-bounce border-4 border-cat-black"></div>
      </div>
    </div>
  );
};

export default Loader;
