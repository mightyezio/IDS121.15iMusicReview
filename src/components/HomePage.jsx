import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';

const EXPLORE_SLIDES = [
  {
    code: '(DISC 01 // ARCHIVE)',
    title: 'MUSIC REVIEW',
    subtitle: 'Nine deep dives, live performance dispatches & sonic color theory.',
    gradient: 'from-[#42E3E8] via-[#2BB6D8] to-[#1D78B5]',
    glow: 'shadow-[0_28px_80px_rgba(66,227,232,0.35)]',
    target: 'reviews',
  },
  {
    code: '(DISC 02 // COMMUNITY)',
    title: "PEOPLE'S CHOICE",
    subtitle: 'Nine minds, nine colors—vote for the records that defined the year.',
    gradient: 'from-[#FF5CA8] via-[#E60067] to-[#8F0040]',
    glow: 'shadow-[0_28px_80px_rgba(230,0,103,0.42)]',
    target: 'home',
  },
  {
    code: '(DISC 03 // LINER NOTES)',
    title: 'OUR 9 MINDS',
    subtitle: 'Meet the nine writers translating soundwaves into visual spectrums.',
    gradient: 'from-[#D4EA7A] via-[#7CE8E6] to-[#2BB6D8]',
    glow: 'shadow-[0_28px_80px_rgba(201,223,118,0.32)]',
    target: 'about',
  },
];

// Staggered constellation layout patterns for the 9 orbs on desktop
const ORB_LAYOUTS = [
  { position: 'md:self-start md:ml-4', size: 'w-72 h-72 md:w-[320px] md:h-[320px]', speed: -0.04 },
  { position: 'md:self-end md:mr-4 md:-mt-36', size: 'w-76 h-76 md:w-[345px] md:h-[345px]', speed: 0.05 },
  { position: 'md:self-center md:-mt-20', size: 'w-68 h-68 md:w-[300px] md:h-[300px]', speed: -0.03 },
  { position: 'md:self-start md:ml-14 md:-mt-16', size: 'w-72 h-72 md:w-[330px] md:h-[330px]', speed: 0.04 },
  { position: 'md:self-end md:mr-10 md:-mt-32', size: 'w-72 h-72 md:w-[315px] md:h-[315px]', speed: -0.05 },
  { position: 'md:self-center md:-mt-16', size: 'w-76 h-76 md:w-[340px] md:h-[340px]', speed: 0.03 },
  { position: 'md:self-start md:ml-6 md:-mt-20', size: 'w-68 h-68 md:w-[310px] md:h-[310px]', speed: -0.04 },
  { position: 'md:self-end md:mr-6 md:-mt-32', size: 'w-76 h-76 md:w-[335px] md:h-[335px]', speed: 0.05 },
  { position: 'md:self-center md:-mt-14', size: 'w-72 h-72 md:w-[325px] md:h-[325px]', speed: -0.03 },
];

export default function HomePage({
  reviews = [],
  onSelectReview,
  onNavigateHome,
  onNavigateReviews,
  onNavigateAbout,
}) {
  const [scrollY, setScrollY] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const currentSlide = EXPLORE_SLIDES[activeSlide];

  const handleSlideAction = () => {
    if (currentSlide.target === 'about' && onNavigateAbout) {
      onNavigateAbout();
    } else if (onNavigateReviews) {
      onNavigateReviews();
    }
  };

  return (
    <div
      id="top"
      className="relative min-h-screen overflow-x-hidden bg-[#0e090d] text-white selection:bg-[#E60067] selection:text-white"
    >
      {/* MULTI-DEPTH PARALLAX SYNESTHESIA BACKGROUND */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#131114] via-[#260917] to-[#4d0b2b]" />

        {/* Subtle Zine Grid Overlay */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />

        {/* Parallax Ambient Aurora Orbs */}
        <div
          style={{ transform: `translate3d(0, ${scrollY * -0.14}px, 0)` }}
          className="absolute -left-24 top-[18%] h-[440px] w-[440px] rounded-full bg-[#C9DF76]/15 blur-[120px]"
        />
        <div
          style={{ transform: `translate3d(0, ${scrollY * -0.22}px, 0)` }}
          className="absolute -right-24 top-[36%] h-[500px] w-[500px] rounded-full bg-[#7CE8E6]/16 blur-[130px]"
        />
        <div
          style={{ transform: `translate3d(0, ${scrollY * -0.1}px, 0)` }}
          className="absolute left-1/3 top-[62%] h-[460px] w-[460px] rounded-full bg-[#E60067]/25 blur-[120px]"
        />

        {/* Parallax Decorative Soundwave Rings */}
        <div
          style={{ transform: `translate3d(0, ${scrollY * -0.18}px, 0)` }}
          className="absolute -left-36 top-[74%] h-80 w-80 rounded-full border border-[#7CE8E6]/25 p-5"
        >
          <div className="h-full w-full rounded-full border border-[#C9DF76]/25 p-5">
            <div className="h-full w-full rounded-full border border-[#F5A3C7]/25" />
          </div>
        </div>

        <div
          style={{ transform: `translate3d(0, ${scrollY * -0.26}px, 0)` }}
          className="absolute -right-36 top-[68%] h-88 w-88 rounded-full border border-[#7CE8E6]/25 p-5"
        >
          <div className="h-full w-full rounded-full border border-[#C9DF76]/25 p-5">
            <div className="h-full w-full rounded-full border border-[#F5A3C7]/25" />
          </div>
        </div>
      </div>

      {/* FOREGROUND EDITORIAL LAYER */}
      <div className="relative z-10">
        {/* UNIFIED NAVBAR */}
        <Navbar
          activePage="home"
          logoColor="#F5A3C7"
          onNavigateHome={onNavigateHome}
          onNavigateReviews={onNavigateReviews}
          onNavigateAbout={onNavigateAbout}
        />

        {/* EDITORIAL MANIFESTO HERO */}
        <section id="about" className="max-w-2xl mx-auto px-6 pt-10 pb-6 text-center">
          <h1 className="font-space text-2xl sm:text-3xl md:text-[38px] font-bold tracking-tight leading-[1.18] text-white">
            When we hear the sound of music, life bursts into color.
          </h1>

          <p className="mt-5 font-inter text-sm md:text-[16px] leading-relaxed text-neutral-300">
            Chromesthesia refers to a form of synesthesia where sounds are perceived as
            colors. Taking inspiration from this, the blog celebrates the various hues of
            music across the globe, in different genres, through deep dives, criticism,
            and reviews. Nine minds and colors come together for an appreciation of
            music's vibrancy.
          </p>

          <a
            href="#orbs"
            aria-label="Scroll to all 9 featured reviews"
            className="mt-9 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/[0.04] text-white/90 hover:border-[#E60067] hover:bg-[#E60067] hover:text-white transition-all animate-bounce"
          >
            ↓
          </a>
        </section>

        {/* 9 PARALLAX SYNESTHESIA REVIEW ORBS */}
        <section
          id="orbs"
          aria-label="All 9 music reviews"
          className="max-w-5xl mx-auto px-6 py-12 flex flex-col items-center md:items-stretch gap-14 md:gap-0"
        >
          {reviews.map((review, index) => {
            const layout = ORB_LAYOUTS[index % ORB_LAYOUTS.length];
            const trackNumber = String(index + 1).padStart(2, '0');

            return (
              <button
                key={review.id}
                type="button"
                onClick={() => onSelectReview && onSelectReview(review.id)}
                style={{
                  transform: `translate3d(0, ${scrollY * layout.speed}px, 0)`,
                }}
                className={`group relative flex items-center justify-center rounded-full cursor-pointer transition-transform duration-300 focus:outline-none ${layout.position} ${layout.size}`}
              >
                {/* Outer Concentric Ring 1 */}
                <span
                  style={{ borderColor: review.ringColor }}
                  className="absolute inset-0 rounded-full border-2 opacity-60 transition-all duration-500 group-hover:scale-110 group-hover:opacity-100"
                />

                {/* Outer Concentric Ring 2 */}
                <span
                  style={{ borderColor: review.ringColor }}
                  className="absolute inset-3.5 rounded-full border-2 opacity-85 transition-all duration-500 group-hover:scale-105"
                />

                {/* Track Number & Writer Tag on Ring */}
                <span className="absolute -top-2 right-6 z-20 rounded-full border border-white/25 bg-[#120d12] px-2.5 py-0.5 font-space text-[10px] font-bold uppercase tracking-widest text-white shadow-lg">
                  ({trackNumber} // {review.author.split(' ')[0]})
                </span>

                {/* Core Colored Review Orb */}
                <div
                  style={{
                    backgroundColor: review.orbColor,
                    boxShadow: `0 24px 65px -12px ${review.orbColor}70`,
                  }}
                  className="relative h-[78%] w-[78%] overflow-hidden rounded-full shadow-2xl transition-transform duration-500 group-hover:scale-[1.03]"
                >
                  {/* Artist Image */}
                  <img
                    src={review.heroImage}
                    alt={review.artist}
                    loading="lazy"
                    className="h-full w-full object-cover object-center opacity-35 mix-blend-multiply grayscale contrast-125 transition-all duration-500 group-hover:opacity-95 group-hover:mix-blend-normal group-hover:grayscale-0 group-hover:scale-110"
                  />

                  {/* Holographic CD Sheen Overlay on Hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-45"
                    style={{
                      background:
                        'conic-gradient(from 45deg, rgba(124,232,230,0.45), rgba(230,0,103,0.45), rgba(201,223,118,0.45), rgba(245,163,199,0.45))',
                    }}
                  />

                  {/* Dark Legibility Scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/15 opacity-85 group-hover:opacity-95 transition-opacity" />

                  {/* Orb Content */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-5 text-center">
                    <div className="flex items-center gap-1.5">
                      <span className="rounded-full bg-black/60 px-2.5 py-0.5 font-space text-[10px] font-bold uppercase tracking-[0.14em] text-white/95 backdrop-blur-xs">
                        {review.genre}
                      </span>
                      <span className="rounded-full bg-[#E60067] px-2 py-0.5 font-space text-[10px] font-bold text-white">
                        {Number(review.rating).toFixed(1)}
                      </span>
                    </div>

                    <h2 className="mt-2.5 font-space text-xl sm:text-2xl font-bold uppercase tracking-tight text-white drop-shadow">
                      {review.artist}
                    </h2>

                    <p className="mt-1 max-w-[185px] font-inter text-xs text-white/85 line-clamp-2">
                      {review.articleTitle}
                    </p>

                    <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 font-space text-[10px] font-bold uppercase tracking-wider text-neutral-950 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                      Read {review.reviewType === 'live' ? 'Live Review' : 'Review'} ↗
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </section>

        {/* "WANT TO DIVE IN? LISTEN AND EXPLORE!" SECTION */}
        <section id="awards" className="max-w-3xl mx-auto px-6 pt-16 pb-24 text-center">
          <p className="font-space text-xs font-bold uppercase tracking-[0.22em] text-[#F5A3C7] mb-2">
            {currentSlide.code}
          </p>

          <h2 className="font-space text-2xl sm:text-3xl md:text-[36px] font-bold tracking-tight text-white mb-8">
            Want to dive in? Listen and explore!
          </h2>

          <button
            type="button"
            onClick={handleSlideAction}
            className={`group relative w-full max-w-xl mx-auto overflow-hidden rounded-[28px] bg-gradient-to-br ${currentSlide.gradient} ${currentSlide.glow} px-8 py-14 sm:py-16 text-center transition-all duration-500 hover:-translate-y-1 cursor-pointer ring-1 ring-white/35`}
          >
            <div className="pointer-events-none absolute -inset-full top-0 block h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-60 transition-all duration-700 group-hover:translate-x-[260%]" />

            <span className="block font-logo text-4xl sm:text-6xl leading-[1.05] tracking-wide text-white drop-shadow-[0_0_26px_rgba(255,255,255,0.75)]">
              {currentSlide.title}
            </span>

            <p className="mt-4 max-w-md mx-auto font-inter text-sm sm:text-base font-medium text-white/95">
              {currentSlide.subtitle}
            </p>

            <span className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-black/25 px-4 py-1.5 font-space text-xs font-bold uppercase tracking-widest text-white backdrop-blur-xs ring-1 ring-white/30">
              Enter Feature ↗
            </span>
          </button>

          {/* Interactive Carousel Pagination Dots */}
          <div className="mt-7 flex justify-center items-center gap-3">
            {EXPLORE_SLIDES.map((slide, index) => (
              <button
                key={slide.title}
                type="button"
                aria-label={`Show ${slide.title}`}
                onClick={() => setActiveSlide(index)}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  activeSlide === index
                    ? 'w-8 bg-white'
                    : 'w-2.5 bg-white/40 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        </section>

        {/* EDITORIAL FOOTER */}
        <footer className="bg-[#121113]/95 border-t border-white/10 backdrop-blur-md">
          <div className="max-w-5xl mx-auto px-6 py-12 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-8">
            <div>
              <button
                type="button"
                onClick={onNavigateHome}
                className="font-logo text-4xl sm:text-5xl text-[#F5A3C7] tracking-tight hover:opacity-90 transition-opacity cursor-pointer"
              >
                Chromesthesia
              </button>
              <p className="mt-2 font-space text-[11px] uppercase tracking-[0.18em] text-white/45">
                (NINE MINDS & COLORS // MUSIC CRITICISM)
              </p>
            </div>

            <div className="flex flex-col gap-3 text-nav text-xs tracking-[0.16em] text-neutral-300">
              <button
                type="button"
                onClick={onNavigateAbout}
                className="text-left uppercase hover:text-[#F5A3C7] transition-colors cursor-pointer"
              >
                ABOUT US
              </button>
              <button
                type="button"
                onClick={onNavigateReviews}
                className="text-left uppercase hover:text-[#7CE8E6] transition-colors cursor-pointer"
              >
                MUSIC REVIEWS (09)
              </button>
              <button
                type="button"
                onClick={onNavigateHome}
                className="text-left uppercase hover:text-[#C9DF76] transition-colors cursor-pointer"
              >
                PEOPLE'S CHOICE AWARDS
              </button>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}