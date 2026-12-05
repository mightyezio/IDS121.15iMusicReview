import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';

export default function MusicReviewsPage({
  reviews = [],
  onSelectReview,
  onNavigateHome,
  onNavigateReviews,
  onNavigateAbout,
}) {
  const [scrollY, setScrollY] = useState(0);
  const [filter, setFilter] = useState('all'); // 'all' | 'album' | 'live'

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredReviews = reviews.filter((item) => {
    if (filter === 'all') return true;
    return item.reviewType === filter;
  });

  return (
    <div
      id="top"
      className="relative min-h-screen overflow-x-hidden bg-[#101214] text-white selection:bg-[#E60067] selection:text-white"
    >
      {/* PARALLAX DEEP-TEAL BACKGROUND & PINK WIREFRAME RINGS */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#131416] via-[#102930] to-[#0c4650]" />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #7CE8E6 1px, transparent 1px), linear-gradient(to bottom, #7CE8E6 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />

        <div
          style={{ transform: `translate3d(0, ${scrollY * -0.14}px, 0)` }}
          className="absolute -left-28 top-[20%] h-[420px] w-[420px] rounded-full bg-[#7CE8E6]/12 blur-[120px]"
        />
        <div
          style={{ transform: `translate3d(0, ${scrollY * -0.22}px, 0)` }}
          className="absolute -right-24 top-[48%] h-[480px] w-[480px] rounded-full bg-[#E60067]/15 blur-[130px]"
        />

        <div
          style={{ transform: `translate3d(0, ${scrollY * -0.18}px, 0)` }}
          className="absolute -left-40 top-[14%] h-[460px] w-[460px] rounded-full border border-[#F5A3C7]/35 p-7"
        >
          <div className="h-full w-full rounded-full border border-[#F5A3C7]/25" />
        </div>

        <div
          style={{ transform: `translate3d(0, ${scrollY * -0.26}px, 0)` }}
          className="absolute -right-32 top-[34%] h-[540px] w-[540px] rounded-full border border-[#F5A3C7]/30 p-8"
        >
          <div className="h-full w-full rounded-full border border-[#7CE8E6]/20" />
        </div>

        <div
          style={{ transform: `translate3d(0, ${scrollY * -0.15}px, 0)` }}
          className="absolute left-[12%] top-[56%] h-[520px] w-[520px] rounded-full border border-[#F5A3C7]/35 p-9"
        >
          <div className="h-full w-full rounded-full border border-[#F5A3C7]/20" />
        </div>

        <div
          style={{ transform: `translate3d(0, ${scrollY * -0.24}px, 0)` }}
          className="absolute -left-24 top-[78%] h-[460px] w-[460px] rounded-full border border-[#F5A3C7]/35 p-7"
        >
          <div className="h-full w-full rounded-full border border-[#7CE8E6]/25" />
        </div>
      </div>

      {/* FOREGROUND CONTENT */}
      <div className="relative z-10">
        {/* UNIFIED NAVBAR */}
        <Navbar
          activePage="reviews"
          logoColor="#84D8E3"
          onNavigateHome={onNavigateHome}
          onNavigateReviews={onNavigateReviews}
          onNavigateAbout={onNavigateAbout}
        />

        {/* PAGE TITLE & FILTER PILLS */}
        <header className="max-w-2xl mx-auto px-6 pt-10 pb-6 text-center">
          <h1 className="font-space text-4xl sm:text-5xl md:text-[54px] font-bold tracking-tight text-white">
            Music Reviews
          </h1>
          <p className="mt-3 font-inter text-sm sm:text-base text-neutral-300">
            Explore music reviews made by our members!
          </p>

          <div className="mt-7 inline-flex flex-wrap justify-center gap-2 rounded-full border border-white/15 bg-black/35 p-1.5 backdrop-blur-md">
            {[
              { key: 'all', label: `ALL (${reviews.length})` },
              { key: 'album', label: 'ALBUM REVIEWS' },
              { key: 'live', label: 'LIVE PERFORMANCES' },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`rounded-full px-4 py-1.5 font-space text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  filter === tab.key
                    ? 'bg-[#E60067] text-white shadow-[0_0_20px_rgba(230,0,103,0.45)]'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </header>

        {/* STAGGERED ZIGZAG REVIEW CARDS */}
        <main className="max-w-4xl mx-auto px-6 pt-6 pb-28 flex flex-col gap-9 sm:gap-11">
          {filteredReviews.map((review, index) => {
            const isEven = index % 2 === 1;
            const trackNumber = String(index + 1).padStart(2, '0');

            return (
              <button
                key={review.id}
                type="button"
                onClick={() => onSelectReview && onSelectReview(review.id)}
                className={`group relative w-full md:w-[74%] overflow-hidden rounded-[22px] border border-[#F5A3C7]/35 bg-[#3b162a] text-left shadow-[0_22px_55px_rgba(0,0,0,0.5)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#7CE8E6] hover:shadow-[0_26px_65px_rgba(230,0,103,0.3)] cursor-pointer ${
                  isEven ? 'md:self-end' : 'md:self-start'
                }`}
              >
                <div className="relative h-44 sm:h-48 w-full overflow-hidden">
                  <img
                    src={review.heroImage}
                    alt={review.artist}
                    loading="lazy"
                    className="h-full w-full object-cover object-center opacity-55 mix-blend-luminosity transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-90 group-hover:mix-blend-normal"
                  />

                  <div className="absolute inset-0 bg-gradient-to-r from-[#4f1936]/90 via-[#5a1c3d]/75 to-[#3d1329]/85 transition-opacity duration-500 group-hover:opacity-55" />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-60 group-hover:opacity-100 transition-opacity"
                    style={{
                      background:
                        'linear-gradient(90deg, #7CE8E6, #E60067, #C9DF76, #F5A3C7)',
                    }}
                  />

                  <div className="absolute inset-0 flex items-center justify-between gap-4 p-5 sm:p-7">
                    <div className="flex flex-col items-start justify-between h-full shrink-0">
                      <span className="rounded-full border border-white/25 bg-black/45 px-2.5 py-0.5 font-space text-[10px] font-bold tracking-widest text-white/90 backdrop-blur-xs">
                        ({trackNumber})
                      </span>

                      <div className="flex items-center gap-1.5 rounded-full border border-white/20 bg-black/55 px-3 py-1 backdrop-blur-xs">
                        <span className="h-2 w-2 rounded-full bg-[#E60067]" />
                        <span className="font-space text-xs font-bold text-white">
                          {Number(review.rating).toFixed(1)}
                        </span>
                      </div>
                    </div>

                    <div className="flex-1 min-w-0 max-w-md">
                      <div className="mb-1.5 flex flex-wrap items-center gap-2">
                        <span className="font-space text-[10px] font-bold uppercase tracking-[0.16em] text-[#F5A3C7]">
                          {review.reviewType === 'live'
                            ? 'LIVE PERFORMANCE'
                            : 'ALBUM REVIEW'}
                        </span>
                        <span className="text-white/30">•</span>
                        <span className="font-space text-[10px] font-bold uppercase tracking-wider text-white/75">
                          {review.genre}
                        </span>
                      </div>

                      <h2 className="font-space text-lg sm:text-2xl font-bold leading-snug text-white line-clamp-2 drop-shadow-sm group-hover:text-white">
                        {review.articleTitle}
                      </h2>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#19C4D8] px-3 py-0.5 font-space text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-neutral-950 shadow-sm">
                          BY {review.author}
                        </span>

                        <span className="font-space text-xs font-bold uppercase tracking-wider text-[#7CE8E6] opacity-80 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                          Read ↗
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </main>

        {/* EDITORIAL FOOTER */}
        <footer className="bg-[#121315]/95 border-t border-white/10 backdrop-blur-md">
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
                (NINE MINDS & COLORS // MUSIC REVIEWS)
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
              <a href="#top" className="text-[#84D8E3]">
                MUSIC REVIEWS
              </a>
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