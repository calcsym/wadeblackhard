'use client';

import Image from 'next/image';
import { useState } from 'react';

const HeroVideo = ({ onEnded }: { onEnded?: () => void }) => {
  const [hasEnded, setHasEnded] = useState(false);

  const handleEnded = () => {
    setHasEnded(true);
    onEnded?.();
  };

  return (
    <>
      <Image
        src='/images/promo.jpg'
        alt='Wade BlackHard cinematic fashion identity'
        fill
        priority
        data-parallax='16'
        className={`object-cover transition-opacity duration-1000 ${
          hasEnded ? 'opacity-75' : 'opacity-0'
        }`}
        sizes='100vw'
      />
      <video
        aria-label='Wade BlackHard atmospheric fashion film'
        autoPlay
        muted
        playsInline
        preload='auto'
        data-parallax='20'
        onEnded={handleEnded}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
          hasEnded ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <source src='/videos/cool-water.m4v' type='video/mp4' />
      </video>
    </>
  );
};

export default HeroVideo;
