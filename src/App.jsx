import React, { useState, useEffect } from 'react';
import HomePage from './components/HomePage';
import MusicReviewsPage from './components/MusicReviewsPage';
import AboutUsPage from './components/AboutUsPage';
import PeoplesChoicePage from './components/PeoplesChoicePage';
import ReviewArticleTemplate, {
  ArticleSection,
  ArticlePhoto,
  ArticleVideo,
  ArticleSpotify,
  PullQuote,
} from './components/ReviewArticleTemplate';

const REVIEWS = [
  {
    id: 'review-01',
    orbColor: '#7CE8E6',
    ringColor: '#F5A3C7',
    artist: 'Tame Impala',
    genre: 'Psychedelic Pop',
    reviewType: 'album',
    heroImage: '/assets/2-Reviews/[REVIEW] Currents_1.png',
    subtext: 'ALBUM REVIEW • PSYCHEDELIC POP',
    articleTitle:
      "Caught in the Current: Reflecting on Tame Impala's 2015 Masterpiece",
    author: 'Shine Cabantog',
    authorImage: '/assets/3-Member about/[MEMBER] Shine.jpeg',
    authorBio:
      "Shine is a Manila-based multimedia artist who designed the blog's layout. Her current earworms are the Cabaret New Broadway Cast Recording and The Stranger by Billy Joel.",
    wrappedPlatform: 'spotify',
    wrappedUrl: 'https://open.spotify.com',
    onRepeatUrl: 'https://open.spotify.com',
    date: 'December 5, 2026',
    rating: 8.0,
    albumInfo: {
      album: 'Currents',
      year: '2015',
      standoutTracks: [
        'Let It Happen',
        'The Less I Know The Better',
        'Eventually',
        "Yes I'm Changing",
        'New Person, Same Old Mistakes',
      ],
    },
    content: (
      <>
        <p>
          It's five in the afternoon and the sun is beginning to set,
          painting the sky with beautiful shades of orange and gold as you drive
          back to your hometown with your windows rolled down and music blasting
          through your speakers. There is nowhere in particular you need to be,
          no one sitting in the passenger seat. Just you, the open road, and{' '}
          <em>Currents</em>. You hum along to every song, watching the familiar
          landscapes pass you by and taking in the sights you haven't seen
          in years. The roads are still the same, and so too are the old shops
          you frequented, but somewhere along the way, you realize that not
          everything has stayed quite as you remember it. And neither have you.
          For an album so preoccupied with the passage of time, growing pains,
          and the strangeness of outgrowing the things you once loved,{' '}
          <em>Currents</em> makes for a fitting soundtrack to the journey home.
        </p>

        <p>
          <em>Currents</em> was the third studio album released on July 17, 2015
          by Australian psychedelic musician Tame Impala. Written, recorded, and
          produced by Kevin Parker, the 13-track record marks a departure from
          the guitar-heavy psychedelic rock sound of its predecessors,{' '}
          <em>Innerspeaker</em> (2010) and <em>Lonerism</em> (2012). In its
          place is a synth-driven sound that draws from psychedelic pop, disco,
          electronic music, and R&B. Across its 51-minute runtime, Parker
          explores various themes of heartbreak, self-reflection, personal
          growth, and the inevitability of change through its tracks.
        </p>

        <ArticlePhoto
          src="/assets/2-Reviews/[REVIEW] Currents_1.png"
          alt="Tame Impala performing live"
          caption="Tame Impala performing live."
          credit="Image from Rolling Stone"
          wide={true}
        />

        <p>
          I stumbled upon <em>Currents</em> almost entirely by chance, and it
          quickly became one of those albums I could listen to from beginning to
          end without feeling the need to skip a single track. "Let It
          Happen" immediately pulled me into a hypnotic trance with its
          swirling synthesizers, steady percussion, and layered vocals.
          It's almost addictive. Running for nearly 8 minutes, the song
          takes its time building momentum and establishing the atmosphere of
          the rest of the album. Furthermore, each track has its own distinct
          character, yet none feels out of place. When one track winds down,
          another picks up where it left off—marking a transition where melodies
          and instrumentals blend seamlessly together. The result is very much an
          album that feels less like a collection of individual songs and more
          like a continuous journey, with each track contributing to a larger,
          cohesive narrative.
        </p>

        <p>
          Like currents in a body of water, narratives are rarely linear. They
          ebb and flow, carrying us through many different emotions and stages
          of life. "The Less I Know The Better," for example, recounts
          the frustration of watching an unrequited love pursue another person
          instead. Yet its upbeat melodies and bassline stand in stark contrast
          to its bitter subject matter, as if to disguise resentment beneath its
          danceable production. This emotional conflict takes a different shape
          in "Eventually," where Parker acknowledges the inevitability
          of a relationship coming to an end, even if doing so means hurting
          someone he still cares about. Meanwhile, "Yes I'm
          Changing" acts as a more contemplative (and proclamatory)
          perspective on personal growth.
        </p>

        <p>
          At the same time, the emotions explored in these songs are not
          necessarily confined to the circumstances that Parker draws from when
          writing them. As listeners, we bring our own memories, perspectives,
          and understandings of the world into our encounters with music,
          allowing its meanings to extend beyond those initially presented by
          the artist. This exchange between the artist's perspective and
          the listener's own is captured by Gadamer's concept of the
          Fusion of Horizons. In my own encounter with the album,{' '}
          <em>Currents</em> brought to mind experiences that extended beyond
          romantic relationships, from outgrowing friendships and leaving home
          to coming to terms with growing up. For instance, Parker's
          struggle with the contradictions of change in "New Person, Same
          Old Mistakes" resonated with my own sense of wanting to move
          forward while still finding myself held back by familiar habits and
          fears.
        </p>

        <PullQuote>
          Like a drive home at sunset, the album leaves you with a bittersweet
          mix of familiarity and longing—proving that while some things never
          quite feel the same, the journey forward is still worth taking.
        </PullQuote>

        <p>
          That said, <em>Currents</em> is not without its shortcomings. While
          its introspective songwriting is a major strength, some lyrical ideas
          feel repetitive as several tracks circle the same themes of romantic
          frustration and emotional uncertainty. Still, what <em>Currents</em>{' '}
          occasionally lacks in lyrical variety, it more than makes up for in
          its musical execution. Parker's production is remarkably layered,
          and I always find new details to appreciate with every subsequent
          listen to the album. Like a drive home at sunset, the album leaves you
          with a bittersweet mix of familiarity and longing—proving that while
          some things never quite feel the same, the journey forward is still
          worth taking.
        </p>

        <p>
          <em>
            Rating: 4/5 — Currents by Tame Impala is available for streaming on
            Spotify, Apple Music, and other mainstream listening platforms.
          </em>
        </p>

        <ArticleSpotify
          url="https://open.spotify.com/album/79dL7FLiJFOO0EoehUHQBv?si=tKIH3t5WRTeDkQG9Mc1ew"
          title="Currents — Tame Impala"
          caption="Stream Currents by Tame Impala on Spotify."
          wide={true}
        />
      </>
    ),
  },
  {
    id: 'review-02',
    orbColor: '#F5A3C7',
    ringColor: '#C9DF76',
    artist: 'Stray Kids',
    genre: 'K-Pop / Hip-Hop',
    reviewType: 'album',
    heroImage: '/assets/2-Reviews/[REVIEW] ROCK-STAR_1.png',
    subtext: 'MINI ALBUM REVIEW • K-POP',
    articleTitle: 'Savoring the Spice',
    author: 'Chesca Ponce',
    authorImage: '/assets/3-Member about/[MEMBER] Chesca.jpg',
    authorBio:
      "Chesca has a soundtrack for every season of her life. A writer at practice and at heart, she soaks in the poetry of music. She worked on the blog's branding.",
    wrappedPlatform: 'spotify',
    wrappedUrl: 'https://open.spotify.com',
    onRepeatUrl: 'https://open.spotify.com',
    date: 'December 5, 2026',
    rating: 9.2,
    albumInfo: {
      album: 'ROCK-STAR (樂-STAR)',
      year: '2023',
      standoutTracks: [
        'MEGAVERSE',
        'LALALALA (락)',
        'Cover Me',
        'Social Path (Korean Ver.)',
      ],
    },
    content: (
      <>
        <p>
          Where people find chaos and displeasure in noise, Stray Kids finds home
          in it. Having been tagged as makers of "noise music" for
          almost the entirety of their career, the Korean pop boy group has
          come to embrace this association. From supposed hate comments arose an
          identity—a specialty sound that continues to live through their
          discography of approximately 270 songs, not counting remixes and
          projects that are not officially released on music streaming
          platforms. In 2020, the group's music pioneered the Korean term{' '}
          <em>마라 맛 장르</em> or Mala taste genre, emphasizing a described
          spiciness in their sound, with reference to the Chinese soup dish
          malatang. Since then, their releases have strongly leaned towards an
          assortment of spice intensities: from mild to flaming hot, serving
          different songs while sticking to the flavors they cook best. Each
          album is a menu of its own.
        </p>

        <p>
          In 2023, Stray Kids released their eighth mini album{' '}
          <em>ROCK-STAR (樂-STAR)</em>. The title derives from the Hanja
          character 樂 (in Korean, 락; romanized as rak or lak), meaning
          enjoyment. It is related to the four-syllable Korean idiom{' '}
          <em>희로애락</em>, with each syllable referring to the emotions of
          joy, anger, sorrow, and pleasure, respectively. Of course, this also
          plays into the English word "rock" in relation to a certain
          music genre. The album, then, is a project that grounds itself on the
          exploration of emotion and, ultimately, pleasure in music.
        </p>

        <ArticlePhoto
          src="/assets/2-Reviews/[REVIEW] ROCK-STAR_1.png"
          alt="Stray Kids ROCK-STAR concept photo"
          caption="Stray Kids — ROCK-STAR (樂-STAR)"
          credit="Image from Stray Kids Official Website"
          wide={true}
        />

        <p>
          <em>ROCK-STAR</em> takes its listeners on an emotional journey.
          Setting off the album to an explosive start is "MEGAVERSE",
          a trap EDM song that also takes influence from hip-hop. In many ways,
          the song serves as an introduction—not just to the album, but to
          listeners being drawn into the music of the group. The song
          experiments with shifts from a dramatic low-toned rap by Felix and
          Bang Chan; to a faster and more energetic rap by Changbin and Han; to a
          sudden melodic pre-chorus sung by Seungmin, Lee Know, and Hyunjin,
          that gradually speeds up to set the drop for the chorus. The changes
          in tempo create a distorted effect that makes listeners feel almost as
          if they're being reeled into the song. What I appreciate about
          this is its willingness to play around with tempo and melody, as well
          as its varied vocalization. From the start, Stray Kids has always been
          a group that prides itself on exploring a wide range of sounds. Older
          songs such as "The Tortoise and the Hare" and "3rd
          Eye" exhibit dare I say more experimental sounds, so this
          doesn't surprise me. The difference with this song, however, is
          that I could feel a sense of confidence from it that I have not seen
          in the aforementioned examples before. This is also where I see
          Felix's low, growling voice, utilized the best. It proves itself
          worthy of opening up the album, carrying an astringency that leaves a
          trace on your tongue.
        </p>

        <p>
          Following this is the album's title track "LALALALA"
          ("락"). It features the group's first hand at phonk,
          simultaneously blending in elements of Afrobeats. Similar with the
          previous track, as well as with some other Stray Kids songs, the song
          begins with high-intensity rapping, then changes into a melodic
          pre-chorus. I especially would like to bring focus on the first
          pre-chorus, which Seungmin very pleasantly sings. His vocal quality
          carries weight that I can attribute to his use of chest voice. This
          eventually blends into a mix with his head voice at the end,
          specifically in the line: "Just feel the rhythm of the
          world". For the next line, "Cause we will make it rock,"
          he then seamlessly transitions to falsetto and once again adds head
          voice towards the conclusion. I enjoy the way that he sings this part,
          creating a contrast to Bang Chan's version of it in the second
          pre-chorus, which mostly makes use of just head voice and falsetto. I
          feel like Seungmin's tone added to the song's build up,
          adding more impact to the chorus. I also particularly like Han's
          rap in verse 2, exhibiting clear diction and enunciation despite its
          fast pacing. Clarity and groove co-exists in his rapping,
          distinguishing itself from Changbin's intensity, Hyunjin's
          playfulness, and Felix's deep tone. These vocal performances
          particularly stood out to me for this song. "LALALALA"
          tingles the senses, like sour gummies and chamoy fizzing up in your
          mouth.
        </p>

        <p>
          The third song "BLIND SPOT" is a fun, vibrant song with
          lively vocals. It generally expresses the depth of efforts that go
          unnoticed, reassuring that despite being unrecognized by others,
          one's labor will eventually bear fruit. The melody on this song
          is more simple in comparison to other songs as it's more of a
          sing-along piece that feels perfect paired with a huge live audience.
          I find myself latching onto it as it's easy to follow, especially
          in a concert setting. Here, Bang Chan's vocals in the bridge shine
          the best with a display of control as he transitions registers—first
          through a vocal break, then in falsetto—in singing, "Creating
          treasures in this lightless lonely night." Though, I was honestly
          expecting more complexity from this song. It feels and sounds milder
          than the rest of the tracks in this album, which is not necessarily a
          bad thing, but it wasn't on par with the expectation that the
          initial two songs set. It tickles the taste buds, like the cold spice
          of mint candy.
        </p>

        <p>
          I feel the similar way for the fourth track, "COMFLEX",
          which conveys a message about embracing one's insecurities. The
          title is a wordplay of complex (an English term that, for Koreans,
          refers to a feature of insecurity) and flex (a slang meaning to show
          off). Its most striking part is perhaps Hyunjin's bouncy second
          verse rap where he switches between hard and soft lyric enunciation.
          Its electro-hop genre makes listeners dance. In that regard, it's
          a good song; but it still does not match up to the quality that I
          expected, especially in terms of delivering vocals. Perhaps, much of
          its merit is in the encouragement that it tries to express with a
          manner of cheekiness. It is akin to the tanginess of kimchi.
        </p>

        <p>
          A beautiful contrast, and a response to my criticism, comes in the
          form of track five: "Cover Me". It is a power ballad and
          rock ballad song written by Hyunjin that expresses the grief of
          isolation and loneliness, and the desire to find comfort. The
          piece's strength definitely lies in its poetic lyrics and vocal
          performance. As an artist, Hyunjin is most known for his dancing, yet
          his songwriting ability is equally enchanting in its emotional rawness
          and sincerity. For the first time in Stray Kids' discography, the
          song features pure singing and no rap parts whatsoever. This was a
          pleasant surprise to me as the group is heavy on rapping, hard-hitting
          beats, and punchy lines. Even without them, the song felt like Stray
          Kids—it remained on brand for them. Perhaps, this is the proof that the
          group has honed a strong sense of identity. The intensity of the song
          is seen in the chorus's instrumentation, contrasting with the
          light and airy vocals of Han, Bang Chan, Seungmin, and I.N, primarily
          using head voice and falsetto. But more significantly, the song's
          ability to catch the listeners' ears peaks by the bridge.
          Hyunjin's low and gentle vocals serve as a foundation for the
          grand entrance of Seungmin's then Bang Chan's high notes. Out
          of his previous performances, this is by far the strongest vocal
          performance of Bang Chan in my opinion. For the last chorus, Lee Know
          shows off an impressive vocalization as well, hitting his highest note
          ever in this song. Han also displays great vocals to end off the
          piece. The song's warm, soothing feeling is much like that of
          ginger tea.
        </p>

        <p>
          "Leave" comes as the sixth song on this album. It is another
          song that presents the group's vocal abilities, aside from their
          reputation for rapping. The song isn't to the same power and
          intensity as the prior track, and the vocalization that it flaunts
          isn't as complex as before. However, it is still able to exhibit
          Stray Kids' singing that is otherwise often overlooked and
          unrecognized in their other songs. The low yet gentle quality of
          Felix's voice here stood out to me because it was far from his
          usual growling voice; it reveals a sort of bittersweetness—one that is
          as subtle as cinnamon.
        </p>

        <p>
          The seventh song on this album is a Korean version of their Japanese
          song "Social Path", featuring the Japanese singer LiSA.
          Similar to "BLIND SPOT", this song has parts that are made
          for singing along, specifically in the chanting of the lines:
          "Gave up my youth / for my future." The song conveys the
          hardships that the group encountered as they prepared for their debut.
          In particular, this reflects Bang Chan's experience of coming to
          Seoul, South Korea alone from his hometown Sydney, Australia at the
          age of 13. He went on to train in their company, JYP Entertainment,
          for seven years before eventually debuting in Stray Kids. Because of
          the personal narratives associated with it, there's a sense of
          gloominess to the song that eventually breaks out into a more hopeful
          tone. In some form, it feels like an anthem for the people who relate
          to the experience of giving up a part of themselves for a goal. The
          song's smokiness remains, like barbecue sauce staining the
          corners of your lips.
        </p>

        <p>
          The album then wraps up with a remixed rock version of
          "LALALALA". Rock elements such as electric guitar riffs, drum
          patterns, and bass sound are evidently heard in this iteration of the
          song. In comparison to the original, it is much more energetic and
          vibrant. The added layer of rock influences not only makes this a
          fitting ending to an album that features "rock" in its name,
          but also marks the same lingering feeling that a chili pepper would.
        </p>

        <PullQuote>
          As I sat at this table of different dishes, spicy and flavorful in
          their own ways, I found myself happy to feast on the chefs'
          special menu.
        </PullQuote>

        <p>
          <em>ROCK-STAR</em> flaunts the versatility of Stray Kids with its
          variation of genres and tracks, while remaining in their signature
          sound. Listening through each track was such an enjoyable experience
          for me, and although I found some songs to be lacking or not up to par
          with others, I feel that the album in its entirety is cohesive. The
          album never promises to be of the rock genre, nor does it confine
          itself in the notions of joy and pleasure. The promise that it does
          fulfill is one of journeying—that through the emotional ups and downs,
          the milder and hotter spices, there is enjoyment to be found in the
          process of feeling and tasting it all. Bland ones, bitter ones, salty
          ones, and the spicy ones. Stray Kids' album is a musical
          exploration of emotions that, by the end of everything, leaves a
          lingering taste of pleasure and satisfaction. As I sat at this table
          of different dishes, spicy and flavorful in their own ways, I found
          myself happy to feast on the chefs' special menu.
        </p>

        <ArticleSpotify
          url="https://open.spotify.com/album/0aJnGEZWIc1VCYlZOXv05a?si=J2nZrm7Syu8sWWRM5gjQw"
          title="ROCK-STAR — Stray Kids"
          caption="Stream ROCK-STAR by Stray Kids on Spotify."
          wide={true}
        />
      </>
    ),
  },
  {
    id: 'review-03',
    orbColor: '#FF9E6D',
    ringColor: '#7CE8E6',
    artist: 'Sufjan Stevens',
    genre: 'Indie Folk',
    reviewType: 'album',
    heroImage: '/assets/2-Reviews/[REVIEW] JAVELIN_1.png',
    subtext: 'ALBUM REVIEW • INDIE FOLK',
    articleTitle: "Javelin: Sufjan Stevens' Vulnerable Masterpiece",
    author: 'Melissa Manaloto',
    authorImage: '/assets/3-Member about/[MEMBER] Melissa.jpg',
    authorBio:
      'As an orchestral violist, Melissa is fond of unconventional instrumentation. She also loves lyrics that transport her to new places.',
    wrappedPlatform: 'spotify',
    wrappedUrl:
      'https://open.spotify.com/playlist/37i9dQZEVXgJj1tnNrTxsb?si=4512accf2c9549f2',
    onRepeatUrl: 'https://open.spotify.com',
    date: 'December 5, 2026',
    rating: 9.5,
    albumInfo: {
      album: 'Javelin',
      year: '2023',
      standoutTracks: [
        'Will Anybody Ever Love Me?',
        'So You Are Tired',
        'Shit Talk',
      ],
    },
    content: (
      <>
        <PullQuote>
          If you happen to find that kind of love, hold it close, hold it
          tight, savor it, tend to it, and give it everything you’ve got,
          especially in times of trouble.
        </PullQuote>

        <p>
          When Sufjan Stevens released his 2023 album <em>Javelin</em>, he wrote
          the line above in a Tumblr post where he dedicated the album to his
          late partner Evans Richardson. This encapsulates the album’s focus on
          the nuances with coping with loss. Similar to past albums,{' '}
          <em>Javelin</em> speaks to an audience by approaching human nature
          with a unique character.
        </p>

        <ArticleSection>Artist Context</ArticleSection>

        <p>
          Sufjan Stevens has been writing and performing since the early 2000s.
          He is usually considered an Indie Folk musician with his use of
          instruments like guitar, banjo, and piano. He often even uses strings,
          woodwinds, and electronic sounds. His lyricism is described as deeply
          poetic not only in his themes but also in the vivid imagery and
          literary and Christian allusions.
        </p>

        <ArticleSection>
          <i>Javelin</i>: Storytelling through an Intimate Lens
        </ArticleSection>

        <p>
          One of my favorite aspects of a Sufjan Stevens song is its allusions.
          During the first listen, these may be difficult to catch since many
          are quite niche. However, he has gravitated listeners with similar life
          experiences over the years. Personally, my Catholic upbringing has
          built my emotional connection to songs with religious allusions. Every
          additional listen differs with new context collected, offering a
          holistic representation of human nature. The more we learn, we also
          get to understand him more as a person and almost get to know him as a
          friend.
        </p>

        <p>
          “Running Start” is an unexpectedly euphoric addition that describes
          the emotional rush of love. He uses his signature poetic lyricism to
          describe distinct memories of his love without much context. By
          creating familiar, lush imagery but obscuring specifics, audiences are
          invited to insert their own personal meaning. Thus, the love
          described is not strictly Sufjan’s relationship with Evans.
        </p>

        <p>
          “Everything that Rises” also speaks of Sufjan’s American identity as
          the title alludes to southern Gothic writer Flannery O’Connor short
          story where the protagonist is weighed down by his own haughtiness,
          rendering him unable to achieve the good he desires. In the same way,
          the narrator of the song asks for an escape from his earthly suffering
          which weighs him down. Although this allusion is not mainstream, it
          resonates with Sufjan's literary listeners and gives them a more
          profound glimpse into grief or makes them feel seen in their grief.
        </p>

        <p>
          The narrator slips into blissful escapism in “My Little Red Fox”
          through instrumental motifs, particularly the tingling bells and
          harmonizing choir, that resembles a church environment. “Genuflecting
          Ghost” also describes the narrator finding relief as he immerses
          himself in prayer with instrumental trills and subtle crescendos.
          Sufjan poetically describes the common Christian experience of turning
          to God during turmoil. For both songs, listeners who do not have the
          same affinity for Christian symbolism may not connect to these songs as
          extensively as others. Nevertheless, the instrumentation used still
          elicits a serene environment that can be universally understood.
        </p>

        <p>
          In all these songs, niche references to his personal life do not exist
          solely for aesthetics. They invite listeners to relate to him and give
          people who have similar specific life experiences feel seen.
        </p>

        <ArticleSection>
          <i>Javelin</i>: Exposing with Refreshing Honesty
        </ArticleSection>

        <p>
          Sufjan often speaks of his internal struggles in his previous works
          that people are otherwise afraid to publicly share. Grief is not to
          be experienced alone and <em>Javelin</em> works towards that goal.
          Having lived through different circumstances, I find myself learning a
          lot from his songs and being drawn towards deeper empathy.
        </p>

        <p>
          In “Goodbye Evergreen,” the abrupt transition from a tender piano
          melody to an electronic, dissonant chorus may sound jarring or
          distressing for some listeners. However, I think it masterfully
          acknowledges the brutally honest reality of grief’s unpleasant
          emotional swings.
        </p>

        <p>
          “Will Anybody Ever Love Me?” contains Sufjan’s iconic blunt,
          distressing lyricism as the narrator begs for his heartache to be
          taken away with vivid, tactile descriptions of violence. No euphemisms
          were used to filter these thoughts. The raw honesty raises awareness
          for the self-depreciating facet of grief and lets people who carry a
          similar grief know that they are not alone.
        </p>

        <p>
          A recurring motif in his album is the repetition. The final lines of
          “Javelin (To Have and Hold)” decrescendos into silence while “Shit
          Talk” utilizes various voices. “So You Are Tired” concludes with
          instrumental resonance and vocalization for more than a minute. While
          they could be perceived as monotonous, these elements masterfully
          depict the unending, cyclical bargaining associated with grief.
          Although this part was written in the context of losing Evans, the
          lyrics are not explicitly about loss due to death or even the loss of a
          romantic partner. By doing so, Sufjan asserts the universal feelings
          of regret when losing someone you love.
        </p>

        <p>
          The album concludes on a happier note with a cover of Neil Young’s
          “There’s a World” that has fewer dramatic pauses and steadier guitar
          chord progression. The realization of hope after suffering is not
          grandiose like the original version. But either way, we are reminded
          of the world’s beauty.
        </p>

        <p>
          In this album, the bluntness is not there for shock value. They shed
          light on the undesirable sides of loss and encourage people to not
          deny themselves of these natural facets of grief.
        </p>

        <ArticleSection>Concluding Thoughts</ArticleSection>

        <p>
          I believe that <em>Javelin</em> is a beautiful capsule of human
          emotion and a wonderful addition to Sufjan Stevens’ discography. As an
          album itself, it will appeal more strongly to audiences who share
          similar life experiences with the artist. However, Sufjan’s themes
          are nonetheless universal and his music writing often leaves many
          elements open to interpretation. Furthermore, the much-needed honesty
          and vulnerability lets people know they are not alone in their grief
          and invites others to extend their empathy.
        </p>

        <p>
          As a Sufjan Stevens album, <em>Javelin</em> acts as a unique addition.
          Although the instrumentation and song structure is not quite as varied
          as the artist’s other works, it still masterfully conveys the themes
          of loss and its messy aftermath.
        </p>

        <ArticleSpotify
          url="https://open.spotify.com/album/2KqSL3vLfyVO7rrZJL9tUs?si=e217ed1344ef4d7a"
          title="Javelin - Sufjan Stevens"
          caption="Listen to Javelin on Spotify."
          wide={true}
        />
      </>
    ),
  },
  {
    id: 'review-04',
    orbColor: '#FDE047',
    ringColor: '#7CE8E6',
    artist: 'AURORA',
    genre: 'Art Pop',
    reviewType: 'album',
    heroImage: '/assets/2-Reviews/[REVIEW] AURORA_1.png',
    subtext: 'DOUBLE ALBUM REVIEW • ART POP',
    articleTitle: '“Can you tell if I’m cold?” AURORA on Being Human',
    author: 'Samantha Nicole M. Co',
    authorImage: '/assets/3-Member about/[MEMBER] Sam.jpg',
    authorBio:
      'Sam is a composer with way too many genre-switches. They enjoy musical storytelling and experimentation. Right now, they could be listening to songs ranging from Metallica to Toby Fox.',
    wrappedPlatform: 'spotify',
    wrappedUrl: 'https://open.spotify.com',
    onRepeatUrl: 'https://open.spotify.com',
    date: 'December 5, 2026',
    rating: 9.4,
    albumInfo: {
      album:
        'Infections Of A Different Kind (Step 1) & A Different Kind Of Human (Step 2)',
      year: '2018 – 2019',
      standoutTracks: [
        'Forgotten Love',
        'Soft Universe',
        'Soulless Creatures',
        'The Seed',
      ],
    },
    content: (
      <>
        <p>
          The world as we know it now can be fast-paced and cold. Pettiness,
          self-gain, and control over whatever we can see is a touch that can
          wither one inside. Yet amidst it all, we forget to stop. We keep
          pushing and taking, but when you want to stop and smell the roses,
          who knows if we will still have roses at all? AURORA’s albums{' '}
          <em>Infections Of A Different Kind</em> and{' '}
          <em>A Different Kind Of Human</em> are connected with the driving
          forces of what makes us human, both the good and the bad.
        </p>

        <p>
          Today, we’ll be covering the Norwegian artist (often dubbed the “Fairy
          of Pop”) Aurora Aksnes, or popularly known as AURORA. The two albums
          are originally meant to be released together, but was instead split
          into two and released separately, consequently due to its differing
          sub-themes, while all songs maintained two core themes of beauty and
          love. In this review, I’ll be touching on two songs from{' '}
          <em>Infections of a Different Kind–Step 1</em>, as well as two more
          songs from <em>A Different Kind of Human–Step 2</em>.
        </p>

        <ArticlePhoto
          src="/assets/2-Reviews/[REVIEW] AURORA_1.png"
          alt="Infections Of A Different Kind - Step 1 album artwork"
          caption="Infections Of A Different Kind – Step 1 (2018)"
          credit="Images from Genius"
          wide={true}
        />

        <ArticleSpotify
          url="https://open.spotify.com/album/1jorKBzr3vs08LDggKCAyr?si=aGXzcdWfS0i34UYU37f8Fg"
          title="Infections Of A Different Kind (Step 1) — AURORA"
          caption="Listen to Step 1 on Spotify."
          wide={true}
        />

        <ArticleSection>Forgotten Love</ArticleSection>

        <p>
          The 2nd song of Step 1 titled “Forgotten Love” with a soft piano
          motif, accompanied by the thumps of the percussion and the delicate
          harp. The lyrics propose a kind of relationship between two people.
          “Forgotten Love” literally means a love that is preferably forgotten.
          It highlights the freedom one may feel when away from someone. Except
          this isn’t your typical sounding heartbreak song, because the song
          drives home the line “it’s the beauty in forgotten love.” But what is
          the beauty of it exactly? It’s the growth and moving on from the love.
          The instrumental swells, following the addition of the electronic
          synth keyboard and rapid percussion, leading to an explosion of sound
          in the chorus.
        </p>

        <p>
          In the second half of the song, the instrumental calms down from the
          build up generated in the chorus. It talks about the revelations that
          came about the end of the relationship, such as “I forget how emotions
          dance when they aren’t inside of me,” and “I forget how the sun feels
          when she isn’t around me.” These revelations aren’t constricting but
          freeing instead, because as AURORA said in the chorus, “if I’m left
          with a rose in my hand, let it die,” symbolising not the need but the
          want to let go.
        </p>

        <p>
          The bridge utilises vocals, synths, and some percussion to create a
          tension and suspense in order to focus on the lyrics. “I can lie in a
          dark room without the feeling that I’m lonely,” as a takeaway or
          lesson learnt coming out of the love portrays how much they have grown
          as a person. And so, no matter the reason one cries from the loss of
          love, they don’t care about if it’s known or understood by the other
          person. And from this and more, they become grateful for the love
          they have experienced while acknowledging the release and freedom felt
          with moving on.
        </p>

        <p>
          This is a song that brings me such comfort and empowerment, in times
          where I’ve lost so much in my life. Objects that held memories, and
          people I’ve held dear. And just like that, we move onto the second to
          the last song of Step 1.
        </p>

        <ArticleSection>Soft Universe</ArticleSection>

        <p>
          “The fight for love” was noted by AURORA in a Q&A when asked about
          the interpretation of the second to the last song of Step 1, “Soft
          Universe.” Just like the fight for love, this song speaks with a
          yearning for the name of the song exactly, a softer universe. A
          universe that is gentler, warmer, and kinder to us and us to one
          another.
        </p>

        <p>
          The song opens with soft, delicate synths. I would describe it as the
          sound of water, with its ripples and droplets. “There’s ice in my
          water, and when I drink it cuts my tongue” as the first line sung by
          the artist sets the tone for the song’s theme. Ice, which is meant to
          make a drink more chilled and supposedly soothing, instead cuts you.
          Cuts that sting even more when water touches. The song proceeds with
          lines such as these, until we get to the chorus: “Speak to me with love
          in your words. Make for me, a soft universe.” AURORA’s speciality being
          in her vocalising, which follows after the chorus, feels raw and
          almost like a plea for warmth. And just like that, we move onto the
          second verse.
        </p>

        <p>
          The second verse follows a similar theme with the first, and the
          thrumming of the percussions matched with the delicateness of the
          synths and AURORA’s vocalising makes the yearning stronger and
          stronger, which I could only describe as running. Running in the
          sense that you feel breathless, achieved from listening to this song.
        </p>

        <p>
          I resonate heavily with this track, as I too have always wondered why
          we fail to be kind. Must kindness be something that we have to
          explicitly ask for? Should it be something that we can never expect
          from one another, and even us to ourselves? “Soft Universe” affirms
          this yearning of mine that I appreciate heavily.
        </p>

        <p>
          To end the song, AURORA vocalises once more with the song and the
          beats of the percussion. As “soft universe” is repeated to cap off the
          song, AURORA hones in the need for us to be kind with one another.
        </p>

        <PullQuote>
          Infections Of A Different Kind–Step 1 speaks of a more personal love
          that we experience in our day to day, and a call to action for
          ourselves and the people around us. Step 2 will then talk about a love
          that is greater than all of us combined.
        </PullQuote>

        <ArticleSpotify
          url="https://open.spotify.com/album/1ugl4nx9jaE3WF9eb0G1Mr?si=v9bhqsGxQgyOQ0gjcncZEA"
          title="A Different Kind Of Human (Step 2) — AURORA"
          caption="Listen to Step 2 on Spotify."
          wide={true}
        />

        <ArticleSection>Soulless Creatures</ArticleSection>

        <p>
          As the sixth song of Step 2, this speaks of love in a different way.
          AURORA, known for her public advocacy on humanity’s connection to
          nature as well as ecological preservation, sings “Soulless Creatures”
          from the perspective of Mother Nature. AURORA’s vocalisation opens
          the song, almost ethereal and floating, as the first few lines talk
          of the earth giving her most and her all to humans.
        </p>

        <p>
          “All the pieces of my body are gone” as we take and take while barely
          giving back. The chorus is soothing and warm, like how the earth has
          always been. And yet, “I can’t find anything to save our kind.” This,
          in a way, reminds me of how human beings will be the slow and painful
          cause of our own extinction in the future.
        </p>

        <p>
          I’ve always thought about why we don’t care enough. And why our
          leaders don’t care about anything except profit and greed. Do the
          systems in place treat us with kindness? With love? How about the
          ground we stand on? Does it tire of us and long for our extinction?
        </p>

        <p>
          To end this review we shall look at “The Seed,” the second to the last
          song of Step 2.
        </p>

        <ArticlePhoto
          src="/assets/2-Reviews/[REVIEW] AURORA_2.png"
          alt="AURORA editorial portrait"
          caption="A Different Kind Of Human – Step 2 (2019)"
          credit="Image from HAIK"
          wide={true}
        />

        <ArticleSection>The Seed</ArticleSection>

        <p>
          This song is one that is especially near to my heart, as it provokes
          the imagery from my trip on a mini-bus going from Pangasinan to
          Baguio. The sights I marveled at, while listening to “The Seed”
          through my headphones, were enough to bring me to tears as I felt
          what AURORA had been advocating for this whole time: love.
        </p>

        <p>
          With the sounds of nature in the background of the intro to the
          second to the last song of Step 2, “The Seed” is a song that is
          blatantly about taking action to preserve and improve our world. Soft
          synths accompany her, still with the sounds of the birds, as she goes
          into the chorus. The “mmm’s” as a transition point feel intense, with
          the chorus just as intense, feel primal. With it, I can envision
          mountains and icebergs, and the chorus with its percussion and
          powerful words feel like a call to action. “When the last tree has
          fallen, and the rivers are poisoned, you cannot eat money” to call
          out humanity’s greed. We take so much, yet we barely give back.
        </p>

        <p>
          “‘Cause just like the seed, everything wants to live” ends the second
          verse, and it’s telling of how much not just humans but animals and
          nature want to thrive. Our earth is precious, and it’s just trying to
          live and survive. The lyrics to the bridge I’d say is one of the
          highlights of the song, second to the vocalisation that follows it.
        </p>

        <p>
          “Feed me sunlight, feed me air (I see images of killer whales). Feed me
          truth and feed me prayers (Sleeping in a desert trail).” The
          parentheses are spoken in a hushed tone and manner, and the imagery of
          a killer whale sleeping in a desert trail sounds morbid almost with
          how humans, should they keep pursuing their greed without consequence,
          could make a killer whale reap the consequences instead. The chord
          switches, along with the “mmm’s” and “ho-eh-yo-ah-eh’s” before the
          chorus sound so painfully human, a testament to the damage we’ve done
          as well as imagery that evokes the mind. The trees we touch and
          destroy, the dirt we stand on and turn into asphalt, the wildlife we
          at times fail to coexist with, and actually giving back to what we’ve
          taken.
        </p>

        <p>
          AURORA, to me, sounds so truthfully human. She sings for what humanity
          could and should be. Many on the internet have described her voice as
          the embodiment of “earth,” which I do agree with. As I listen to her, I
          feel the connection to not just the ground we stand on or the water we
          drink, but to my innermost self in an awespiring way that makes me
          appreciate the air we breathe much more.
        </p>
      </>
    ),
  },
  {
    id: 'review-05',
    orbColor: '#C9DF76',
    ringColor: '#7CE8E6',
    artist: 'Mariah Carey',
    genre: 'Pop / R&B',
    reviewType: 'live',
    heroImage: '/assets/2-Reviews/[REVIEW] FOREVER_1.png',
    subtext: 'LIVE PERFORMANCE',
    articleTitle:
      'The Hallmark of Modern Pop Vocals: Mariah Carey’s "Forever" Live at the Tokyo Dome',
    author: 'Emman Luaton',
    authorImage: '/assets/3-Member about/[MEMBER] Emman.jpg',
    authorBio:
      'Emman is a Math major with a love for the arts. His most-listened songs range from Mariah Carey to Polyphia. He likes to play guitar and sax.',
    wrappedPlatform: 'apple',
    wrappedUrl: 'https://music.apple.com',
    onRepeatUrl:
      'https://music.apple.com/ph/playlist/well-what-do-i-know/pl.u-V9D7v67ijBbdAeb',
    date: 'December 5, 2026',
    rating: 10,
    liveInfo: {
      tourOrEvent: 'Forever: Daydream World Tour',
      venue: 'Tokyo Dome',
      city: 'Tokyo',
      showDate: 'March 1996',
      highlights: ['Fifth Octave Belts', 'Incredible Melisma'],
    },
    content: (
      <>
        <p>
          <em>
            I recommend listening to the performance first to truly appreciate
            the gravity of this notoriously difficult piece—even for Mariah
            Carey herself. She hasn't attempted the song live, in any key
            for that matter, since the Daydream World Tour.
          </em>
        </p>

        <p>
          Mariah Carey’s live performance of “Forever” at the Tokyo Dome in 1996
          stands as a watershed moment in modern vocal artistry, demonstrating
          how a single live interpretation can generate layered aesthetic
          meanings across disparate musical traditions. Originally featured on
          her 1995 <em>Daydream</em> album, this self-penned composition is
          structurally modeled on the classic 1950s and 1960s doo-wop torch
          ballad, built upon rolling compound-meter piano triplets, lush string
          arrangements, and sweeping, diatonic melody lines. Yet on the Tokyo
          Dome stage during the Daydream World Tour, arguably the most vocally
          demanding tour ever mounted by a female artist, Carey transforms the
          piece into a site of rich aesthetic convergence.
        </p>

        <p>
          When evaluating the musical performance of this rendition, the primary
          instrument under scrutiny is unmistakably Carey’s voice itself.
          Because the instrumental accompaniment essentially replicates the
          studio arrangement using live band instrumentation, the arrangement’s
          harmonic architecture remains largely fixed; it is Carey’s vocal
          execution that provides the true live musical innovation, as she
          deliberately re-engineers the vocal line to be substantially more
          demanding and complex than the 1995 studio recording.
        </p>

        <p>
          Viewed through Hans-Georg Gadamer’s philosophical concept of the fusion
          of horizons, Carey’s vocal performance refuses to treat the
          mid-century ballad tradition, or even her own studio blueprint, as a
          static museum artifact. Instead, she merges the historical horizon of
          1950s American pop with the contemporary horizon of 1990s R&B,
          African American gospel praxis, and classical vocal athleticism,
          inviting a global stadium audience to experience a familiar form
          reborn with urgent, lived-in meaning. From an interdisciplinary
          standpoint that bridges cultural musicology and reception aesthetics,
          this vocal reimagining illuminates the multiple meanings embedded
          within popular music. In the opening verses, while the live band lays
          down the familiar doo-wop accompaniment, Carey approaches the melody
          with an intimate, breathy lower register, employing subtle rubato and
          deliberate dynamic restraint to evoke the vulnerability of traditional
          parlor and torch singing. As the arrangement unfolds, however, she
          infuses her phrasing with black gospel and contemporary R&B
          sensibilities, bending pitches, lagging behind the rhythmic pocket
          with effortless syncopation, and reshaping static melodic contours
          into spontaneous, testimonial expression. Through Gadamer’s lens, this
          dialogue between past and present horizons creates a shared
          interpretive space: older listeners recognize the nostalgic elegance of
          the accompaniment, while younger audiences connect with the raw,
          improvisational immediacy of her live vocal delivery.
        </p>

        <p>
          Evaluating the performance through the lens of vocal pedagogy,
          acoustics, and laryngeal biomechanics underscores why one can credibly
          argue that “Forever” is even more physically demanding to execute live
          than Carey’s famed “Emotions.” While “Emotions” is celebrated for its
          stratospheric whistle-register acrobatics and rapid staccato leaps,
          those extreme pitches rely on a lighter, detached laryngeal
          coordination, often classified in voice science as the M3 mechanism,
          that puts very little muscular strain or pressure on the vocal cords.
          “Forever,” by contrast, demands relentless, sustained vocal
          athleticism directly through the passaggio and upper-middle register,
          the heaviest and most biomechanically taxing region of the female
          voice.
        </p>

        <PullQuote>
          Singing it live requires anchoring resonant, full-bodied belts in the
          upper fourth and fifth octaves, sustaining high air pressure without
          letting the larynx rise, and executing wide pitch leaps with
          unyielding timbral consistency.
        </PullQuote>

        <p>
          Central to this extraordinary live control is how deeply attuned
          Carey is to the unique anatomy of her instrument, specifically her
          lifelong adaptation to vocal fold nodules. Rather than being hindered
          by them, Carey learned from childhood to calibrate her airflow and
          laryngeal tilt around those thickened tissue points, using them almost
          like natural nodal stops on a stringed instrument to dampen excess
          fold vibration and isolate the ultra-thin vibrating edges needed for
          stratospheric pitch production. Imagine a guitar player using their
          fingers or palm to mute or dampen the vibration of the strings. That
          is exactly what she is doing. She said it herself: she is able to
          reach those piercing highs and valleying lows due to her benign
          nodules in the throat. Because she possesses such an intimate,
          instinctive mastery over her own physiology, she commands her renowned
          five-octave vocal range, stretching from rich, resonant bass-baritone
          lows in the second octave all the way up to piercing seventh-octave
          whistle tones, with complete precision. Even when “Forever” does not
          center on seventh-octave fireworks, the sheer vastness of her
          five-octave architecture gives her middle and fifth-octave belts an
          effortless, unforced buoyancy, as she operates comfortably within the
          center of a much larger acoustic compass.
        </p>

        <ArticlePhoto
          src="/assets/2-Reviews/[REVIEW] FOREVER_2.png"
          alt="Mariah Carey performing at Tokyo Dome"
          caption="Carey at Tokyo Dome."
          credit="Image from Columbia Records"
          wide={true}
        />

        <p>
          Throughout the Tokyo Dome rendition, Carey elevates an already
          punishing vocal blueprint to an even higher plane of difficulty
          through her upper-register agility and dynamic registration. This
          song almost spans across three octaves: from E♭3 to F♯5. While the 1995
          studio version is itself a formidable test of vocal endurance, packed
          with wide intervallic leaps and sustained fifth-octave belts, Carey
          refuses to play it safe on stage, instead weaving extra, rapid-fire
          melismatic runs directly at the apex of those high belts while
          preserving full vocal weight, crisp articulation, and pinpoint
          intonation at the very top of her tessitura. Just as remarkable is her
          dynamic control upon exiting those climactic moments: she decrescendos
          smoothly out of full-throttle chest-mix belts into a floating head
          voice with zero audible register breaks, breathy collapse, or
          timbral constriction. That seamless transition between heavy modal
          belting and weightless head-voice coordination within a single breath
          cycle, achieved without the safety net of studio takes or punch-ins,
          exemplifies classical breath management and control applied seamlessly
          to a contemporary pop-R&B idiom.
        </p>

        <p>
          As the song drives toward its final chorus, Carey escalates the
          musical difficulty even further by modulating a full semitone upward,
          immediately followed by an intricate descending chromatic run.
          Navigating consecutive half-step intervals at peak volume without
          losing pitch is a formidable test of pitch memory and muscular
          precision. At the absolute climax of this modulated section, she
          pushes her live vocal stamina past anything heard on the studio record
          by extending a single syllable across an astonishing one-and-a-half
          octaves, spanning a compound interval that traverses her full belt
          down through her middle mix and head voice without interrupting the
          airflow or fracturing the vowel shape. Compounding that difficulty,
          the melody forces her to transition between full chest belts and
          resonant head voice three times across just four seconds all the while
          running and riffing across the fifth octave—a feat that feels nearly
          impossible the moment you try singing it yourself.
        </p>

        <p>
          Beyond its immediate brilliance as a standalone concert moment, this
          performance illustrates why Mariah Carey fundamentally reshaped modern
          female singing and remains the undisputed hallmark of contemporary
          vocals. Prior to Carey’s emergence in the early 1990s, popular music
          largely compartmentalized female vocal archetypes: singers were
          typically categorized either as restrained pop storytellers,
          pure-toned classical-crossover lyricists, or full-throated gospel-soul
          belters. Carey dismantled those boundaries entirely, establishing a
          new hybrid vocal standard that fused her five-octave range, bel canto
          agility, whispered intimacy, and intricate gospel melisma into a
          single cohesive language. Her Tokyo Dome rendition of “Forever” serves
          as the living blueprint for that revolution, a technical and stylistic
          paradigm whose DNA is audible across generations of modern vocalists,
          from Ariana Grande and Beyoncé to Kelly Clarkson, Tori Kelly, and
          countless contemporary R&B and pop singers who measure vocal
          excellence against the standard she set.
        </p>

        <p>
          Ultimately, the Tokyo Dome performance of “Forever” exemplifies how
          technical virtuosity and historical dialogue converge to produce
          enduring art. Even with an instrumental backing that mirrors the
          studio blueprint, Carey transforms the live performance through sheer
          vocal invention, uniting classical vocal mechanics, mid-century
          harmonic nostalgia, and modern R&B-gospel improvisation to enact a
          true fusion of horizons. Conquering a ballad whose almost three
          octaves wide, live sustained belting, semitone modulation, chromatic
          agility, 1.5-octave syllabic extensions, and seamless head-voice
          transitions vastly surpass both the studio recording and the acrobatic
          extremes of the record.
        </p>

        <PullQuote>
          She delivers a masterclass in musicality and vocal stamina that
          permanently transformed popular vocal aesthetics and endures as the
          gold standard of modern singing.
        </PullQuote>

        <ArticleVideo
          url="https://youtu.be/UqIUYITfAQ0"
          title="Mariah Carey — Forever (Live at Tokyo Dome)"
          caption="Watch the full performance from the center stage."
          wide={true}
        />
      </>
    ),
  },
  {
    id: 'review-06',
    orbColor: '#B892FF',
    ringColor: '#C9DF76',
    artist: 'Olivia Rodrigo',
    genre: 'Pop Rock',
    reviewType: 'album',
    heroImage: '/assets/2-Reviews/[REVIEW] You seem pretty sad_1.png',
    subtext: 'ALBUM REVIEW • POP ROCK',
    articleTitle:
      "Love Beyond the Black and White: Olivia Rodrigo's you seem pretty sad for a girl so in love",
    author: 'Karl Pelaez',
    authorImage: '/assets/3-Member about/[Member] Karl.JPG',
    authorBio:
      'Karl is a big fan of pop music queens, with his favorite artists being Taylor Swift and Olivia Rodrigo. He is fond of music that is catchy but can vividly tell a story through its lyrics.',
    wrappedPlatform: 'spotify',
    wrappedUrl: 'https://open.spotify.com',
    onRepeatUrl: 'https://open.spotify.com',
    date: 'December 5, 2026',
    rating: 9.0,
    albumInfo: {
      album: 'you seem pretty sad for a girl so in love',
      year: '2026',
      standoutTracks: [
        'drop dead',
        'u+me=<3',
        'purple',
        'the cure',
        "what's wrong with me (feat. Robert Smith)",
      ],
    },
    content: (
      <>
        <p>
          There is an interesting nuance in experiencing love: the thing that
          makes our lives feel more beautiful can turn it into something
          frightening. A minute interaction becomes a memory engraved deeply in
          our mind, a passing glance becomes something we dearly hold onto, and
          the anxiety that comes with the possibility of losing someone becomes
          deeply entangled with the happiness of having them. In this sense,
          love presents itself as something beyond the black-and-white fantasy
          we used to hold onto during our youth. It comes to us not only as an
          emotion, but as an experience full of contradictions that transforms
          the way we perceive ourselves and the world around us. This tension
          lies at the heart of Olivia Rodrigo's latest studio album,{' '}
          <em>you seem pretty sad for a girl so in love</em>. Fresh from its
          debut last June 2026, the thirteen-track album traverses the emotional
          journey of a love spanning its overwhelming excitement to the painful
          realization of its eventual end. Through candid songwriting, varied
          musical arrangements, and raw examination of emotional vulnerability,
          Olivia goes beyond the fantasy of deeply falling in love, and bravely
          examines what remains of oneself after having loved so deeply.
        </p>

        <ArticlePhoto
          src="/assets/2-Reviews/[REVIEW] You seem pretty sad_1.png"
          alt="Olivia Rodrigo - you seem pretty sad for a girl so in love album cover"
          caption="you seem pretty sad for a girl so in love (2026)"
          credit="Image from oliviarodrigo.fandom"
          wide={true}
        />

        <p>
          Following the teen heartbreak of <em>SOUR</em> in 2021, and the pains
          and angst of entering young adulthood in <em>GUTS</em> in 2023,
          Rodrigo's third iteration of her musical evolution marks a
          notable development in her songwriting. She veers away from focusing
          on betrayal, resentment, and the immediate aftermath of a heartbreak,
          and fearlessly explores the reality of being in a relationship while
          confronting the insecurities that accompany emotional attachment. One
          thing to note is the album's lowercase title. Its apparent
          simplicity is a facade to a painful contradiction: being unhappy
          whilst supposedly experiencing one of life's happiest moments.
          This tension becomes the foundation of the record. Olivia recognizes
          how love and sadness are not mutually exclusive, and can in fact feed
          into each other to make the feelings more intense.
        </p>

        <p>
          The album begins with a chamber-pop composition entitled "drop
          dead," which captures the intense excitement of infatuation. Its
          combination of lush instrumental arrangement and expressive melodic
          delivery exudes an atmosphere of youthful wonder. The track's
          imagery is particularly effective as it magnifies the significance of
          seemingly minute moments. This sentiment carries on with "stupid
          song," a track that starts off as a subdued piano ballad before
          transitioning into an energetic and exuberant arrangement. The
          contrast between its calm opening and increasingly lively progression
          reflects the emotional trajectory of falling in love. The track feels
          as though the music becomes overwhelmed by the feelings that the
          narrator could not contain.
        </p>

        <p>
          This romantic fantasy becomes short-lived as Olivia goes deep into
          the album's themes of insecurity and emotional independence. This
          is particularly apparent in "maggots for brains," where the
          narrator's cognition becomes consumed by preoccupation, as if
          one's brain is infested by maggots. The song exhibits a restless
          and uncomfortable dimension to the record as it reveals how affection
          can distort one's judgment. Its placement in the album is notably
          effective because it disrupts the romantic enthusiasm established by
          the first few tracks. This connotes how love initially feels
          liberating, before becoming an experience plagued with emotional
          instability and overdependence.
        </p>

        <p>
          {"u+me=<3"} marks one of the album's most interesting
          compositions as it explores the excitement of envisioning a shared
          future with someone. Its melodic and lyrical approach captures the
          nearly embarrassing desperation of wanting a relationship to work. The
          title resembles a mathematical equation, suggesting that love can be
          understood through the simple union of two individuals. Yet, the
          simplicity of the expression of affection becomes more interesting when
          considered alongside the record's broader themes. Can two people
          really make it work without compromising their individuality? Is
          compatibility something that can be calculated, or is it an uncertain
          experience that requires continuous negotiation? Rodrigo's
          songwriting does not provide us with clear answers, but its sincerity
          allows these dilemmas to emerge naturally.
        </p>

        <p>
          The tension between intimacy and individuality perpetuates into a
          particularly interesting point in "purple." It effectively
          uses color as a metaphor to understand the process in which two become
          intertwined. Just as two colors combine to produce another,
          relationships can introduce new experiences, habits, and perspectives
          into one's identity. The unfamiliar then becomes part of
          one's daily life. The song exhibits a layered presentation that
          reinforces a feeling of warmth and intimacy, but then progresses into a
          lively and energetic crescendo before turning calm at the end. This
          progression effectively conveys a dilemma: when two people become so
          intertwined, how does one distinguish where one identity ends and the
          other begins? It conveys the comfort and quiet chaos of allowing
          another person to take part in one's life.
        </p>

        <p>
          The album's exploration of emotional independence also invites a
          psychological interpretation. While romantic attachment commonly
          involves the desire for reassurance, acceptance, and emotional
          security, when these needs become excessively dependent on another
          individual, the relationship becomes the determinant for one's
          perceived worth. This tension is frequently exhibited by Olivia in the
          album, as she desires the comfort of being loved while fighting off
          fears of the possibility of rejection. The album then becomes relevant
          to broader themes of self-esteem, attachment, and the consequences of
          placing one's worth in others' hands. Its portrayal of love
          is compelling precisely because it does not romanticize every aspect
          of emotional vulnerability. Instead, Rodrigo acknowledges that the
          same affection that makes relationships meaningful can also expose
          individuals to insecurity and self-doubt.
        </p>

        <p>
          Musically, this new album demonstrates a substantial expansion of
          Olivia's pop-rock identity, which is established in her two
          previous records. While <em>SOUR</em> and <em>GUTS</em> frequently
          employed energetic guitar arrangements and explosive choruses to
          communicate frustration, this record incorporates a broader range of
          textures and influences. Chamber-pop instrumentation, synth-driven
          passages, alternative rock elements, and more restrained ballad
          arrangements create a varied musical environment that complements the
          album's emotional progression. Together with her longtime
          collaborator Dan Nigro, Olivia bravely explored new ways of
          translating emotional experiences into musical arrangements, instead
          of relying completely on the familiar pop-punk formula.
        </p>

        <p>
          This development is significantly exhibited in "my way," as it
          demonstrates the same pop-punk sensibilities associated with
          Rodrigo's earlier releases. However, this familiar sound
          presents an interesting contrast when juxtaposed with the more
          vulnerable compositions surrounding it. Meanwhile, "the
          cure" introduces a darker and more melancholic atmosphere through
          its guitar-driven sound and expansive textures, reinforcing the
          weight of its message. Olivia says that this track serves as the
          thesis statement for what she wants to convey in the album, as it
          suggests that relationships themselves can become sources of
          emotional difficulty. Sometimes, the person from whom one seeks
          comfort is also the person whose absence becomes painful.
        </p>

        <p>
          Similarly, "what's wrong with me" is another notable
          moment in the album. Featuring Robert Smith of The Cure, this track
          marks Olivia's first collaboration, situating her songwriting
          within a broader musical tradition. The Cure's longstanding
          association with melancholic alternative rock effectively connects to
          the record's exploration of romantic uncertainty. Rodrigo's
          willingness to engage with these influences demonstrates how popular
          music can serve as an ongoing conversation between artists of
          different generations.
        </p>

        <p>
          The tracks "begged" and "less" are the relatively
          quieter tracks of the album, demonstrating its emotional maturity.
          Their calmness and restrained expression emphasize their lyricism and
          vocal interpretation, showcasing Olivia's flexibility by not
          relying on an explosive chorus or aggressive instrumental arrangement
          to communicate emotional intensity. "Less" is especially
          notable as it conveys how one can express love by choosing to leave
          them alone, further solidifying the complexity of romantic
          relationships.
        </p>

        <p>
          The album's later tracks further complicate the idea of emotional
          recovery. "expectations" presents a more energetic,
          dance-oriented approach that contrasts with the melancholy of the
          preceding compositions. Its lively character attempts to reclaim
          confidence and independence after romantic disappointment. However,
          this energy quickly vanishes as it transitions to the closing track,
          "cigarette smoke." This melancholic ending prevents an
          apparent recovery and triumphant conclusion that was seemingly hinted
          at by the penultimate track, as the album ends with lingering
          emotional uncertainty. This reflects the reality of how personal
          growth does not always pan out in a straightforward or immediately
          satisfying manner.
        </p>

        <p>
          Nevertheless, the album is not without its limitations. Its constant
          emphasis on romantic uncertainty occasionally creates thematic
          redundancy, especially as several compositions explore similar
          experiences of longing, insecurity, and emotional disappointment.
          Some listeners may find the sustained emotional intensity throughout
          the album exhausting. Conversely, this repetition can be understood as
          an intentional feature of the album's conceptual design.
          Emotional experiences rarely unfold in a linear manner, and the
          tendency to revisit the same memories or questions is often part and
          parcel of romantic attachment and heartbreak.
        </p>

        <PullQuote>
          Olivia effectively communicates how love cannot be reduced to a
          black-and-white experience of happiness or sadness, but an emotionally
          complicated process wherein one can discover both their
          vulnerabilities and their capacity for growth.
        </PullQuote>

        <p>
          Ultimately, <em>you seem pretty sad for a girl so in love</em> is a
          compelling exploration of the contradictions accompanying romantic
          relationships. Olivia effectively communicates how love cannot be
          reduced to a black-and-white experience of happiness or sadness, but an
          emotionally complicated process wherein one can discover both their
          vulnerabilities and their capacity for growth. Its musical diversity,
          expressive songwriting, and willingness to explore painful emotional
          realities distinguish it as an important development in her artistic
          career.
        </p>

        <ArticleSpotify
          url="https://open.spotify.com/album/3WZZF72ihlKPZBS4zSsNHl?si=89e8f3aab9994588"
          title="you seem pretty sad for a girl so in love — Olivia Rodrigo"
          caption="Stream you seem pretty sad for a girl so in love on Spotify."
          wide={true}
        />
      </>
    ),
  },
  {
    id: 'review-07',
    orbColor: '#6EE7B7',
    ringColor: '#F5A3C7',
    artist: "Her's",
    genre: 'Dream Pop',
    reviewType: 'album',
    heroImage: "/assets/2-Reviews/[REVIEW] Invitation to Her's_1.png",
    subtext: 'ALBUM REVIEW • INDIE / BEDROOM POP',
    articleTitle:
      "Don't Think It Over—The Legacy of Invitation to Her's by Her's",
    author: 'Jaime Layug',
    authorImage: '/assets/3-Member about/[MEMBER] Jaime.jpg',
    authorBio:
      "Jaime is a multi-instrumentalist, which may be a testament to his chronic indecisiveness. His biggest inspirations are Brian May and Stewart Copeland. He worked on the blog's layout.",
    wrappedPlatform: 'spotify',
    wrappedUrl: 'https://open.spotify.com',
    onRepeatUrl: 'https://open.spotify.com',
    date: 'December 5, 2026',
    rating: 9.3,
    albumInfo: {
      album: "Invitation to Her's",
      year: '2018',
      standoutTracks: [
        'Harvey',
        "Mannie's Smile",
        'Low Beam',
        'She Needs Him',
        "Don't Think It Over",
      ],
    },
    content: (
      <>
        <p>
          As beings in a finite world, people tend towards some form of escape,
          some sense of comfort that shelters the soul from obligation and
          repetition. While time is limited, beauty is found in the creative
          works that transcend these limitations. Such is the case with music
          and—even more so—with UK indie/bedroom pop duo Her's.
        </p>

        <p>
          Debuting with their first single "Dorothy," lead
          vocalist/guitarist Stephen Fitzpatrick and bassist/backing vocalist
          Audun Laading entered the UK indie music scene with promising musical
          proficiencies from catchy choruses to groovy bass licks. In August
          2018, Her's released their debut album{' '}
          <em>Invitation to Her's</em>, whose songs were performed during
          their U.S. tour the following year. Tragically, on their way to
          California, the band's car was hit by a drunk driver, killing the
          duo and their manager.
        </p>

        <ArticlePhoto
          src="/assets/2-Reviews/[REVIEW] Invitation to Her's_1.png"
          alt="Stephen Fitzpatrick and Audun Laading of Her's"
          caption="Stephen Fitzpatrick and Audun Laading of Her's"
          credit="Image from Hit or Heist"
          wide={true}
        />

        <p>
          Fans remember Her's as the band that could have been. While
          their time was unfairly short, their legacy lives on through the power
          of their music. As a piece of art, <em>Invitation to Her's</em>{' '}
          is a unique collage of creative instrumentation, dreamy melodies, and
          meaningful lyrics. Its musicality paints color in an otherwise dull
          space, drawing the listener to vast themes of love, identity, and
          growing up—truly an invitation to the vibrant, dreamy world of
          Her's.
        </p>

        <ArticleSection>The Dreamy Sonic Quality of Her's</ArticleSection>

        <p>
          Building off of the lo-fi, electronic-driven nature of bedroom pop,
          the magic of <em>Invitation to Her's</em> is felt through the
          interplay between digital and physical instruments. Being a two-man
          show, Her's explored various creative decisions in the vocal and
          instrumental tracks featured on their album.
        </p>

        <p>
          Each song features a simple, yet effective rhythmic foundation: a
          digital drum track (pre-programmed) and a bass track played by Audun
          Laading. Compared to utilizing live-recorded drums, digital tracks
          provide a consistent, minimalist pulse that complements the sonic
          qualities of the other instrumental tracks. Furthermore, Laading's
          bass lines slice through the high-range guitar and keys, often
          including dissonant notes that enrich the groove of the album.
        </p>

        <p>
          On the melodic end, Stephen Fitzpatrick's guitar parts often
          switch between fingerpicked and strummed, providing a tasteful dynamic
          range to each song. Instrumentals are further decorated by retro
          synthesizer embellishments that truly sell the album as a masterclass
          in bedroom pop. And of course, it would be criminal to leave
          Fitzpatrick's vocals unappraised.{' '}
          <em>Invitation to Her's</em> features strong, catchy choruses,
          making it impossible to skip a single track. Fitzpatrick's wide
          vocal range shines in tracks such as "Low Beam" and
          "She Needs Him," where he jumps from low vocal fry to sweet
          falsetto, enforcing the band's trademark sense of playfulness.
        </p>

        <p>
          This style may seem formulaic, but must not be reason to mistake{' '}
          <em>Invitation to Her's</em> as a musically bland album. The
          unique blend of jangly instrumentals and echoing vocals are
          incorporated into different styles and genres.{' '}
          <em>Invitation to Her's</em> draws inspiration from '60s
          ballads and bossa nova. The application of an effective musical
          fingerprint on distinct tracks is what elevates the album to
          consistency rather than repetitiveness.
        </p>

        <ArticleSection>Diverse Lyricism and Themes</ArticleSection>

        <p>
          If there is one thing that cannot be denied about Her's, it would
          be their readiness to explore a plethora of themes and stories in
          their lyrics.
        </p>

        <p>
          The very first track, "Harvey," is a dedication to the 1950
          James Stewart film with the same name. Its lyrics talk about a
          friendship with an invisible rabbit, who the narrator insists is real:
          "Harvey, nobody knows what I see." "Mannie's
          Smile" follows a somewhat similar story of friendship with an
          animal—it is an ode to Stephen Fitzpatrick's cat that had to be
          given away when Fitzpatrick went to university. The repeated line
          "it was me that made you pull a broken smile" accompanied by
          the nostalgic opening riff that is repeated throughout the chorus
          perfectly deepens the album's tone beyond the initial sense of
          whimsy introduced by the opening track.
        </p>

        <p>
          Perhaps by design, the next two songs—"If You Know What's
          Right" and "Carry The Doubt"—explore themes of growing
          up and identity. The former emphasizes the importance of holding onto
          dreams and not rushing into life, while the latter sees the narrator
          reflecting on the life and younger years of a peer (or, perhaps,
          family member). Her's gives ample time for these themes to be
          absorbed before "Low Beam," a song about a lone biker who has
          a hard time relating to gangs—quite the curveball from coming of age
          lyrics.
        </p>

        <p>
          The album then takes a turn from the general high energy of the first
          few tracks with "Breathing Easy," which assures the coming
          of better days following unprecedented change in one's life. The
          song itself is situated at the exact midpoint of the album, as if to
          give listeners their own time to breathe as the energy rebuilds for
          the B-side. "Blue Lips" features lyrics about cold
          characters (hence the title) in the style of a swung '60s ballad,
          similar to those of the Beatles and the Beach Boys.
        </p>

        <p>
          Inevitably, a summer-ready album featuring coming of age themes is
          bound to include songs about love, which is the exact case with
          "She Needs Him" and "Love on the Line (Call Now)."
          Given the prior themes of identity and growth, these two tracks
          provide a refreshing break from crises by mixing in good old-fashioned
          romantic pining. Despite the ever-repeated tales of hopeless romantics,
          Her's provides crushing—even deprecating—lines that preserve the
          band's take on romance as something unique to the group: "My
          heart takes up all my strength. No more can I think of them."
        </p>

        <p>
          As the album comes to an end with "Don't Think It Over"
          and "Under Wraps," the band revisits the inevitable worry
          and uncertainty that every person experiences in their life. As the
          adventure closes, Her's leaves listeners with a powerful line
          that fades and reverberates through the imaginative space created by
          their masterful album: "once it's set in motion, you will
          not be looking back."
        </p>

        <ArticleSection>A Promise Not to Carry the Doubt</ArticleSection>

        <p>
          It is rare to see a band so full of creativity and genuine fresh
          takes on what most would reduce to musical cliche. While Her's
          would have undoubtedly continued to take the UK indie world by storm,
          it is only right to recognize their tremendous musical affinity in{' '}
          <em>Invitation to Her's</em>. From energetic lo-fi
          instrumentals to a wide variety of lyrical subjects and messages, the
          debut album is reflective of an eclectic outlook on life that is both
          hopeful and cognizant of the unstoppable ups and downs that one must
          face.
        </p>

        <PullQuote>
          Whether you find yourself more stable or are admittedly uncertain of
          the road ahead, Invitation to Her's is most certainly an album
          that you must not keep under wraps.
        </PullQuote>

        <p>
          The album provides a sense of comfort by alluding to multiple facets
          of human experience, encouraging a celebration of the life that is
          only lived once. Whether you find yourself more stable or are
          admittedly uncertain of the road ahead,{' '}
          <em>Invitation to Her's</em> is most certainly an album that you
          must not keep under wraps.
        </p>

        <ArticleSpotify
          url="https://open.spotify.com/album/3w5PWzbOdhuHd2oTynfBJw?si=4LF4CFy3Qmivsj-xy05-Eg"
          title="Invitation to Her's — Her's"
          caption="Stream Invitation to Her's on Spotify."
          wide={true}
        />
      </>
    ),
  },
  {
    id: 'review-08',
    orbColor: '#FB7185',
    ringColor: '#C9DF76',
    artist: 'K/DA',
    genre: 'K-Pop / Electronic',
    reviewType: 'album',
    heroImage: '/assets/2-Reviews/[REVIEW] FIRESTARTER_1.png',
    subtext: 'EP REVIEW • VIRTUAL K-POP',
    articleTitle: 'Arson in Heels',
    author: 'Paolo De Leon',
    authorImage: '/assets/3-Member about/[MEMBER] Paolo De Leon.png',
    authorBio:
      "Paolo worked on Chromesthesia's visual identity and brand system, translating diverse sonic moods into bold editorial graphics.",
    wrappedPlatform: 'spotify',
    wrappedUrl: 'https://open.spotify.com',
    onRepeatUrl: 'https://open.spotify.com',
    date: 'December 5, 2026',
    rating: 8.8,
    albumInfo: {
      album: 'FIRESTARTER',
      year: '2026',
      standoutTracks: [
        'FIRESTARTER',
        'WATCH ME',
        'NEVER GOING BACK',
        'GIRLS',
      ],
    },
    content: (
      <>
        <p>
          When we think of K-pop, some groups come to mind: Twice, Black Pink,
          BTS, and New Jeans, but rarely does anyone bring up the girl group
          that took the internet by storm in 2018: K/DA. K/DA, unlike their real
          and physical counterparts, are a virtual and fictional girl group.
          Their origins lie in the fantastical world of League of Legends, where
          they find themselves as popstars. Their discography and style mainly
          take inspiration from modern K-pop, and that's largely attributed
          to the dominant prevalence of League of Legends in South Korea. These
          K-pop roots play a massive influence in the style of their music. The
          beats, melody, and bass are optimized for choreographed performances
          and flare.
        </p>

        <ArticlePhoto
          src="/assets/2-Reviews/[REVIEW] FIRESTARTER_1.png"
          alt="K/DA group visual"
          caption="K/DA"
          credit="Image from Riot Games"
          wide={true}
        />

        <p>
          <em>Firestarter</em> is K/DA's answer to 6 years of silence and
          anticipation. The EP excites the listener with the trap-dance kpop
          fusion that the group is known for. This means fast beats,
          synthesizers, and lots of energy. While listening to the EP I've
          found myself bobbing my head and tapping my leg to the very catchy and
          addictive beats throughout.
        </p>

        <ArticlePhoto
          src="/assets/2-Reviews/[REVIEW] FIRESTARTER_2.png"
          alt="K/DA Firestarter visual"
          caption="K/DA — FIRESTARTER"
          credit="Image from Riot Games"
          wide={true}
        />

        <p>
          "FIRESTARTER" is a very catchy and empowering title track.
          The track features synthesizers, beats, brass sounds, and some unique
          sound effects. Throughout the song, the listener feels fired up (pun
          intended). The lyrics create this sense of chaos, notably with
          language such as "I'm a firestarter, crazy, out of
          order" and other lines that convey similar vibes. The chorus is
          annoyingly catchy after the first few listens, so much so, that
          I've found myself humming along.
        </p>

        <p>
          "WATCH ME" is the second song on the EP and features a beat
          and bass heavy nature with themes of confidence and charisma. Lyrics
          such as "runnin' circles round these dudes" and
          "on your radar, can't look away" make the listener feel
          a stronger sense of empowerment than "FIRESTARTER". The song
          makes the listener feel like someone walking down the runway in a
          fashion show.
        </p>

        <p>
          "NEVER GOING BACK" is performed by the G-IDLE members of
          K/DA (Miyeon and Soyeon) and features themes surrounding change and
          evolution. The beat and synthesizers take center stage in the song and
          feature a fast tempo like the rest of the EP. The lyrics speak of
          "never going back" and not being afraid, giving the listener
          this sense of breaking-free while listening. I appreciate that the song
          offers something different from the other two.
        </p>

        <p>
          "GIRLS" is the last song in the EP, and offers a very
          feminine and empowering track. The lyricism is very similar to
          "WATCH ME" with lots of repetition. This style seems more
          reminiscent of modern K-pop, which I'm largely impartial to. With
          that said, I can feel that sense of confidence and freedom instilled
          while listening to the song.
        </p>

        <PullQuote>
          Overall, FIRESTARTER is effective in screaming "I am here,"
          to fans and listeners who may have forgotten about K/DA.
        </PullQuote>

        <p>
          Overall, <em>FIRESTARTER</em> is effective in screaming "I am
          here," to fans and listeners who may have forgotten about K/DA.
          As a longtime fan, I enjoyed every song and the comeback of the group.
          The fiery and dangerous themes pair well with the compositions.
        </p>

        <p>
          One thing I want to take note of is the change in the voices behind
          some of the members. K/DA has always been a character first-voice
          second group. Some fans have offered hate and criticism at the change
          in vocals, but I understand why it was necessary. Because the group
          has been inactive for so long, it's understandable why the same
          cast cannot be kept, and while I did favor some of the older vocals,
          the current artists sing amazingly in every song of the EP.
        </p>

        <ArticleVideo
          url="https://youtube.com/playlist?list=OLAK5uy_mspJKZ25TV32cAhLcJi40QtsihifLQ_oM&si=cyzAuys_cSnsdsm6"
          title="FIRESTARTER — K/DA"
          caption="Listen to K/DA's FIRESTARTER EP on YouTube."
          wide={true}
        />
      </>
    ),
  },
  {
    id: 'review-09',
    orbColor: '#38BDF8',
    ringColor: '#F5A3C7',
    artist: 'JENNIE',
    genre: 'K-Pop / R&B',
    reviewType: 'album',
    heroImage: '/assets/2-Reviews/[REVIEW] Ruby_1.png',
    subtext: 'ALBUM REVIEW • SOLO DEBUT',
    articleTitle: 'A Ruby in the Rough: A Debut Album by JENNIE',
    author: 'Lina Syjueco',
    authorImage: '/assets/3-Member about/[MEMBER] Lina.png',
    authorBio:
      'Her favorite artists are Justin Bieber and Olivia Rodrigo. And if not listening to music, you can find her asleep.',
    wrappedPlatform: 'apple',
    wrappedUrl: 'https://music.apple.com',
    onRepeatUrl: 'https://open.spotify.com',
    date: 'December 5, 2026',
    rating: 9.2,
    albumInfo: {
      album: 'Ruby',
      year: '2025',
      standoutTracks: [
        'like JENNIE',
        'Handlebars (feat. Dua Lipa)',
        'ExtraL (feat. Doechii)',
        'Mantra',
        'ZEN',
      ],
    },
    content: (
      <>
        <PullQuote>
          Diamonds are rare, yes—but rubies, they make you want even more.
        </PullQuote>

        <p>
          When it comes to solo debuts, no other fandom is quite as critical as
          the world of k-pop. Having first debuted with "Solo" back in
          2018, the news that Jennie would be coming back, not as a soloist
          under her group, BLACKPINK, but as a fully solo artist with no company
          to hold her back; the excitement, the expectations, and the pressure
          were evident. Nobody really knew what it was they were expecting from
          Jennie as an artist, but they knew they expected greatness befitting
          her celebrity status and trendsetter reputation—and by all accounts,
          for a solo debut album, she delivered exactly what she should have, a
          clear statement of her artistry and sound. The album, <em>Ruby</em>,
          named after herself and her popular nickname, Jennie Ruby Jane, is a
          passion project that clearly had a statement to make and did just that.
          The collection of 15 songs, with 5 features amongst them, showcases
          many strengths, new and old—and perhaps, most importantly, a
          willingness to explore and evolve.
        </p>

        <p>
          Jennie has always been known as a very talented individual, from her
          rookie idol days in Korea to headlining Coachella with her members,
          she's received endless praise for her fierceness and her ability
          to perform with a certain edge and confidence, just above her peers.
          This fiery persona she's lived as a celebrity is evident in
          "like JENNIE," where the addictive hip-hop beat, drum loop,
          and bouncing synths could make even the most anti-dancer bust a move
          while the self-referential chorus and spitting Korean rap remind
          everyone else of the k-pop star that she is.
        </p>

        <p>
          The album then takes a turn to a blend of R&B, rap, and pop. The
          song directly after "like JENNIE" is "start a war,"
          a song with an almost dreamy, faded, and in-the-city-at-night quality
          to both its vocals and instrumental. It's slow and soft in its
          verses, only slightly speeding up when the chorus is delivered in an
          almost-rap. The slow R&B beats alongside a subtle electric guitar
          and melancholic keyboard, the song is a slow and steady head-nodder
          with no real peak—its intensity and pace staying relatively the same
          all throughout. For a song about an almost toxic, possessive, and
          protective love, the lack of real climax gives the song a quality of
          true slow-burn.
        </p>

        <p>
          "Handlebars" featuring Dua Lipa continues the slow tempo of
          "start a war" with none of the melancholy. Instead, the song
          has a certain effortless, carefree feel with funky sounding bass and
          disco influence. The lyrics describe the reality of being a lover who
          falls too fast, yet the delivery comes off cheeky and light-hearted
          with an accompanying sound reminiscent of a Thursday afternoon at the
          mall after school set in the 90s.
        </p>

        <p>
          The album then takes listeners back to the gritty, hip-hop sound it
          started with but with a deeper, sounder bass and tempo for "with
          the IE (way up)". The song nods to Jennifer Lopez's
          "Jenny from the Block" and utilizes the beat to deliver a
          sassy, spoken rather than sung message of dominance, a cocky flex
          against those who have something to say about her. The song utilizes a
          funky disco riff and literal heavy breathing to deliver a true
          on-the-town, siren-driving feel.
        </p>

        <p>
          "ExtraL" shifts the album into women-empowerment. With
          stuttering hi-hats, aggressive bass, powerful high-speed raps from
          both Doechii and Jennie, and distorted shouting ad-libs in the
          background, the hook "Do my ladies run this?" stands out as
          an anthem for women to feel in-charge. The song follows into
          "Mantra," another song in the album that is an evident anthem
          for the girls. With cheeky lines like "This that pretty girl
          mantra" and "Pretty girls don't do drama, unless we
          wanna" alongside even cheekier sounding claps and bouncing beats
          with a chill, calm quality, makes the song repeatable and easy to
          listen to.
        </p>

        <ArticlePhoto
          src="/assets/2-Reviews/[REVIEW] Ruby_1.png"
          alt="JENNIE — Ruby promotional portrait"
          caption="JENNIE — Ruby (2025)"
          credit="Image from Genius"
          wide={true}
        />

        <p>
          "Love Hangover" featuring Dominic Fike is one of the songs on{' '}
          <em>Ruby</em> with interesting production. The song is mellow, dreamy,
          and intimate with soft harmonies and whispered notes, the smoothness
          of it all giving a sense of late-night-drive-on-a-hill. At first
          listen, the production choices stand out more than the actual song,
          but continued listening allows for the raw, almost angelic tone to
          stick and gain new appreciation for the song.
        </p>

        <p>
          "ZEN" is one of those songs that you don't expect to
          want to listen to again, but find yourself coming back to it for the
          pure feeling of power. The song starts with an immediate, noticeable
          turn back to sheer power. The subtle synths alongside heavy bass and
          industrial percussion build tension with the softer pre-chorus into
          the explosive, hypnotic chorus. The stuttering effects afterwards
          immerses the listener into the overdosing feeling of sheer power.
        </p>

        <p>
          The power then once again fades into a slow R&B with "Damn
          Right" featuring Childish Gambino and Kali Uchis. The song is
          almost sensual, the delivery of the lyrics soft and barely spoken,
          instead floating on top of the track. The production itself is simple
          and is carried by Jennie, Kali Uchis, and Childish Gambino's
          delivery of the lines and groove. It is the album's most true to
          R&B song.
        </p>

        <p>
          "F.T.S" is a rare admission of vulnerability from Jennie, a
          first in being an actual response to the negativity she receives being
          in the public eye. The production takes a backseat in this song with
          only the presence of eerie and low synths and sparse beats, letting
          Jennie's strong vocals carry and cut through the song. Overall,
          it sounds like a sigh of exasperated relief after a long period of
          pretending. "Filter" also follows the same softer, this time
          more interesting, production and stand-out carrying vocals, the song
          itself is almost weird to listen to—it's jarring in its build up
          and shifts beats suddenly, its lyrics leaving listeners in a
          contemplative headspace.
        </p>

        <p>
          "Seoul City" is another slow song, groovy and moody—it's
          immersive in the way that the production carries listeners into the
          space of a blurred night in Seoul City. The vocals are soft, layered,
          and dreamy. The use of breathing and gasping (a common thing throughout
          the album) makes the song feel both a little cheeky and even, perhaps,
          sensual.
        </p>

        <p>
          "Starlight" is definitely deceiving at first, starting off
          as a soft, emotional, ballad before an upbeat percussion enters the
          song and turns the almost-ballad into another song with interesting
          production choices. The song becomes upbeat and high-energy, and ends
          almost abruptly—leaving the listener with a sense of being cut off
          mid-bop.
        </p>

        <p>
          The last song on <em>Ruby</em> is "twin," the only mainly
          acoustic song on the album, and like "F.T.S," there's a
          sense of vulnerability in the song, in the lyrics and simple guitar
          chords in the background. Jennie's raw and organic sounding
          vocals stand alongside the guitar chords as the song grows quieter
          and quieter—ending the album with a melancholic, almost regretful
          silence.
        </p>

        <p>
          Overall, <em>Ruby</em> isn't just an album filled with many
          catchy, well-produced, and successful songs. It's a statement of
          artistry and sound, evidence of range beyond what people already knew
          she was capable of, and proof of more to come.
        </p>

        <ArticleSpotify
          url="https://open.spotify.com/album/1vWMw6pu3err6qqZzI3RhH?si=UFRLVRt7TougPYzA8YwlgA"
          title="Ruby — JENNIE"
          caption="Stream Ruby by JENNIE on Spotify."
          wide={true}
        />
      </>
    ),
  },
];

export default function App() {
  const [page, setPage] = useState('home');
  const [selectedReviewId, setSelectedReviewId] = useState(null);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (['home', 'about', 'awards', 'reviews'].includes(hash)) {
        setSelectedReviewId(null);
        setPage(hash);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const activeReview = REVIEWS.find((item) => item.id === selectedReviewId);

  const goHome = () => {
    window.location.hash = 'home';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setSelectedReviewId(null);
    setPage('home');
  };

  const goReviews = () => {
    window.location.hash = 'reviews';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setSelectedReviewId(null);
    setPage('reviews');
  };

  const goAbout = () => {
    window.location.hash = 'about';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setSelectedReviewId(null);
    setPage('about');
  };

  const goAwards = () => {
    window.location.hash = 'awards';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setSelectedReviewId(null);
    setPage('awards');
  };

  const openArticle = (id) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setSelectedReviewId(id);
    setPage('article');
  };

  if (page === 'home') {
    return (
      <HomePage
        reviews={REVIEWS}
        onSelectReview={openArticle}
        onNavigateHome={goHome}
        onNavigateReviews={goReviews}
        onNavigateAbout={goAbout}
        onNavigateAwards={goAwards}
      />
    );
  }

  if (page === 'about') {
    return (
      <AboutUsPage
        reviews={REVIEWS}
        onSelectReview={openArticle}
        onNavigateHome={goHome}
        onNavigateReviews={goReviews}
        onNavigateAbout={goAbout}
        onNavigateAwards={goAwards}
      />
    );
  }

  if (page === 'awards') {
    return (
      <PeoplesChoicePage
        onNavigateHome={goHome}
        onNavigateReviews={goReviews}
        onNavigateAbout={goAbout}
        onNavigateAwards={goAwards}
      />
    );
  }

  if (page === 'reviews' || !activeReview) {
    return (
      <MusicReviewsPage
        reviews={REVIEWS}
        onSelectReview={openArticle}
        onNavigateHome={goHome}
        onNavigateReviews={goReviews}
        onNavigateAbout={goAbout}
        onNavigateAwards={goAwards}
      />
    );
  }

  return (
    <ReviewArticleTemplate
      reviewType={activeReview.reviewType}
      heroImage={activeReview.heroImage}
      subtext={activeReview.subtext}
      articleTitle={activeReview.articleTitle}
      author={activeReview.author}
      authorImage={activeReview.authorImage}
      authorBio={activeReview.authorBio}
      wrappedPlatform={activeReview.wrappedPlatform}
      wrappedUrl={activeReview.wrappedUrl}
      onRepeatUrl={activeReview.onRepeatUrl}
      date={activeReview.date}
      rating={activeReview.rating}
      albumInfo={activeReview.albumInfo}
      liveInfo={activeReview.liveInfo}
      onNavigateHome={goHome}
      onNavigateReviews={goReviews}
      onNavigateAbout={goAbout}
      onNavigateAwards={goAwards}
    >
      {activeReview.content}
    </ReviewArticleTemplate>
  );
}