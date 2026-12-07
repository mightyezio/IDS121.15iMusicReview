import React from 'react';
import Navbar from './Navbar';

function PlatformIcon({ type }) {
  if (type === 'spotify') {
    return (
      <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
      </svg>
    );
  }

  if (type === 'apple') {
    return (
      <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.67-.81 1.12-1.94 1-3.07-.96.04-2.13.64-2.82 1.45-.61.7-.15 1.85-1.02 2.96 1.07.08 2.17-.53 2.84-1.34z" />
      </svg>
    );
  }

  return (
    <svg className="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <path d="M4 18v-6M9 18V6M14 18v-9M19 18v-4" />
    </svg>
  );
}

const MEMBERS = [
  {
    name: 'SHINE CABANTOG',
    role: 'Layout Designer',
    bio: "Shine is a Manila-based multimedia artist who designed the blog's layout. Her current earworms are the Cabaret New Broadway Cast Recording and The Stranger by Billy Joel.",
    image: '/public/assets/3-Member about/[MEMBER] Shine.jpeg',
    theme: 'lime',
    wrappedPlatform: 'spotify',
    wrappedUrl: 'https://open.spotify.com/playlist/37i9dQZEVXgF9GNHZqM6Yq?pi=U7DL3OIeRgG1N',
    onRepeatUrl: 'https://open.spotify.com',
  },
  {
    name: 'LINA SYJUECO',
    role: 'Layout Designer',
    bio: 'Her favorite artists are Justin Bieber and Olivia Rodrigo. And if not listening to music, you can find her asleep.',
    image: '/public/assets/3-Member about/[MEMBER] Lina.HEIC',
    theme: 'pink',
    wrappedPlatform: 'spotify',
    wrappedUrl: 'https://open.spotify.com/playlist/37i9dQZEVXgCrL5DdlfzLO?si=fabd06aa9b254edb',
    onRepeatUrl: 'https://open.spotify.com/playlist/6e6vcA4wtxaD2Wxy7k1OnM?si=XrTJnG5TQRmA8fjlv7XFfg&utm_source=copy-link',
  },
  {
    name: 'CHESCA PONCE',
    role: 'Brand Designer',
    bio: "Chesca has a soundtrack for every season of her life. A writer at practice and at heart, she soaks in the poetry of music. She worked on the blog's branding.",
    image: '/public/assets/3-Member about/[MEMBER] Chesca.jpg',
    theme: 'cyan',
    wrappedPlatform: 'spotify',
    wrappedUrl: 'https://open.spotify.com/playlist/37i9dQZEVXgxIQ48HwZYgY?si=6eZPNlmXRxaetVZx3WQyEg&utm_source=copy-link&spotify-clear-lenses=true&pi=bxtK0nFFTAOp6&sci=spotify%3Acard-config%3A7Z3vYI0JbmU6SE4BLUEJMg',
    onRepeatUrl: 'ttps://open.spotify.com/playlist/1OshY7sB661j0KjG0C9u9l?si=TFb3_mtGT36AEDqBVr0rkw&utm_source=copy-link&sci=spotify%3Acard-config%3A5KfIB4ito3hvteplvxUhsI',
  },
  {
    name: 'JAIME LAYUG',
    role: 'Layout Designer',
    bio: "Jaime is a multi-instrumentalist, which may be a testament to his chronic indecisiveness. His biggest inspirations are Brian May and Stewart Copeland. He worked on the blog's layout.",
    image: '/public/assets/3-Member about/[MEMBER] Jaime.jpg',
    theme: 'lime',
    wrappedPlatform: 'spotify',
    wrappedUrl: 'https://open.spotify.com/playlist/37i9dQZEVXgwl9PxkJemEd?si=Rew2FGP2Q8GEsNWy1KqKnw&utm_source=copy-link&spotify-clear-lenses=true&pi=b4E7qv4oSUCf0',
    onRepeatUrl: 'https://open.spotify.com/playlist/37i9dQZEVXgwl9PxkJemEd?si=Rew2FGP2Q8GEsNWy1KqKnw&utm_source=copy-link&spotify-clear-lenses=true&pi=b4E7qv4oSUCf0',
  },
  {
    name: 'EMMAN LUATON',
    role: 'Web Designer',
    bio: 'Emman is a Math major with a love for the arts. His most-listened songs range from Mariah Carey to Polyphia. He likes to play guitar and sax.',
    image: '/public/assets/3-Member about/[MEMBER] Emman.jpg',
    theme: 'pink',
    wrappedPlatform: 'apple',
    wrappedUrl: 'https://music.apple.com/ph/playlist/well-what-do-i-know/pl.u-V9D7v67ijBbdAeb',
    onRepeatUrl: 'https://music.apple.com/ph/playlist/well-what-do-i-know/pl.u-V9D7v67ijBbdAeb',
  },
  {
    name: 'SAM CO',
    role: 'Composer & Writer',
    bio: 'Sam is a composer with way too many genre-switches. They enjoy musical storytelling and experimentation. Right now, they could be listening to songs ranging from Metallica to Toby Fox.',
    image: '/public/assets/3-Member about/[MEMBER] Sam.PNG',
    theme: 'cyan',
    wrappedPlatform: 'spotify',
    wrappedUrl: 'https://open.spotify.com/playlist/37i9dQZEVXgJtXq5sQJZFG?si=98e0b2a264ba41a6',
    onRepeatUrl: 'https://open.spotify.com',
  },
  {
    name: 'MELISSA MANALOTO',
    role: 'Layout Designer',
    bio: 'As an orchestral violist, Melissa is fond of unconventional instrumentation. She also loves lyrics that transport her to new places.',
    image: '/public/assets/3-Member about/[MEMBER] Melissa.png',
    theme: 'lime',
    wrappedPlatform: 'spotify',
    wrappedUrl: 'https://open.spotify.com/playlist/37i9dQZEVXgJj1tnNrTxsb?si=4512accf2c9549f2',
    onRepeatUrl: 'https://open.spotify.com/playlist/2cXpDmiLJzHusxbdSuF3oB?si=CFTbuPvbRPyoADVox8EgcA&utm_source=copy-link&pi=GdKRLTw2SHqiP',
  },
  {
    name: 'KARL PELAEZ',
    role: 'Layout Designer',
    bio: 'Karl is a big fan of pop music queens, with his favorite artists being Taylor Swift and Olivia Rodrigo. He is fond of music that is catchy but can vividly tell a story through its lyrics.',
    image: '/public/assets/3-Member about/[MEMBER] Karl.JPG',
    theme: 'pink',
    wrappedPlatform: 'apple',
    wrappedUrl: 'https://music.apple.com/ph/playlist/replay-2026/pl.rp-dwRRTQa8p1gy',
    onRepeatUrl: 'https://music.apple.com/ph/playlist/ids-121-15i/pl.u-KVXBk16sZNXrLV3',
  },
  {
    name: 'PAOLO DE LEON',
    role: 'Brand Designer',
    bio: "Paolo worked on Chromesthesia's visual identity and brand system, translating diverse sonic moods into bold editorial graphics.",
    image: '/public/assets/3-Member about/[MEMBER] Paolo de Leon.HEIC',
    theme: 'cyan',
    wrappedPlatform: 'spotify',
    wrappedUrl: 'https://open.spotify.com/playlist/37i9dQZEVXgJnn4ATOtpoy?si=ZyPneLvTTZaiiwCya2xKSA&utm_source=copy-link&spotify-clear-lenses=true&pi=TGmdDH_sS0Ota',
    onRepeatUrl: 'https://open.spotify.com/playlist/37i9dQZEVXgJnn4ATOtpoy?si=ZyPneLvTTZaiiwCya2xKSA&utm_source=copy-link&spotify-clear-lenses=true&pi=TGmdDH_sS0Ota',
  },
];

const THEME_STYLES = {
  lime: {
    card: 'from-[#28311b]/95 via-[#1f2617]/95 to-[#161a12]/95 border-[#C9DF76]/30 hover:border-[#C9DF76]/65',
    name: 'text-[#C9DF76]',
    ring: 'ring-[#C9DF76]/35',
    accentBorder: 'border-[#C9DF76]/45',
  },
  pink: {
    card: 'from-[#361928]/95 via-[#291420]/95 to-[#1b1016]/95 border-[#F5A3C7]/30 hover:border-[#F5A3C7]/65',
    name: 'text-[#F5A3C7]',
    ring: 'ring-[#F5A3C7]/35',
    accentBorder: 'border-[#F5A3C7]/45',
  },
  cyan: {
    card: 'from-[#182f35]/95 via-[#14252a]/95 to-[#101a1e]/95 border-[#7CE8E6]/30 hover:border-[#7CE8E6]/65',
    name: 'text-[#7CE8E6]',
    ring: 'ring-[#7CE8E6]/35',
    accentBorder: 'border-[#7CE8E6]/45',
  },
};

export default function AboutUsPage({
  reviews = [],
  onSelectReview,
  onNavigateHome,
  onNavigateReviews,
  onNavigateAbout,
}) {
  return (
    <div
      id="top"
      className="relative min-h-screen overflow-x-hidden bg-[#121214] text-white selection:bg-[#E60067] selection:text-white"
    >
      {/* Subtle Background Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#131316] via-[#1c151c] to-[#121619]" />
        <div className="absolute -left-32 top-[25%] h-[420px] w-[420px] rounded-full bg-[#C9DF76]/[0.06] blur-[120px]" />
        <div className="absolute -right-32 top-[55%] h-[460px] w-[460px] rounded-full bg-[#E60067]/[0.08] blur-[130px]" />
        <div className="absolute left-1/4 top-[80%] h-[420px] w-[420px] rounded-full bg-[#7CE8E6]/[0.06] blur-[120px]" />
      </div>

      <div className="relative z-10">
        {/* UNIFIED NAVBAR (Silver-White Chromesthesia Wordmark from About Us Peg) */}
        <Navbar
          activePage="about"
          logoColor="#D8D8DC"
          onNavigateHome={onNavigateHome}
          onNavigateReviews={onNavigateReviews}
          onNavigateAbout={onNavigateAbout}
        />

        {/* PAGE HEADER */}
        <header className="max-w-3xl mx-auto px-6 pt-10 pb-8 text-center">
          <h1 className="font-space text-4xl sm:text-5xl md:text-[54px] font-bold tracking-tight text-white">
            About Our Members
          </h1>
          <p className="mt-3 font-inter text-sm sm:text-base text-neutral-300 max-w-xl mx-auto">
            Nine minds and colors behind Chromesthesia—explore each member's
            musical palette, top songs, and current rotation.
          </p>
        </header>

        {/* ALTERNATING 9-MEMBER SPOTLIGHT CARDS */}
        <main className="max-w-4xl mx-auto px-6 pt-4 pb-24 flex flex-col gap-7 sm:gap-8">
          {MEMBERS.map((member, index) => {
            const isFlipped = index % 2 === 1; // Alternates left/right photo like Figma peg
            const style = THEME_STYLES[member.theme] || THEME_STYLES.pink;
            const isApple = member.wrappedPlatform === 'apple';
            const wrappedLabel = isApple ? 'Apple Music Replay' : 'Spotify Wrapped';
            const wrappedHover = isApple
              ? 'hover:bg-[#FA243C] hover:text-white hover:border-[#FA243C]'
              : 'hover:bg-[#1DB954] hover:text-neutral-950 hover:border-[#1DB954]';

            // Match member to their review if available
            const memberReview = reviews.find((r) => {
            const author = r.author.toLowerCase();
            const memberName = member.name.toLowerCase();
            return (
              author === memberName ||
              (memberName === 'sam co' && author === 'samantha nicole m. co')
            );
          });

            return (
              <article
                key={member.name}
                className={`group relative overflow-hidden rounded-[24px] border bg-gradient-to-br ${style.card} p-6 sm:p-7 shadow-[0_18px_45px_rgba(0,0,0,0.45)] transition-all duration-300`}
              >
                <div
                  className={`flex flex-col ${
                    isFlipped ? 'sm:flex-row-reverse' : 'sm:flex-row'
                  } items-center gap-6 sm:gap-8`}
                >
                  {/* Square Portrait Photo */}
                  <div
                    className={`relative h-44 w-44 sm:h-48 sm:w-48 shrink-0 overflow-hidden rounded-2xl bg-neutral-900 ring-1 ${style.ring}`}
                  >
                    <img
                      src={member.image}
                      alt={member.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>

                  {/* Member Bio & Streaming Buttons */}
                  <div
                    className={`flex-1 min-w-0 text-center ${
                      isFlipped ? 'sm:text-right' : 'sm:text-left'
                    }`}
                  >
                    <h2
                      className={`font-space text-xl sm:text-2xl font-bold uppercase tracking-wide ${style.name}`}
                    >
                      {member.name}
                    </h2>

                    <p className="mt-0.5 font-inter text-sm italic text-white/80">
                      {member.role}
                    </p>

                    <p className="mt-3 font-inter text-sm sm:text-[15px] leading-relaxed text-neutral-200">
                      {member.bio}
                    </p>

                    {/* Spotify Wrapped / Apple Music Replay + On Repeat Buttons */}
                    <div
                      className={`mt-5 flex flex-wrap items-center justify-center ${
                        isFlipped ? 'sm:justify-end' : 'sm:justify-start'
                      } gap-2.5`}
                    >
                      {member.wrappedUrl && (
                        <a
                          href={member.wrappedUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-2 rounded-full border ${style.accentBorder} bg-neutral-950/85 px-4 py-1.5 font-space text-[11px] font-bold uppercase tracking-wider text-white transition-all duration-200 ${wrappedHover}`}
                        >
                          <PlatformIcon type={isApple ? 'apple' : 'spotify'} />
                          <span>{wrappedLabel}</span>
                          <span aria-hidden="true" className="text-[10px] opacity-75">
                            ↗
                          </span>
                        </a>
                      )}

                      {member.onRepeatUrl && (
                        <a
                          href={member.onRepeatUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-neutral-950/85 px-4 py-1.5 font-space text-[11px] font-bold uppercase tracking-wider text-white transition-all duration-200 hover:bg-white hover:text-neutral-950 hover:border-white"
                        >
                          <PlatformIcon type="repeat" />
                          <span>On Repeat</span>
                          <span aria-hidden="true" className="text-[10px] opacity-75">
                            ↗
                          </span>
                        </a>
                      )}

                      {memberReview && onSelectReview && (
                        <button
                          type="button"
                          onClick={() => onSelectReview(memberReview.id)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 font-space text-[11px] font-bold uppercase tracking-wider text-white/90 hover:bg-[#E60067] hover:border-[#E60067] hover:text-white transition-all cursor-pointer"
                        >
                          <span>Read Review</span>
                          <span>↗</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </main>

        {/* EDITORIAL FOOTER */}
        <footer className="bg-[#0e0e10] border-t border-white/10">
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
                (NINE MINDS & COLORS // ABOUT US)
              </p>
            </div>

            <div className="flex flex-col gap-3 text-nav text-xs tracking-[0.16em] text-neutral-300">
              <a href="#top" className="text-[#F5A3C7]">
                ABOUT US
              </a>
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
    </div>
  );
}