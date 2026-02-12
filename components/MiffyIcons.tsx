
import React, { useState, useEffect } from 'react';

/**
 * Global default image path from asset folder
 */
export const MIFFY_ART_URL = "../asset/miffy_intro.png"; 
const FALLBACK_MIFFY = "../asset/miffy_stand.png";

export const HeartIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
  </svg>
);

export const FlowerIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="#FFB7C5" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="3" fill="#FFF" />
    <circle cx="12" cy="6" r="4" fillOpacity="0.8" />
    <circle cx="12" cy="18" r="4" fillOpacity="0.8" />
    <circle cx="6" cy="12" r="4" fillOpacity="0.8" />
    <circle cx="18" cy="12" r="4" fillOpacity="0.8" />
  </svg>
);

/**
 * Component for Miffy images with error handling and dynamic source updates
 */
export const MiffyImage: React.FC<{ className?: string, alt?: string, src?: string }> = ({ className, alt = "Miffy Character", src }) => {
  const [currentSrc, setCurrentSrc] = useState(src || MIFFY_ART_URL);

  useEffect(() => {
    setCurrentSrc(src || MIFFY_ART_URL);
  }, [src]);

  return (
    <img 
      src={currentSrc} 
      className={className} 
      alt={alt} 
      onError={() => {
        if (currentSrc !== FALLBACK_MIFFY) {
            setCurrentSrc(FALLBACK_MIFFY);
        }
      }}
    />
  );
};
