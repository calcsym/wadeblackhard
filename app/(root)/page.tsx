import Image from 'next/image';
import NarrativeMotion from '@/components/narrative-motion';
import { LocateFixed, Search } from 'lucide-react';
import HeroVideo from '@/components/hero-video';

const Homepage = () => {
  return (
    <div className='relative left-1/2 w-screen -translate-x-1/2'>
      <NarrativeMotion className='h-[calc(100vh-8rem)] min-h-[640px] snap-y snap-mandatory overflow-y-auto scroll-smooth bg-stone-950 text-white'>
        <section
          id='plot'
          className='narrative-section relative min-h-[calc(100vh-8rem)] snap-start overflow-hidden'
        >
          <HeroVideo />
          <div className='absolute inset-0 bg-[radial-gradient(circle_at_30%_15%,rgba(255,255,255,0.18),transparent_28%),linear-gradient(90deg,rgba(0,0,0,0.9),rgba(0,0,0,0.38),rgba(0,0,0,0.84))]' />

          <div className='relative z-10 flex min-h-[calc(100vh-8rem)] flex-col justify-between px-6 py-8 md:px-12 lg:px-20'>
            <div className='flex items-center justify-between text-[0.68rem] font-semibold uppercase tracking-[0.42em] text-white/70'>
              <span>Narrative Fashion Web Demo v1</span>
              <span>Wade BlackHard</span>
            </div>

            <div className='max-w-5xl pb-8'>
              <p className='mb-5 max-w-xl text-sm uppercase tracking-[0.38em] text-white/70 md:text-base'>
                Movie Plot
              </p>
              <h1 className='max-w-6xl text-6xl font-black uppercase leading-[0.86] text-white md:text-8xl lg:text-9xl'>
                Emerging
                <br />
                Fashion
                <br />
                Identities
              </h1>
              <p className='mt-8 max-w-2xl text-xl font-medium leading-tight text-white/82 md:text-3xl'>
                A cinematic digital experience for emerging fashion identities.
              </p>
            </div>

            <div className='grid gap-5 border-t border-white/20 pt-5 text-xs uppercase tracking-[0.32em] text-white/58 md:grid-cols-3'>
              <span>Video / Image</span>
              <span>Minimal Text</span>
              <span>Strong Typography</span>
            </div>
          </div>
        </section>

        <section
          id='collection'
          className='narrative-section relative min-h-[calc(100vh-8rem)] snap-start overflow-hidden bg-[#f2eee7] text-stone-950'
        >
          <div className='grid min-h-[calc(100vh-8rem)] grid-rows-[1fr_auto] lg:grid-cols-[0.92fr_1.08fr] lg:grid-rows-1'>
            <div className='flex flex-col justify-between px-6 py-8 md:px-12 lg:px-20'>
              <div className='flex items-center justify-between text-[0.68rem] font-bold uppercase tracking-[0.38em] text-stone-500'>
                <span>Collection Narrative</span>
                <span>01</span>
              </div>

              <div className='max-w-2xl py-10'>
                <p className='mb-5 text-sm uppercase tracking-[0.36em] text-stone-500'>
                  The premise
                </p>
                <h2 className='text-5xl font-black uppercase leading-[0.88] md:text-7xl lg:text-8xl'>
                  Clothes as
                  <br />
                  evidence of
                  <br />
                  becoming.
                </h2>
              </div>

              <div className='grid gap-5 border-t border-stone-950/20 pt-5 text-sm leading-relaxed text-stone-600 md:grid-cols-2'>
                <p>
                  A sequence of identities moving through private rooms, street
                  light, and self-invention.
                </p>
                <p>
                  Each frame treats styling as character, gesture, and plot.
                </p>
              </div>
            </div>

            <div className='relative min-h-[44vh] lg:min-h-full'>
              <Image
                src='/images/sample-products/p6-1.jpg'
                alt='Editorial movement silhouette'
                fill
                data-parallax='26'
                className='object-cover object-center'
                sizes='(min-width: 1024px) 55vw, 100vw'
              />
              <div className='absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent lg:bg-gradient-to-l' />
              <a
                href='#movement'
                className='absolute bottom-8 right-8 z-10 border-b border-white pb-1 text-xs font-semibold uppercase tracking-[0.3em] text-white transition-opacity hover:opacity-60'
              >
                See More
              </a>
            </div>
          </div>
        </section>

        <section
          id='movement'
          className='narrative-section relative min-h-[calc(100vh-8rem)] snap-start overflow-hidden bg-black text-white'
        >
          <Image
            src='/images/banner-1.jpg'
            alt='FashionID movement imagery'
            fill
            data-parallax='32'
            className='object-cover opacity-82 grayscale'
            sizes='100vw'
          />
          <div className='absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.72),rgba(0,0,0,0.18),rgba(0,0,0,0.78))]' />

          <div className='relative z-10 flex min-h-[calc(100vh-8rem)] flex-col justify-between px-6 py-8 md:px-12 lg:px-20'>
            <div className='flex items-center justify-between text-[0.68rem] font-semibold uppercase tracking-[0.42em] text-white/66'>
              <span>Movement Imagery</span>
              <span>02</span>
            </div>

            <div className='grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-end'>
              <h2 className='max-w-5xl text-6xl font-black uppercase leading-[0.85] md:text-8xl lg:text-9xl'>
                Motion
                <br />
                carries
                <br />
                the look.
              </h2>
              <p className='max-w-md text-lg font-medium leading-tight text-white/78 md:text-2xl'>
                Editorial blocks become scenes: a pause, a turn, a figure
                crossing through light.
              </p>
            </div>

            <a
              href='#frames'
              className='w-fit border-b border-white pb-1 text-xs font-semibold uppercase tracking-[0.3em] text-white transition-opacity hover:opacity-60'
            >
              See More
            </a>
          </div>
        </section>

        <section
          id='frames'
          className='narrative-section min-h-[calc(100vh-8rem)] snap-start bg-stone-100 px-5 py-8 text-stone-950 md:px-10 lg:px-20'
        >
          <div className='grid min-h-[calc(100vh-9rem)] gap-6 lg:grid-cols-[0.78fr_1.22fr]'>
            <div className='flex flex-col justify-between border-y border-stone-950/20 py-6'>
              <div className='flex items-center justify-between text-[0.68rem] font-bold uppercase tracking-[0.38em] text-stone-500'>
                <span>Identity Frames</span>
                <span>03</span>
              </div>

              <div className='max-w-xl'>
                <p className='mb-5 text-sm uppercase tracking-[0.34em] text-stone-500'>
                  Editorial system
                </p>
                <h2 className='text-5xl font-black uppercase leading-[0.9] md:text-7xl'>
                  Image,
                  <br />
                  rhythm,
                  <br />
                  restraint.
                </h2>
              </div>

              <p className='max-w-md text-sm leading-relaxed text-stone-600 md:text-base'>
                The collection is presented as cinematic fragments instead of a
                product grid: atmospheric, modular, and ready for plot-specific
                chapters.
              </p>
            </div>

            <div className='grid min-h-[540px] grid-cols-2 gap-3 md:grid-cols-3'>
              <div className='relative col-span-2 overflow-hidden md:col-span-2'>
                <Image
                  src='/images/sample-products/p1-1.jpg'
                  alt='Editorial fashion frame one'
                  fill
                  data-parallax='12'
                  className='object-cover'
                  sizes='(min-width: 768px) 45vw, 100vw'
                />
                <a
                  href='#chapter'
                  className='absolute bottom-5 left-5 z-10 border-b border-white pb-1 text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-white transition-opacity hover:opacity-60'
                >
                  See More
                </a>
              </div>
              <div className='relative overflow-hidden'>
                <Image
                  src='/images/sample-products/p2-1.jpg'
                  alt='Editorial fashion frame two'
                  fill
                  data-parallax='18'
                  className='object-cover'
                  sizes='(min-width: 768px) 25vw, 50vw'
                />
                <a
                  href='#chapter'
                  className='absolute bottom-5 left-5 z-10 border-b border-white pb-1 text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-white transition-opacity hover:opacity-60'
                >
                  See More
                </a>
              </div>
              <div className='relative overflow-hidden'>
                <Image
                  src='/images/sample-products/p4-1.jpg'
                  alt='Editorial fashion frame three'
                  fill
                  data-parallax='16'
                  className='object-cover'
                  sizes='(min-width: 768px) 25vw, 50vw'
                />
                <a
                  href='#chapter'
                  className='absolute bottom-5 left-5 z-10 border-b border-white pb-1 text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-white transition-opacity hover:opacity-60'
                >
                  See More
                </a>
              </div>
              <div className='relative col-span-2 overflow-hidden'>
                <Image
                  src='/images/banner-2.jpg'
                  alt='Editorial fashion frame four'
                  fill
                  data-parallax='22'
                  className='object-cover'
                  sizes='(min-width: 768px) 45vw, 100vw'
                />
                <a
                  href='#chapter'
                  className='absolute bottom-5 left-5 z-10 border-b border-white pb-1 text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-white transition-opacity hover:opacity-60'
                >
                  See More
                </a>
              </div>
            </div>
          </div>
        </section>

        <section
          id='chapter'
          className='narrative-section relative min-h-[calc(100vh-8rem)] snap-start overflow-hidden bg-black text-white'
        >
          <Image
            src='/images/sample-products/p3-2.jpg'
            alt='FashionID final editorial frame'
            fill
            data-parallax='28'
            className='object-cover opacity-72'
            sizes='100vw'
          />
          <div className='absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.88),rgba(0,0,0,0.28),rgba(0,0,0,0.72))]' />

          <div className='relative z-10 flex min-h-[calc(100vh-8rem)] flex-col justify-between px-6 py-8 md:px-12 lg:px-20'>
            <div className='flex items-center justify-between text-[0.68rem] font-semibold uppercase tracking-[0.42em] text-white/66'>
              <span>Next Chapter</span>
              <span>04</span>
            </div>

            <div className='max-w-5xl'>
              <p className='mb-6 text-sm uppercase tracking-[0.36em] text-white/58'>
                Plot-ready container
              </p>
              <h2 className='text-6xl font-black uppercase leading-[0.86] md:text-8xl lg:text-9xl'>
                Drop the
                <br />
                movie plot
                <br />
                here.
              </h2>
              <p className='mt-8 max-w-2xl text-xl leading-tight text-white/78 md:text-3xl'>
                Each chapter can become a scene: cast, mood, garments,
                movement, reveal.
              </p>
              <a
                href='#nyfw'
                className='mt-10 inline-block border-b border-white pb-1 text-xs font-semibold uppercase tracking-[0.3em] text-white transition-opacity hover:opacity-60'
              >
                See More
              </a>
            </div>
          </div>
        </section>

        <section
          id='nyfw'
          className='narrative-section relative min-h-[calc(100vh-8rem)] snap-start overflow-hidden bg-black text-white'
        >
          <Image
            src='/images/spring-2026-nyfw.png'
            alt='Spring 2026 NYFW editorial runway'
            fill
            data-parallax='30'
            className='object-cover opacity-88 grayscale'
            sizes='100vw'
          />
          <div className='absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.82),rgba(0,0,0,0.18),rgba(0,0,0,0.72))]' />

          <div className='relative z-10 flex min-h-[calc(100vh-8rem)] flex-col justify-between px-6 py-8 md:px-12 lg:px-20'>
            <div className='flex items-center justify-between text-[0.68rem] font-semibold uppercase tracking-[0.42em] text-white/66'>
              <span>Spring 2026 NYFW</span>
              <span>05</span>
            </div>

            <div className='max-w-5xl'>
              <p className='mb-6 text-sm uppercase tracking-[0.36em] text-white/58'>
                Runway chapter
              </p>
              <h2 className='text-6xl font-black uppercase leading-[0.86] md:text-8xl lg:text-9xl'>
                Spring
                <br />
                2026
                <br />
                NYFW.
              </h2>
              <p className='mt-8 max-w-xl text-xl leading-tight text-white/78 md:text-3xl'>
                A runway fragment for the next identity reveal.
              </p>
              <a
                href='#walk'
                className='mt-10 inline-block border-b border-white pb-1 text-xs font-semibold uppercase tracking-[0.3em] text-white transition-opacity hover:opacity-60'
              >
                See More
              </a>
            </div>
          </div>
        </section>

        <section
          id='walk'
          className='narrative-section relative min-h-[calc(100vh-8rem)] snap-start overflow-hidden bg-black text-white'
        >
          <video
            aria-label='Wade BlackHard walk film'
            autoPlay
            loop
            muted
            playsInline
            preload='metadata'
            data-parallax='24'
            className='absolute inset-0 h-full w-full object-cover opacity-90'
          >
            <source src='/videos/nyfw-feb-2026.m4v' type='video/mp4' />
          </video>
          <div className='absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.76),rgba(0,0,0,0.16),rgba(0,0,0,0.72))]' />

          <div className='relative z-10 flex min-h-[calc(100vh-8rem)] flex-col justify-between px-6 py-8 md:px-12 lg:px-20'>
            <div className='flex items-center justify-between text-[0.68rem] font-semibold uppercase tracking-[0.42em] text-white/66'>
              <span>Walk Film</span>
              <span>06</span>
            </div>

            <div className='max-w-5xl'>
              <p className='mb-6 text-sm uppercase tracking-[0.36em] text-white/58'>
                Moving look
              </p>
              <h2 className='text-6xl font-black uppercase leading-[0.86] md:text-8xl lg:text-9xl'>
                The walk
                <br />
                becomes
                <br />
                the cut.
              </h2>
              <p className='mt-8 max-w-xl text-xl leading-tight text-white/78 md:text-3xl'>
                A film fragment for silhouette, pacing, and presence.
              </p>
              <a
                href='#services'
                className='mt-10 inline-block border-b border-white pb-1 text-xs font-semibold uppercase tracking-[0.3em] text-white transition-opacity hover:opacity-60'
              >
                See More
              </a>
            </div>
          </div>
        </section>

        <section
          id='services'
          className='narrative-section min-h-[52vh] snap-start bg-white px-6 py-14 text-stone-950 md:px-12 lg:px-20'
        >
          <div className='grid gap-12 lg:grid-cols-3'>
            <div>
              <h3 className='text-sm font-black uppercase tracking-[0.18em]'>
                Contact an Advisor
              </h3>
              <p className='mt-5 max-w-lg text-lg leading-snug text-stone-500'>
                FashionID advisors are available to answer questions about
                appointments, styling, and editorial previews.
              </p>
              <p className='mt-10 max-w-lg text-lg leading-snug text-stone-500'>
                Please{' '}
                <a className='border-b border-stone-500 text-stone-700' href='mailto:hello@fashionid.example'>
                  email us
                </a>
                , call{' '}
                <a className='border-b border-stone-500 text-stone-700' href='tel:18005500005'>
                  1.800.550.0005
                </a>{' '}
                or{' '}
                <a className='border-b border-stone-500 text-stone-700' href='#services'>
                  live chat
                </a>{' '}
                with a FashionID Advisor.
              </p>
            </div>

            <div>
              <h3 className='text-sm font-black uppercase tracking-[0.18em]'>
                Find a Store
              </h3>
              <p className='mt-5 text-lg leading-snug text-stone-500'>
                Enter a location to find the closest FashionID studio.
              </p>
              <div className='mt-14 flex items-center border-b border-stone-300 pb-3'>
                <input
                  aria-label='City or zip code'
                  placeholder='City or zip code'
                  className='min-w-0 flex-1 bg-transparent text-lg text-stone-700 outline-none placeholder:text-stone-400'
                />
                <button
                  aria-label='Search stores'
                  className='px-4 text-stone-950 transition-opacity hover:opacity-60'
                >
                  <Search size={24} strokeWidth={1.8} />
                </button>
                <span className='h-8 w-px bg-stone-300' />
                <button
                  aria-label='Use current location'
                  className='pl-4 text-stone-950 transition-opacity hover:opacity-60'
                >
                  <LocateFixed size={23} strokeWidth={1.8} />
                </button>
              </div>
            </div>

            <div>
              <h3 className='text-sm font-black uppercase tracking-[0.18em]'>
                Newsletter
              </h3>
              <p className='mt-5 text-lg leading-snug text-stone-500'>
                Subscribe to receive the latest news from FashionID.
              </p>
              <a
                href='#services'
                className='mt-10 inline-block border-b border-stone-950 pb-1 text-lg text-stone-950 transition-opacity hover:opacity-60'
              >
                Subscribe
              </a>
            </div>
          </div>
        </section>

        <section
          id='explore'
          className='narrative-section min-h-[70vh] snap-start bg-black px-6 py-14 text-white md:px-12 lg:px-20'
        >
          <div className='grid gap-12 md:grid-cols-2 lg:grid-cols-4'>
            <div>
              <h3 className='text-sm font-black uppercase tracking-[0.24em]'>
                Explore FashionID.com
              </h3>
              <ul className='mt-5 space-y-3 text-stone-500'>
                <li>Runway</li>
                <li>Fashion</li>
                <li>Editorial</li>
                <li>Identity Lab</li>
                <li>Accessories</li>
                <li>Eyewear</li>
                <li>Fragrance</li>
                <li>Makeup</li>
                <li>Archive</li>
                <li>Sitemap</li>
              </ul>
            </div>

            <div>
              <h3 className='text-sm font-black uppercase tracking-[0.24em]'>
                Online Services
              </h3>
              <ul className='mt-5 space-y-3 text-stone-500'>
                <li>Payment Methods</li>
                <li>Shipping Options</li>
                <li>My Account</li>
                <li>Returns</li>
                <li>FAQ</li>
                <li>Care & Services</li>
                <li>E-gift Card</li>
              </ul>
            </div>

            <div>
              <h3 className='text-sm font-black uppercase tracking-[0.24em]'>
                Boutique Services
              </h3>
              <ul className='mt-5 space-y-3 text-stone-500'>
                <li>Store Locator</li>
                <li>Book an Appointment</li>
                <li>Contact an Advisor</li>
                <li>Private Preview</li>
              </ul>
            </div>

            <div>
              <h3 className='text-sm font-black uppercase tracking-[0.24em]'>
                The House of FashionID
              </h3>
              <ul className='mt-5 space-y-3 text-stone-500'>
                <li>Careers</li>
                <li>Legal</li>
                <li>Privacy</li>
                <li>Accessibility</li>
                <li>Transparency in Coverage</li>
                <li>Sustainability Statement</li>
                <li>Consumer Health Data Privacy Notice</li>
              </ul>
            </div>
          </div>

          <div className='mt-16 flex items-center gap-4 text-sm text-stone-400'>
            <span>Enable high contrast</span>
            <span className='relative inline-flex h-6 w-11 items-center rounded-full bg-stone-500'>
              <span className='ml-1 h-4 w-4 rounded-full bg-white' />
            </span>
          </div>
        </section>
      </NarrativeMotion>
    </div>
  );
};

export default Homepage;
