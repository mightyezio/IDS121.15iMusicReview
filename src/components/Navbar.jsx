import React, { useState, useEffect } from 'react';

export default function Navbar({
  activePage = 'home',
  logoColor = '#F5A3C7',
  onNavigateHome,
  onNavigateReviews,
  onNavigateAbout,
  onNavigateAwards,
  showProgress = false,
  sticky = false,
}) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setIsScrolled(currentY > 24);

      if (showProgress) {
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        if (docHeight > 0) {
          setScrollProgress(
            Math.min(100, Math.max(0, (currentY / docHeight) * 100))
          );
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [showProgress]);

  const goTo = (e, handler, targetPage) => {
    e.preventDefault();
    window.location.hash = targetPage;
    if (typeof handler === 'function') {
      handler();
    }
  };

  return (
    <header
      className={`z-50 w-full transition-all duration-300 ${
        sticky
          ? `sticky top-0 ${
              isScrolled
                ? 'bg-[#0f0c10]/95 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.55)]'
                : 'bg-[#0f0c10]'
            }`
          : 'relative'
      }`}
    >
      <div
        className={`max-w-5xl mx-auto px-6 text-center transition-all duration-300 ${
          sticky && isScrolled ? 'pt-3 pb-2' : 'pt-8 pb-4'
        }`}
      >
        <a
          href="#home"
          onClick={(e) => goTo(e, onNavigateHome, 'home')}
          style={{ color: logoColor }}
          className={`inline-block font-logo leading-none tracking-tight hover:opacity-90 transition-all duration-300 cursor-pointer ${
            sticky && isScrolled
              ? 'text-[34px] sm:text-[42px]'
              : 'text-[54px] sm:text-[80px] md:text-[98px]'
          }`}
        >
          Chromesthesia
        </a>

        <nav
          aria-label="Primary navigation"
          className={`relative flex flex-wrap justify-between items-center max-w-3xl mx-auto border-y border-white/15 px-2 text-nav text-xs md:text-sm tracking-[0.16em] transition-all duration-300 ${
            sticky && isScrolled ? 'mt-2.5 py-2.5' : 'mt-6 py-3.5'
          }`}
        >
          <a
            href="#about"
            onClick={(e) => goTo(e, onNavigateAbout, 'about')}
            className={`uppercase transition-colors cursor-pointer ${
              activePage === 'about'
                ? 'text-[#F5A3C7] font-bold'
                : 'text-white/85 hover:text-[#F5A3C7]'
            }`}
          >
            ABOUT US
          </a>

          <a
            href="#awards"
            onClick={(e) => goTo(e, onNavigateAwards, 'awards')}
            className={`uppercase transition-colors cursor-pointer ${
              activePage === 'awards'
                ? 'text-[#C9DF76] font-bold'
                : 'text-white/85 hover:text-[#C9DF76]'
            }`}
          >
            PEOPLE'S CHOICE AWARDS
          </a>

          <a
            href="#reviews"
            onClick={(e) => goTo(e, onNavigateReviews, 'reviews')}
            className={`uppercase transition-colors cursor-pointer ${
              activePage === 'reviews' || activePage === 'article'
                ? 'text-[#7CE8E6] font-bold'
                : 'text-white/85 hover:text-[#7CE8E6]'
            }`}
          >
            MUSIC REVIEWS
          </a>

          {showProgress && (
            <div
              style={{ width: `${scrollProgress}%` }}
              className="absolute bottom-0 left-0 h-[2px] bg-[#E60067] transition-[width] duration-150 ease-out"
            />
          )}
        </nav>
      </div>
    </header>
  );
}