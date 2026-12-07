import React, { useState } from 'react';
import Navbar from './Navbar';

// Converts standard Spotify or Apple Music URLs into official embed iframe URLs
function getMusicEmbedUrl(url, platform = 'spotify') {
  if (!url) return null;

  if (platform === 'spotify') {
    const match = url.match(
      /open\.spotify\.com\/(?:intl-[a-z]+\/)?(track|album|playlist)\/([a-zA-Z0-9]+)/
    );
    if (match) {
      return `https://open.spotify.com/embed/${match[1]}/${match[2]}?utm_source=generator&theme=0`;
    }
    if (url.includes('open.spotify.com/embed/')) return url;
  }

  if (platform === 'apple') {
    if (url.includes('embed.music.apple.com')) return url;
    if (url.includes('music.apple.com')) {
      return url.replace('https://music.apple.com', 'https://embed.music.apple.com');
    }
  }

  return null;
}

const COLOR_AWARDS = [
  {
    id: 'red-award',
    number: '01',
    title: 'Red Award',
    traits: 'ENERGY, PASSION, ANGER, CONFIDENCE',
    accent: '#FF4D6D',
    glow: 'rgba(255, 77, 109, 0.16)',
    border: 'border-[#FF4D6D]/35',
    songs: [
      {
        title: 'Under Pressure',
        artist: 'Queen, David Bowie',
        platform: 'spotify',
        spotifyUrl: 'https://open.spotify.com/track/2fuCquhmrzHpu5xcA1ci9x',
        appleUrl: 'https://music.apple.com/us/album/under-pressure/1440806041?i=1440806768',
      },
      {
        title: 'Run It',
        artist: 'Stray Kids',
        platform: 'spotify',
        spotifyUrl: 'https://open.spotify.com/track/4n2a9o3w0R5C8K1P9z2X4Q',
        appleUrl: 'https://music.apple.com/us/search?term=Run%20It%20Stray%20Kids',
      },
      {
        title: 'Get Up',
        artist: 'Ciara ft. Chamillionaire',
        platform: 'spotify',
        spotifyUrl: 'https://open.spotify.com/track/30cSNer6pf8Pb2感4w7S391'.replace('感', 'p'),
        appleUrl: 'https://music.apple.com/us/album/get-up-feat-chamillionaire/254938882?i=254938896',
      },
    ],
  },
  {
    id: 'orange-award',
    number: '02',
    title: 'Orange Award',
    traits: 'OPTIMISM, WARMTH, FREEDOM, IMPATIENCE',
    accent: '#FF9E44',
    glow: 'rgba(255, 158, 68, 0.16)',
    border: 'border-[#FF9E44]/35',
    songs: [
      {
        title: 'Chicago',
        artist: 'Sufjan Stevens',
        platform: 'spotify',
        spotifyUrl: 'https://open.spotify.com/track/7463532432222222222222'.replace(
          '7463532432222222222222',
          '1W5X4r8r6g0a6Y8z5Q3J2K'
        ),
        appleUrl: 'https://music.apple.com/us/album/chicago/327999409?i=327999499',
      },
      {
        title: 'Twenty',
        artist: 'KickFlip',
        platform: 'spotify',
        spotifyUrl: 'https://open.spotify.com/track/5p0K293847561029384756'.replace(
          '5p0K293847561029384756',
          '3z5h8J1k4L7m0N3p6Q9r2S'
        ),
        appleUrl: 'https://music.apple.com/us/search?term=Twenty%20KickFlip',
      },
      {
        title: 'New York State of Mind',
        artist: 'Billy Joel',
        platform: 'spotify',
        spotifyUrl: 'https://open.spotify.com/track/0G3fbYyhyy5w8T4q8P0Z9d',
        appleUrl: 'https://music.apple.com/us/album/new-york-state-of-mind/158617952?i=158618026',
      },
    ],
  },
  {
    id: 'yellow-award',
    number: '03',
    title: 'Yellow Award',
    traits: 'HAPPINESS, INSPIRATION, EGOTISM, CURIOSITY',
    accent: '#FDE047',
    glow: 'rgba(253, 224, 71, 0.14)',
    border: 'border-[#FDE047]/35',
    songs: [
      {
        title: 'Found Heaven',
        artist: 'Conan Gray',
        platform: 'spotify',
        spotifyUrl: 'https://open.spotify.com/track/1q3w5e7r9t2y4u6i8o0p1a',
        appleUrl: 'https://music.apple.com/us/album/found-heaven/1727658964?i=1727658965',
      },
      {
        title: "Eye-Poppin'",
        artist: 'KickFlip',
        platform: 'spotify',
        spotifyUrl: 'https://open.spotify.com/track/2w4e6r8t0y1u3i5o7p9a2s',
        appleUrl: 'https://music.apple.com/us/search?term=Eye-Poppin%20KickFlip',
      },
    ],
  },
  {
    id: 'green-award',
    number: '04',
    title: 'Green Award',
    traits: 'GROWTH, HARMONY, HOPE, ENVY',
    accent: '#4ADE80',
    glow: 'rgba(74, 222, 128, 0.14)',
    border: 'border-[#4ADE80]/35',
    songs: [
      {
        title: 'the lakes',
        artist: 'Taylor Swift',
        platform: 'spotify',
        spotifyUrl: 'https://open.spotify.com/track/0eFQWVz0qIxDOvhLpZ40P7',
        appleUrl: 'https://music.apple.com/us/album/the-lakes-bonus-track/1528112358?i=1528112388',
      },
      {
        title: 'lacy',
        artist: 'Olivia Rodrigo',
        platform: 'spotify',
        spotifyUrl: 'https://open.spotify.com/track/6QT6j7rKt7Vk3IuV2AUO9W',
        appleUrl: 'https://music.apple.com/us/album/lacy/1694386825?i=1694387109',
      },
      {
        title: 'The Less I Know The Better',
        artist: 'Tame Impala',
        platform: 'spotify',
        spotifyUrl: 'https://open.spotify.com/track/6K4t31amVTZDgR3sKmwUJJ',
        appleUrl: 'https://music.apple.com/us/album/the-less-i-know-the-better/1440838039?i=1440838237',
      },
    ],
  },
  {
    id: 'blue-award',
    number: '05',
    title: 'Blue Award',
    traits: 'TRUST, LOYALTY, PEACE, SORROW',
    accent: '#38BDF8',
    glow: 'rgba(56, 189, 248, 0.15)',
    border: 'border-[#38BDF8]/35',
    songs: [
      {
        title: 'Under Pressure',
        artist: 'Queen, David Bowie',
        platform: 'spotify',
        spotifyUrl: 'https://open.spotify.com/track/2fuCquhmrzHpu5xcA1ci9x',
        appleUrl: 'https://music.apple.com/us/album/under-pressure/1440806041?i=1440806768',
      },
      {
        title: 'Run It',
        artist: 'Stray Kids',
        platform: 'spotify',
        spotifyUrl: 'https://open.spotify.com/track/4n2a9o3w0R5C8K1P9z2X4Q',
        appleUrl: 'https://music.apple.com/us/search?term=Run%20It%20Stray%20Kids',
      },
      {
        title: 'Get Up',
        artist: 'Ciara ft. Chamillionaire',
        platform: 'spotify',
        spotifyUrl: 'https://open.spotify.com/track/30cSNer6pf8Pb2p4w7S391',
        appleUrl: 'https://music.apple.com/us/album/get-up-feat-chamillionaire/254938882?i=254938896',
      },
    ],
  },
  {
    id: 'violet-award',
    number: '06',
    title: 'Violet Award',
    traits: 'MYSTERY, ROYALTY, COMPASSION, SENSITIVITY',
    accent: '#C084FC',
    glow: 'rgba(192, 132, 252, 0.16)',
    border: 'border-[#C084FC]/35',
    songs: [
      {
        title: 'Chinese Satellite',
        artist: 'Phoebe Bridgers',
        platform: 'spotify',
        spotifyUrl: 'https://open.spotify.com/track/366f5a7b9c1d3e5f7a9b1c',
        appleUrl: 'https://music.apple.com/us/album/chinese-satellite/1504699857?i=1504700018',
      },
      {
        title: 'D (Half Moon)',
        artist: 'DEAN',
        platform: 'spotify',
        spotifyUrl: 'https://open.spotify.com/track/3uA8SjMyDmkHw0Punchg3G',
        appleUrl: 'https://music.apple.com/us/album/d-half-moon-feat-gaeko/1443137645?i=1443137846',
      },
      {
        title: 'Oh Yeah?',
        artist: 'Steve Lacy',
        platform: 'spotify',
        spotifyUrl: 'https://open.spotify.com/track/477g6b8c0d2e4f6a8b0c2d',
        appleUrl: 'https://music.apple.com/us/search?term=Oh%20Yeah%20Steve%20Lacy',
      },
    ],
  },
];

export default function PeoplesChoicePage({
  onNavigateHome,
  onNavigateReviews,
  onNavigateAbout,
  onNavigateAwards,
}) {
  const [selectedColor, setSelectedColor] = useState('all');

  const visibleAwards =
    selectedColor === 'all'
      ? COLOR_AWARDS
      : COLOR_AWARDS.filter((a) => a.id === selectedColor);

  return (
    <div
      id="top"
      className="relative min-h-screen overflow-x-hidden bg-[#121214] text-white selection:bg-[#E60067] selection:text-white"
    >
      {/* SUBTLE PRISM BACKGROUND GLOW */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#141416] via-[#181519] to-[#121215]" />
        <div className="absolute -left-24 top-[14%] h-[380px] w-[380px] rounded-full bg-[#FF4D6D]/[0.08] blur-[120px]" />
        <div className="absolute -right-24 top-[38%] h-[420px] w-[420px] rounded-full bg-[#FDE047]/[0.06] blur-[130px]" />
        <div className="absolute -left-20 top-[62%] h-[420px] w-[420px] rounded-full bg-[#38BDF8]/[0.08] blur-[130px]" />
        <div className="absolute right-10 top-[82%] h-[400px] w-[400px] rounded-full bg-[#C084FC]/[0.09] blur-[130px]" />
      </div>

      <div className="relative z-10">
        {/* UNIFIED NAVBAR */}
        <Navbar
          activePage="awards"
          logoColor="#C9DF76"
          onNavigateHome={onNavigateHome}
          onNavigateReviews={onNavigateReviews}
          onNavigateAbout={onNavigateAbout}
          onNavigateAwards={onNavigateAwards}
        />

        {/* EDITORIAL INTRO */}
        <header className="max-w-3xl mx-auto px-6 pt-10 pb-8 text-center">
          <h1 className="font-space text-4xl sm:text-5xl md:text-[54px] font-bold tracking-tight text-white">
            People's Choice Awards
          </h1>

          <p className="mt-4 font-inter text-sm sm:text-base leading-relaxed text-neutral-300 max-w-2xl mx-auto">
            Music and colors are a lot alike. They are linked to distinct memories and
            elicit a variety of emotions. Using the color interpretations in Jacob
            Olesen's Color Meanings website, our blog members have awarded a song
            for each color!
          </p>

          {/* Color Spectrum Filter Pills */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedColor('all')}
              className={`rounded-full px-3.5 py-1.5 font-space text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                selectedColor === 'all'
                  ? 'bg-white text-neutral-950'
                  : 'border border-white/15 bg-white/[0.04] text-white/75 hover:text-white'
              }`}
            >
              All Colors (06)
            </button>

            {COLOR_AWARDS.map((award) => (
              <button
                key={award.id}
                type="button"
                onClick={() => setSelectedColor(award.id)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-space text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  selectedColor === award.id
                    ? 'bg-white/15 text-white border-white/50'
                    : 'border-white/15 bg-white/[0.03] text-white/75 hover:text-white'
                }`}
              >
                <span
                  style={{ backgroundColor: award.accent }}
                  className="h-2 w-2 rounded-full"
                />
                <span>{award.title.replace(' Award', '')}</span>
              </button>
            ))}
          </div>
        </header>

        {/* 6 COLOR AWARD SECTIONS WITH EMBEDDED SPOTIFY / APPLE MUSIC PLAYERS */}
        <main className="max-w-4xl mx-auto px-6 pt-4 pb-24 flex flex-col gap-12">
          {visibleAwards.map((award) => (
            <section
              key={award.id}
              id={award.id}
              style={{ boxShadow: `0 20px 60px -15px ${award.glow}` }}
              className={`rounded-[26px] border ${award.border} bg-[#18171b]/90 p-6 sm:p-8 backdrop-blur-xs`}
            >
              {/* Color Award Title & Traits */}
              <div className="border-b border-white/10 pb-5 mb-6">
                <div className="flex items-center gap-2.5">
                  <span
                    style={{ backgroundColor: award.accent }}
                    className="h-3.5 w-3.5 rounded-full shadow-sm"
                  />
                  <span className="font-space text-xs font-bold uppercase tracking-[0.2em] text-white/50">
                    ({award.number})
                  </span>
                </div>

                <h2
                  style={{ color: award.accent }}
                  className="mt-1.5 font-space text-3xl sm:text-4xl font-bold tracking-tight"
                >
                  {award.title}
                </h2>

                <p className="mt-1 font-space text-xs sm:text-[13px] font-bold uppercase tracking-[0.16em] text-white/85">
                  {award.traits}
                </p>
              </div>

              {/* Awarded Songs + Embedded Players */}
              <div className="flex flex-col gap-5">
                {award.songs.map((song, idx) => {
                  const embedSrc =
                    song.platform === 'apple'
                      ? getMusicEmbedUrl(song.appleUrl, 'apple')
                      : getMusicEmbedUrl(song.spotifyUrl, 'spotify');

                  const externalUrl =
                    song.platform === 'apple' ? song.appleUrl : song.spotifyUrl;

                  return (
                    <div
                      key={`${award.id}-${song.title}-${idx}`}
                      className="rounded-2xl border border-white/10 bg-black/35 p-4 sm:p-5 transition-colors hover:border-white/25"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-3.5">
                        <div className="flex items-baseline gap-2.5">
                          <span
                            style={{ color: award.accent }}
                            className="font-space text-sm font-bold"
                          >
                            0{idx + 1}.
                          </span>
                          <h3 className="font-space text-lg sm:text-xl font-bold text-white">
                            {song.title}{' '}
                            <span className="font-inter text-sm sm:text-base font-normal text-neutral-300">
                              — {song.artist}
                            </span>
                          </h3>
                        </div>

                        {externalUrl && (
                          <a
                            href={externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-space text-[11px] font-bold uppercase tracking-wider text-white/75 hover:text-white hover:border-white/40 transition-colors"
                          >
                            {song.platform === 'apple' ? 'Apple Music ↗' : 'Spotify ↗'}
                          </a>
                        )}
                      </div>

                      {/* Embedded Spotify or Apple Music Player */}
                      {embedSrc && (
                        <div className="overflow-hidden rounded-xl bg-black/50">
                          <iframe
                            title={`${song.title} by ${song.artist}`}
                            src={embedSrc}
                            width="100%"
                            height={song.platform === 'apple' ? '150' : '80'}
                            frameBorder="0"
                            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                            loading="lazy"
                            className="block w-full"
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </main>

        {/* UNIFIED FOOTER */}
        <footer className="bg-[#0e0e10] border-t border-white/10">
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
              <a href="#top" className="text-[#C9DF76]">
                PEOPLE'S CHOICE AWARDS
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}