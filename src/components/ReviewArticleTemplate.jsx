import React from 'react';
import Navbar from './Navbar';

export function ArticleSection({ children }) {
  return (
    <h2 className="mt-12 mb-4 font-space text-2xl sm:text-[28px] font-bold tracking-tight text-white border-l-2 border-[#E60067] pl-4">
      {children}
    </h2>
  );
}

export function PullQuote({ children }) {
  return (
    <blockquote className="my-12 rounded-r-2xl border-l-4 border-[#E60067] bg-white/[0.03] px-7 py-6">
      <p className="text-pullquote text-[#F5A3C7] tracking-wide leading-[1.25]">
        “{children}”
      </p>
    </blockquote>
  );
}

export function ArticlePhoto({
  src,
  alt = 'Performance photo',
  caption,
  credit,
  wide = false,
}) {
  return (
    <figure className={`my-10 ${wide ? 'md:-mx-12 lg:-mx-20' : ''}`}>
      <div className="overflow-hidden rounded-2xl border border-white/15 bg-neutral-950">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="w-full h-auto block"
        />
      </div>

      {(caption || credit) && (
        <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-2 px-1 font-inter text-xs sm:text-[13px] text-neutral-400">
          <span>{caption}</span>
          {credit && (
            <span className="font-space text-[11px] uppercase tracking-wider text-white/50">
              Photo: {credit}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}

function getVideoEmbedUrl(url) {
  if (!url) return null;
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  if (ytMatch && ytMatch[1]) {
    return `https://www.youtube.com/embed/${ytMatch[1]}?rel=0`;
  }
  const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch && vimeoMatch[1]) {
    return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
  }
  return null;
}

export function ArticleVideo({
  url,
  title = 'Live performance video',
  caption,
  wide = false,
}) {
  const embedUrl = getVideoEmbedUrl(url);
  const isDirectVideo = url && /\.(mp4|webm|ogg)(\?.*)?$/i.test(url);

  return (
    <figure className={`my-10 ${wide ? 'md:-mx-12 lg:-mx-20' : ''}`}>
      <div className="overflow-hidden rounded-2xl border border-white/15 bg-black">
        <div className="aspect-video w-full">
          {embedUrl ? (
            <iframe
              src={embedUrl}
              title={title}
              className="h-full w-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : isDirectVideo ? (
            <video
              src={url}
              controls
              playsInline
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-sm text-neutral-400">
              Invalid video URL provided
            </div>
          )}
        </div>
      </div>

      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 font-inter text-xs sm:text-[13px] text-neutral-400">
        <span>{caption}</span>
        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-space text-[11px] font-bold uppercase tracking-wider text-[#F5A3C7] hover:text-white transition-colors"
          >
            Watch on YouTube ↗
          </a>
        )}
      </figcaption>
    </figure>
  );
}

// Circular Score Ring (e.g., 8.9 -> 89% filled outline, 11% low opacity)
export function RatingCircle({ score, max = 10, size = 96, strokeWidth = 6 }) {
  const numericScore = Number(score);
  const percentage = Math.min(100, Math.max(0, (numericScore / max) * 100));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div
      className="relative inline-flex shrink-0 items-center justify-center select-none"
      style={{ width: size, height: size }}
      aria-label={`Rating: ${numericScore} out of ${max}`}
    >
      {/* Subtle Holographic CD Ring Accent */}
      <div
        className="absolute inset-2 rounded-full opacity-75"
        style={{
          background:
            'conic-gradient(from 45deg, rgba(124,232,230,0.2), rgba(230,0,103,0.28), rgba(201,223,118,0.2), rgba(245,163,199,0.28))',
        }}
      />
      <div className="absolute inset-4 rounded-full bg-[#120e12]" />

      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="relative z-10 -rotate-90 transform"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="rgba(255, 255, 255, 0.14)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="#E60067"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </svg>

      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center">
        <span className="font-space text-2xl font-bold leading-none tracking-tight text-white">
          {numericScore.toFixed(1)}
        </span>
        <span className="mt-1 font-inter text-[10px] font-medium text-white/50">
          / {max}
        </span>
      </div>
    </div>
  );
}

function getSpotifyEmbedUrl(url) {
  if (!url) return null;
  const match = url.match(
    /open\.spotify\.com\/(?:intl-[a-z]+\/)?(track|album|playlist)\/([a-zA-Z0-9]+)/
  );
  if (match) {
    return `https://open.spotify.com/embed/${match[1]}/${match[2]}?utm_source=generator&theme=0`;
  }
  if (url.includes('open.spotify.com/embed/')) return url;
  return null;
}

export function ArticleSpotify({
  url,
  title = 'Spotify Album Player',
  caption,
  compact = false, // false = full album tracklist (352px), true = single track bar (152px)
  wide = false,
}) {
  const embedUrl = getSpotifyEmbedUrl(url);

  return (
    <figure className={`my-10 ${wide ? 'md:-mx-12 lg:-mx-20' : ''}`}>
      <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#121214] shadow-[0_18px_45px_rgba(0,0,0,0.45)]">
        {embedUrl ? (
          <iframe
            title={title}
            src={embedUrl}
            width="100%"
            height={compact ? '152' : '352'}
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="block w-full"
          />
        ) : (
          <div className="flex h-36 w-full items-center justify-center text-sm text-neutral-400">
            Invalid Spotify URL provided
          </div>
        )}
      </div>

      {(caption || url) && (
        <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 font-inter text-xs sm:text-[13px] text-neutral-400">
          <span>{caption}</span>
          {url && (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-space text-[11px] font-bold uppercase tracking-wider text-[#1DB954] hover:text-white transition-colors"
            >
              Open in Spotify ↗
            </a>
          )}
        </figcaption>
      )}
    </figure>
  );
}

function PlatformIcon({ type }) {
  if (type === 'spotify') {
    return (
      <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
      </svg>
    );
  }

  if (type === 'apple') {
    return (
      <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.67-.81 1.12-1.94 1-3.07-.96.04-2.13.64-2.82 1.45-.61.7-.15 1.85-1.02 2.96 1.07.08 2.17-.53 2.84-1.34z" />
      </svg>
    );
  }

  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <path d="M4 18v-6M9 18V6M14 18v-9M19 18v-4" />
    </svg>
  );
}

export default function ReviewArticleTemplate({
  reviewType = 'album',
  heroImage,
  heroAlt = 'Artist banner',
  subtext,
  articleTitle,
  author,
  authorImage,
  authorBio,
  wrappedPlatform = 'spotify',
  wrappedUrl,
  onRepeatUrl,
  date,
  rating,
  albumInfo,
  liveInfo,
  onNavigateHome,
  onNavigateReviews,
  onNavigateAbout,
  children,
}) {
  const isApple = wrappedPlatform === 'apple';
  const wrappedLabel = isApple ? 'Apple Music Replay' : 'Spotify Wrapped';
  const wrappedHoverStyle = isApple
    ? 'hover:bg-[#FA243C] hover:text-white hover:ring-[#FA243C]'
    : 'hover:bg-[#1DB954] hover:text-neutral-950 hover:ring-[#1DB954]';

  const isLive = reviewType === 'live';
  const hasRating = rating !== undefined && rating !== null;
  const hasDetails = isLive ? Boolean(liveInfo) : Boolean(albumInfo);

  return (
    <div className="min-h-screen bg-[#0f0c10] text-white selection:bg-[#E60067] selection:text-white">
    {/* STICKY UNIFIED EDITORIAL NAVBAR */}
        <Navbar
            activePage="article"
            logoColor="#F5A3C7"
            onNavigateHome={onNavigateHome}
            onNavigateReviews={onNavigateReviews}
            onNavigateAbout={onNavigateAbout}
            showProgress={true}
            sticky={true}
        />
      {/* ARTICLE CONTENT */}
      <main className="max-w-3xl mx-auto px-6 pt-8 pb-24">
        {/* INLINE FULL-FRAME HERO PHOTO (No cropping, no fade overlay) */}
        {heroImage && (
          <figure className="mb-10">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-neutral-950">
              <img
                src={heroImage}
                alt={heroAlt}
                className="w-full h-auto block"
              />
            </div>
          </figure>
        )}

        {/* Article Header Block */}
        <div className="mb-10 pb-8 border-b border-white/15">
          {subtext && (
            <p className="text-subtext text-[#F5A3C7] tracking-[0.14em] mb-3">
              {subtext}
            </p>
          )}

          {articleTitle && (
            <h1 className="text-heading text-[36px] leading-[1.15] md:text-[56px] md:leading-[68px] text-white mb-5">
              {articleTitle}
            </h1>
          )}

          {(author || date) && (
            <div className="flex flex-wrap items-center gap-3 text-neutral-300">
              {author && (
                <span className="text-byline text-white tracking-wider">
                  BY {author}
                </span>
              )}
              {author && date && (
                <span className="text-[#E60067] font-bold">•</span>
              )}
              {date && <span className="text-byline-date">{date}</span>}
            </div>
          )}
        </div>

        {/* CONTEXTUAL REVIEW CARD (ALBUM vs. LIVE) + RATING RING */}
        {(hasDetails || hasRating) && (
          <aside className="mb-12 rounded-2xl border border-white/15 bg-white/[0.03] p-6 sm:p-7">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex-1 min-w-0">
                {isLive && liveInfo ? (
                  <>
                    <span className="font-space text-xs font-bold uppercase tracking-[0.16em] text-[#7CE8E6]">
                      Live Performance
                    </span>
                    <h2 className="font-space text-2xl font-bold text-white mt-1 leading-tight">
                      {liveInfo.tourOrEvent}
                    </h2>

                    {(liveInfo.venue || liveInfo.city || liveInfo.showDate) && (
                      <p className="mt-1.5 font-inter text-sm text-neutral-300">
                        {[liveInfo.venue, liveInfo.city, liveInfo.showDate]
                          .filter(Boolean)
                          .join(' • ')}
                      </p>
                    )}

                    {liveInfo.highlights?.length > 0 && (
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <span className="font-space text-xs font-bold uppercase tracking-wider text-white/60 mr-1">
                          Highlights:
                        </span>
                        {liveInfo.highlights.map((moment) => (
                          <span
                            key={moment}
                            className="rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 font-inter text-xs text-neutral-200"
                          >
                            {moment}
                          </span>
                        ))}
                      </div>
                    )}
                  </>
                ) : !isLive && albumInfo ? (
                  <>
                    <span className="font-space text-xs font-bold uppercase tracking-[0.16em] text-[#7CE8E6]">
                      Album Release
                    </span>
                    <h2 className="font-space text-2xl font-bold text-white mt-1 leading-tight">
                      {albumInfo.album}
                      {albumInfo.year && (
                        <span className="ml-2 font-inter text-sm font-normal text-neutral-400">
                          ({albumInfo.year})
                        </span>
                      )}
                    </h2>

                    {albumInfo.standoutTracks?.length > 0 && (
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <span className="font-space text-xs font-bold uppercase tracking-wider text-white/60 mr-1">
                          Standout Tracks:
                        </span>
                        {albumInfo.standoutTracks.map((track) => (
                          <span
                            key={track}
                            className="rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 font-inter text-xs text-neutral-200"
                          >
                            {track}
                          </span>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <div>
                    <span className="font-space text-xs font-bold uppercase tracking-[0.16em] text-[#7CE8E6]">
                      Verdict
                    </span>
                    <p className="font-space text-xl font-bold text-white mt-1">
                      {isLive ? 'Performance Score' : 'Overall Review Score'}
                    </p>
                  </div>
                )}
              </div>

              {hasRating && (
                <div className="self-start sm:self-center">
                  <RatingCircle score={rating} />
                </div>
              )}
            </div>
          </aside>
        )}

        {/* BODY COPY */}
        <article className="space-y-7 text-neutral-200 text-body leading-[1.8]">
          {children}
        </article>

        {/* AUTHOR BIO CARD */}
        {author && authorBio && (
          <section
            aria-label="About the author"
            className="mt-20 group overflow-hidden rounded-2xl bg-[#E60067] ring-1 ring-white/20"
          >
            <div className="flex flex-col sm:flex-row items-stretch">
              {authorImage && (
                <div className="sm:w-56 md:w-64 shrink-0 overflow-hidden bg-neutral-900">
                  <img
                    src={authorImage}
                    alt={author}
                    className="h-64 sm:h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
              )}

              <div className="flex flex-col justify-center p-7 md:p-9 text-white">
                <span className="font-space text-xs font-bold uppercase tracking-[0.18em] text-white/80 mb-1.5">
                  About the Writer
                </span>

                <h2 className="font-space text-2xl md:text-[30px] font-bold uppercase tracking-tight leading-tight text-white mb-3">
                  {author}
                </h2>

                <p className="font-inter text-[15px] md:text-[16px] leading-relaxed text-white/95 font-normal">
                  {authorBio}
                </p>

                {(wrappedUrl || onRepeatUrl) && (
                  <div className="mt-6 flex flex-wrap gap-3">
                    {wrappedUrl && (
                      <a
                        href={wrappedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 rounded-full bg-neutral-950/85 px-4 py-2 font-space text-xs font-bold uppercase tracking-wider text-white ring-1 ring-white/25 transition-all duration-200 ${wrappedHoverStyle}`}
                      >
                        <PlatformIcon type={isApple ? 'apple' : 'spotify'} />
                        <span>{wrappedLabel}</span>
                        <span aria-hidden="true" className="text-[11px] opacity-75">
                          ↗
                        </span>
                      </a>
                    )}

                    {onRepeatUrl && (
                      <a
                        href={onRepeatUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-neutral-950/85 px-4 py-2 font-space text-xs font-bold uppercase tracking-wider text-white ring-1 ring-white/25 transition-all duration-200 hover:bg-white hover:text-[#E60067] hover:ring-white"
                      >
                        <PlatformIcon type="repeat" />
                        <span>On Repeat</span>
                        <span aria-hidden="true" className="text-[11px] opacity-75">
                          ↗
                        </span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </section>
        )}
      </main>

      {/* UNIFIED FOOTER */}
      <footer className="bg-[#0b090c] border-t border-white/10">
        <div className="max-w-5xl mx-auto px-6 py-12 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-8">
          <button
            type="button"
            onClick={onNavigateHome}
            className="font-logo text-4xl sm:text-5xl text-[#F5A3C7] tracking-tight hover:opacity-90 transition-opacity cursor-pointer"
          >
            Chromesthesia
          </button>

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
              MUSIC REVIEWS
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
  );
}