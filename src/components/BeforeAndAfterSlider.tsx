"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

interface PhotoData {
  src: string;
  label: string;
}

interface Props {
  photos: PhotoData[];
}

export function BeforeAndAfterSlider({ photos }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % photos.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  useEffect(() => {
    if (isPaused || photos.length <= 1) return;
    
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % photos.length);
    }, 2500);
    
    return () => clearInterval(timer);
  }, [photos.length, isPaused]);

  if (!photos || photos.length === 0) return null;

  return (
    <div 
      className="w-full max-w-5xl mx-auto flex flex-col gap-6"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative aspect-[4/3] md:aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[var(--color-line)] shadow-md bg-[#fcfcfc] group">
        <Image
          src={`/photos/before-and-after/${photos[activeIndex].src}`}
          alt={`Mocasa patient before and after treatment - ${photos[activeIndex].label}`}
          fill
          className="object-contain"
          sizes="(max-width: 1024px) 100vw, 1024px"
          priority
        />
        
        {/* Procedure Label Overlay */}
        <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-5 py-2.5 rounded-full shadow-lg z-10 border border-white/20">
          <span className="text-sm font-bold tracking-widest text-[var(--color-brand-dark)] uppercase">
            {photos[activeIndex].label}
          </span>
        </div>

        {/* Navigation Arrows */}
        {photos.length > 1 && (
          <>
            <button 
              onClick={handlePrev} 
              className="absolute left-4 top-1/2 -translate-y-1/2 h-10 w-10 flex items-center justify-center rounded-full bg-white/90 text-gray-800 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-30 hover:bg-white"
              aria-label="Previous image"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button 
              onClick={handleNext} 
              className="absolute right-4 top-1/2 -translate-y-1/2 h-10 w-10 flex items-center justify-center rounded-full bg-white/90 text-gray-800 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-30 hover:bg-white"
              aria-label="Next image"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {photos.length > 1 && (
         /* Custom scrollbar hiding and smooth scrolling */
        <div className="flex gap-3 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          {photos.map((photo, index) => (
            <button
              key={photo.src}
              onClick={() => setActiveIndex(index)}
              className={`relative flex-shrink-0 h-20 w-20 md:h-24 md:w-24 rounded-xl border-2 overflow-hidden snap-center transition-all duration-200 ${
                index === activeIndex 
                  ? "border-[var(--color-brand)] scale-[1.05] shadow-md z-10" 
                  : "border-transparent opacity-60 hover:opacity-100"
              }`}
            >
              <Image
                src={`/photos/before-and-after/${photo.src}`}
                alt={`Thumbnail for ${photo.label}`}
                fill
                className="object-cover"
                sizes="96px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
