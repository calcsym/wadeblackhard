'use client';

import { useState } from 'react';
import HeroVideo from '@/components/hero-video';

const PlotHero = () => {
  const [showCopy, setShowCopy] = useState(false);

  return (
    <>
      <HeroVideo onEnded={() => setShowCopy(true)} />
      <div
        className={`absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.88),rgba(0,0,0,0.32),rgba(0,0,0,0.8))] transition-opacity duration-1000 ${
          showCopy ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <div className='relative z-10 flex min-h-[calc(100vh-8rem)] flex-col justify-between px-6 py-8 md:px-12 lg:px-20'>
        <div className='flex items-center justify-between text-[0.68rem] font-semibold uppercase tracking-[0.42em] text-white/70'>
          <span>Narrative Fashion</span>
          <span>Wade BlackHard</span>
        </div>

        <div
          className={`max-w-6xl pb-8 transition-all duration-1000 ${
            showCopy ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          <p className='mb-3 max-w-xl text-sm uppercase tracking-[0.38em] text-white/70 md:text-base'>
            From Combat to Calling
          </p>
          <p className='mb-5 max-w-xl text-sm uppercase tracking-[0.38em] text-white/70 md:text-base'>
            From Broken to Bold
          </p>
          <h1 className='max-w-6xl text-5xl font-black uppercase leading-[0.88] text-white md:text-7xl lg:text-8xl'>
            Walk boldly
            <br />
            in colors
            <br />
            God give you
          </h1>
          <p className='mt-8 max-w-3xl text-xl font-medium leading-tight text-white/82 md:text-3xl'>
            Righteous War Ready Elegant Rugged Wear
          </p>
        </div>

        <div
          className={`grid gap-5 border-t border-white/20 pt-5 text-xs uppercase tracking-[0.32em] text-white/58 transition-opacity duration-1000 md:grid-cols-3 ${
            showCopy ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <span>FAITH</span>
          <span>SURVIVAL</span>
          <span>PURPOSE</span>
        </div>
      </div>
    </>
  );
};

export default PlotHero;
