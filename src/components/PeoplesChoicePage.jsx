import React, { useState } from 'react';
import Navbar from './Navbar';

// Converts standard Spotify or Apple Music URLs into official embed iframe URLs
function getMusicEmbedUrl(url, platform = 'spotify') {
  if (!url) return null;

  if (platform === 'spotify') {
    const match = url.match(
      /open\.spotify\.com\/(?:intl-[a-z]+\/)?(track|album|playlist)\/([a-zA-Z0-9]{22})/
    );
    if (match) {
      return `https://open.spotify.com/embed/${match[1]}/${match[2]}?utm_source=generator&theme=0`;
    }
    if (url.includes('open.spotify.com/embed/')) return url;
  }

  if (platform === 'apple') {
    if (url.includes('embed.music.apple.com')) return url;
    if (url.includes('music.apple.com') && !url.includes('/search?')) {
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
    traits: 'Energy, passion, anger, confidence',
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
        platform: 'apple',
        spotifyUrl: 'https://open.spotify.com/search/Run%20It%20Stray%20Kids',
        appleUrl: 'https://music.apple.com/us/search?term=Run%20It%20Stray%20Kids',
      },
      {
        title: 'Get Up',
        artist: 'Ciara ft. Chamillionaire',
        platform: 'apple',
        spotifyUrl: 'https://open.spotify.com/search/Get%20Up%20Ciara%20Chamillionaire',
        appleUrl: 'https://music.apple.com/us/album/get-up-feat-chamillionaire/254938882?i=254938896',
      },
    ],
  },
  {
    id: 'orange-award',
    number: '02',
    title: 'Orange Award',
    traits: 'Optimism, warmth, freedom, impatience',
    songs: [
      {
        title: 'Chicago',
        artist: 'Sufjan Stevens',
        platform: 'apple',
        spotifyUrl: 'https://open.spotify.com/search/Chicago%20Sufjan%20Stevens',
        appleUrl: 'https://music.apple.com/us/album/chicago/327999409?i=327999499',
      },
      {
        title: 'Twenty',
        artist: 'KickFlip',
        platform: 'apple',
        spotifyUrl: 'https://open.spotify.com/search/Twenty%20KickFlip',
        appleUrl: 'https://music.apple.com/us/search?term=Twenty%20KickFlip',
      },
      {
        title: 'New York State of Mind',
        artist: 'Billy Joel',
        platform: 'apple',
        spotifyUrl: 'https://open.spotify.com/search/New%20York%20State%20of%20Mind%20Billy%20Joel',
        appleUrl: 'https://music.apple.com/us/album/new-york-state-of-mind/158617952?i=158618026',
      },
    ],
  },
  {
    id: 'yellow-award',
    number: '03',
    title: 'Yellow Award',
    traits: 'Happiness, inspiration, egotism, curiosity',
    songs: [
      {
        title: 'Found Heaven',
        artist: 'Conan Gray',
        platform: 'apple',
        spotifyUrl: 'https://open.spotify.com/search/Found%20Heaven%20Conan%20Gray',
        appleUrl: 'https://music.apple.com/us/album/found-heaven/1727658964?i=1727658965',
      },
      {
        title: "Eye-Poppin'",
        artist: 'KickFlip',
        platform: 'apple',
        spotifyUrl: 'https://open.spotify.com/search/Eye-Poppin%20KickFlip',
        appleUrl: 'https://music.apple.com/us/search?term=Eye-Poppin%20KickFlip',
      },
    ],
  },
  {
    id: 'green-award',
    number: '04',
    title: 'Green Award',
    traits: 'Growth, harmony, hope, envy',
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
    traits: 'Trust, loyalty, peace, sorrow',
    songs: [
      {
        title: 'Above the Chinese Restaurant',
        artist: 'Laufey',
        platform: 'apple',
        spotifyUrl: 'https://open.spotify.com/search/Above%20the%20Chinese%20Restaurant%20Laufey',
        appleUrl: 'https://music.apple.com/us/search?term=Above%20the%20Chinese%20Restaurant%20Laufey',
      },
      {
        title: 'Let Me Love My Youth',
        artist: 'HANRORO',
        platform: 'apple',
        spotifyUrl: 'https://open.spotify.com/search/Let%20Me%20Love%20My%20Youth%20HANRORO',
        appleUrl: 'https://music.apple.com/us/search?term=Let%20Me%20Love%20My%20Youth%20HANRORO',
      },
      {
        title: 'Vincent',
        artist: 'Don McLean',
        platform: 'apple',
        spotifyUrl: 'https://open.spotify.com/search/Vincent%20Don%20McLean',
        appleUrl: 'https://music.apple.com/us/album/vincent/1440857781?i=1440858012',
      },
    ],
  },
  {
    id: 'violet-award',
    number: '06',
    title: 'Violet Award',
    traits: 'Mystery, royalty, compassion, sensitivity',
    songs: [
      {
        title: 'Chinese Satellite',
        artist: 'Phoebe Bridgers',
        platform: 'apple',
        spotifyUrl: 'https://open.spotify.com/search/Chinese%20Satellite%20Phoebe%20Bridgers',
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
        platform: 'apple',
        spotifyUrl: 'https://open.spotify.com/search/Oh%20Yeah%20Steve%20Lacy',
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
            Our Choice Awards
          </h1>

          <p className="mt-4 font-inter text-sm sm:text-base leading-relaxed text-neutral-300 max-w-2xl mx-auto">
            Music and colors are a lot alike. They are linked to distinct memories and
            elicit a variety of emotions. Using the color interpretations in Jacob
            Olesen’s Color Meanings website, our blog members have awarded a song
            for each color!
          </p>

          {/* Neutral Monochrome Filter Pills */}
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
              All Awards (06)
            </button>

            {COLOR_AWARDS.map((award) => (
              <button
                key={award.id}
                type="button"
                onClick={() => setSelectedColor(award.id)}
                className={`rounded-full border px-3.5 py-1.5 font-space text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  selectedColor === award.id
                    ? 'bg-white text-neutral-950 border-white'
                    : 'border-white/15 bg-white/[0.03] text-white/75 hover:text-white hover:border-white/35'
                }`}
              >
                {award.title.replace(' Award', '')}
              </button>
            ))}
          </div>
        </header>

        {/* 6 AWARD SECTIONS — MONOCHROME EDITORIAL CARD STYLING */}
        <main className="max-w-4xl mx-auto px-6 pt-4 pb-24 flex flex-col gap-10">
          {visibleAwards.map((award) => (
            <section
              key={award.id}
              id={award.id}
              className="rounded-[26px] border border-white/12 bg-[#18171b]/95 p-6 sm:p-8"
            >
              <div className="border-b border-white/10 pb-5 mb-6">
                <span className="font-space text-xs font-bold uppercase tracking-[0.2em] text-neutral-400">
                  ({award.number})
                </span>

                <h2 className="mt-1 font-space text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  {award.title}
                </h2>

                <p className="mt-1.5 font-inter text-base sm:text-lg font-bold text-neutral-200">
                  {award.traits}
                </p>
              </div>

              {/* Awarded Songs + Embedded Players / Action Links */}
              <div className="flex flex-col gap-4">
                {award.songs.map((song, idx) => {
                  const embedSrc =
                    song.platform === 'apple'
                      ? getMusicEmbedUrl(song.appleUrl, 'apple')
                      : getMusicEmbedUrl(song.spotifyUrl, 'spotify');

                  return (
                    <div
                      key={`${award.id}-${song.title}-${idx}`}
                      className="rounded-2xl border border-white/10 bg-black/35 p-4 sm:p-5 transition-colors hover:border-white/25"
                    >
                      <div
                        className={`flex flex-wrap items-center justify-between gap-3 ${
                          embedSrc ? 'mb-3.5' : ''
                        }`}
                      >
                        <h3 className="font-inter text-sm sm:text-base font-medium text-white">
                          <span className="text-neutral-400 mr-2">
                            {idx + 1}.
                          </span>
                          {song.title}{' '}
                          <span className="text-neutral-400">
                            - {song.artist}
                          </span>
                        </h3>

                        <div className="flex items-center gap-2">
                          {song.spotifyUrl && (
                            <a
                              href={song.spotifyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-space text-[11px] font-bold uppercase tracking-wider text-white/75 hover:text-white hover:border-white/40 transition-colors"
                            >
                              Spotify ↗
                            </a>
                          )}
                          {song.appleUrl && (
                            <a
                              href={song.appleUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-space text-[11px] font-bold uppercase tracking-wider text-white/75 hover:text-white hover:border-white/40 transition-colors"
                            >
                              Apple Music ↗
                            </a>
                          )}
                        </div>
                      </div>

                      {/* Embedded Spotify or Apple Music Player (only renders when a direct track URL is present) */}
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
                OUR CHOICE AWARDS
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}