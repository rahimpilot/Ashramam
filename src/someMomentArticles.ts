/** Photo + story articles inside Some Moments.
 *
 * Curated pipeline, same as the videos: Ray sends the picture + title + story
 * text, Muse proofreads (keeping his voice and jokes) and publishes here.
 * Add one entry below per article — newest first.
 */

export interface MomentArticle {
  slug: string;
  title: string;
  /** Bundled photo — shown on the card and at the top of the article.
   *  Optional: an article can go live before its photo arrives (Ray sends
   *  the picture later); the card shows a "Photo coming soon" tile. */
  image?: string;
  /** Extra photos inside the story, each shown after the paragraph at
   *  index `after` (0-based). Ray: one title picture, the rest in the body. */
  bodyImages?: { src: string; after: number }[];
  /** Story paragraphs, in order. */
  paragraphs: string[];
}

export const MOMENT_ARTICLES: MomentArticle[] = [
  {
    slug: 'hyder-mohammed-man-of-love',
    title: 'Hyder Mohammed (Man of Love)',
    image: '/images/hyder-mohammed-man-of-love.jpg',
    bodyImages: [
      { src: '/images/hyder-mohammed-man-of-love-food.jpg', after: 1 },
      { src: '/images/hyder-mohammed-man-of-love-table.jpg', after: 1 },
      { src: '/images/hyder-mohammed-man-of-love-suitcase.jpg', after: 2 },
    ],
    paragraphs: [
      'That was Hyder\u2019s last day in Bangalore after college. He had just got back from Goa, and that night we went out to the bar and chilled for a bit.',
      'The next day, he surprised us with his traditional Mappila cooking \u2014 neychor, parippu curry, and chicken fry \u2014 all while high on Lab and weed.',
      'Then we got to click a picture with him before dropping him off at Majestic Railway Station. That was 17 years ago.',
    ],
  },
  {
    slug: '350000-kilometres-of-love',
    title: '350,000 Kilometres of Love',
    image: '/images/350000-kilometres-of-love.jpg',
    paragraphs: [
      'Some men trade in a vehicle. Hyder said goodbye to a relationship. After more than 350,000 kilometres together, Mohamed Hyder has finally traded in his old GMC Sierra \u2014 and driven home in a brand-new Sierra Ultimate. Black. Neat. Gleaming. The kind of truck that makes other trucks slow down just to look.',
      'To understand this moment, you must understand the old Sierra. Hyder did not use that truck. He romanced it. He cared for it like a first love \u2014 washed it, pampered it, spoke to it kindly at petrol stations. 350,000 kilometres is not mileage. That is a marriage certificate.',
      'Hyder has always been a lover of American cars. Also, if we are being honest, a naughty lover in general. Back in high school he watched all parts of Naughty America \u2014 every single part, with the dedication other students gave to mathematics. But that is a different story. We will talk about it later. For sure.',
      'And before the Sierra, there was the legend: his Dodge Charger. That car has been driven more kilometres than any Dodge used by highway cops across all the counties \u2014 and those cops drive for a living. The company is reportedly so impressed that they are in discussions with the current owner to take the car away and keep it in their museum, for public appearance. Imagine it: families will one day pay to stand beside Hyder\u2019s old Charger and read a plaque. The plaque will not mention the naughty parts.',
      'But the museum is not getting everything. Hyder has transferred the very same number plate from the Charger onto the new Sierra. The car may one day sit behind glass \u2014 the plate stays on the road, exactly where it belongs. Now the Ultimate has arrived, and we all know what happens next: Hyder will romance this truck exactly like he romanced the Dodge, and the Sierra before it. Some men collect cars. Hyder collects love affairs with V8 engines.',
      'So here is to you, Hyder \u2014 wishing you all the naughty best with your new upgrade. May the roads be long, the tank be full, and the romance be exactly the way you like it: like you always do, and like you always like to be done. \uD83D\uDE97\uD83D\uDE02',
    ],
  },
  {
    slug: 'life-is-all-about-sex',
    title: 'Life Is All About Sex',
    image: '/images/life-is-all-about-sex.jpg',
    paragraphs: [
      'Hyder took the mic, looked out at the respected members of the Ashramam, and announced tonight\u2019s topic. What followed was pure Hyder.',
      'Dear respected members of the Ashramam\u2026 \uD83D\uDE4F\uD83D\uDE02 Tonight\u2019s topic is: \u201CLife is all about sex.\u201D Finally, a subject for which this group has unlimited opinions and absolutely no reliable statistics.',
      'Look at the effort humans put in. Gym memberships, expensive perfumes, fancy cars, carefully selected profile pictures\u2026 all that investment just to hear: \u201CYou\u2019re like a brother to me.\u201D \uD83D\uDE02',
      'We say, \u201CI\u2019m working on myself.\u201D Wonderful. But why does this personal development accelerate immediately after meeting someone attractive? A man will ignore his doctor\u2019s advice to walk for twenty minutes, but if someone says, \u201CNobody\u2019s home,\u201D suddenly he can cross three emirates without a break. \uD83D\uDE97\uD83D\uDE02',
      'And the confidence! We cannot decide what to order for dinner, but at midnight we\u2019re sending, \u201CI know exactly what you need.\u201D Brother, you don\u2019t even know your own shirt size.',
      'So yes, desire is a powerful motivator. It has inspired poetry, music, fitness \u2014 and some truly terrible decisions. Thank you. Please collect your wisdom at the exit and leave your browsing history out of the discussion. \uD83C\uDFA4\uD83D\uDE02',
    ],
  },
  {
    slug: 'always-charmer',
    title: 'Always Charmer',
    image: '/images/always-charmer.jpg',
    paragraphs: [
      'Some people grow up. Asif Madheena simply refused. He lived his youth like no one else did \u2014 Kochi, Punnayoor, Attupuram, Dubai \u2014 and everywhere he went, the fun followed him. Or maybe he followed the fun. With Asif, it was always hard to tell who was chasing whom.',
      'Back in Vadakkekad and Punnayoor, Asif was the security for his own partyhood \u2014 and what a partyhood it was. He never travelled alone: he had assistants to drive him around, take care of him, and do anything for him. He led a whole young generation, and he took care of them like anything \u2014 feeding them alcohol, leisures, and more leisures. Only leisures. Let\u2019s not get into detail\u2026',
      'This picture? This is Asif right after one of those naughty, nice moments. Look at that smile. That is the smile of a man who has just had the time of his life and is already planning the next one. That was Asif \u2014 and that is Asif. Some things never change, and honestly, we would not want them to.',
      'And he was always popping up at the Sensorium boys\u2019 place in Thrissur, for various reasons. Good friends meet each other, right? Right. Asif was \u2014 and always has been \u2014 a gem. The kind of friend who makes every ordinary day feel like a celebration.',
    ],
  },
  {
    slug: 'hyder-in-mosque',
    title: 'Hyder in Mosque',
    image: '/images/hyder-in-mosque.jpg',
    paragraphs: [
      'Nobody saw this coming. Not us, not Doha, and definitely not Hyder himself. There he was \u2014 Mohammed Hyder, of all people \u2014 walking towards a mosque in Doha, looking for all the world like a man on his way to pray. Accident? Mistake? A wrong turn on the way to somewhere far more Hyder? We may never know.',
      'To be fair, Hyder visits Doha often. Officially, it is business. Unofficially, it is also where his partners-in-crime live \u2014 his naughty Umrah friends, the ones who finish Umrah and immediately flee to Goa, Thailand, Colombo, and wherever else the fun is hiding. Some people collect air miles. This crew collects escapes.',
      'Ask them what they believe in and you will get a shrug. They are neither religious nor atheist \u2014 they simply have not decided yet, and they are in no hurry to. One thing they do know: they want fun, and they want naughtiness. Preferably both. Preferably soon.',
      'And now Hyder is off again \u2014 another Umrah trip, he says. Nobody is betting against the second half of that sentence: Umrah first, a leisure trip right after. For sure. With Hyder, the pilgrimage is real. The holiday after it is just\u2026 also real.',
    ],
  },
  {
    slug: 'roy-is-back-in-instagram',
    title: 'Roy Is Back in Instagram',
    image: '/images/roy-is-back-in-instagram.jpg',
    paragraphs: [
      'Riyaz Ummer is back on Instagram. After staying away from social media for a long, long time, the man himself has finally returned \u2014 and not quietly, either. Stories, reels, posts\u2026 the full comeback tour is officially on.',
      'For years, whenever anyone mentioned a video on Facebook, Riyaz had one answer ready, delivered with maximum sarcasm: \u201cSorry bro, I am not in FB anymore.\u201d Mehroof, Asif, Marzook, Nias \u2014 everyone who dared to ask the same question again got the same treatment. Riyaz would throw the question right back at them, repeating their own concern with a perfectly straight face, just to watch them squirm.',
      'And now? Now he is the one posting. The man who was \u201cnot in FB anymore\u201d is suddenly all over Instagram \u2014 stories every day, reels, posts, the works. The bullying has officially gone full circle: now the friends get to ask him, \u201cBro, did you see my story?\u201d \u2014 and wait for his answer.',
    ],
  },
  {
    slug: 'team-sensorium',
    title: 'Team Sensorium',
    image: '/images/team-sensorium.jpg',
    paragraphs: [
      'They called themselves Team Sensorium \u2014 three guys who lived together in some random galli of Thrissur, and were, to put it politely, completely non-predictable. Chilling, funny, and always up to something. Their flat was basically an open house \u2014 friends were welcomed in for all kinds of unusual activities. Shylock, as usual, appointed himself the accounting manager of the house, and somehow ended up managing the other two guys as well.',
      'The three of them had their own circle of good friends to hang out with and go on trips with, and the good times just kept rolling. Their friendship was ridiculously strong \u2014 built entirely on fun. And when it actually mattered, they stood by each other through everything, no matter the situation.',
      'Then came the incident that made them village-famous. One fine day, one of the guys went riding his Yamaha drunk, with his Mangalore partner in crime \u2014 and ended up literally smooching a stone. The whole village heard about it. Those were the days. The guys became too famous.',
      'Back at Sensorium, they played together, ate together, sang together \u2014 etcetera, etcetera, etcetera. One of the guys was smart enough to \u201cscore\u201d stuff whenever the situation demanded, and that story is famous in the village too. Jokes apart \u2014 they are true friends. They don\u2019t meet each other much these days, but they still cherish those naughty times from their younger, wilder days.',
    ],
  },
  {
    slug: 'soccer-players',
    title: 'Foot Ball Players',
    image: '/images/soccer-players.jpg',
    paragraphs: [
      'Those were the days \u2014 Ashramam used to play football hard until late into the night, all in the name of fun and health. And on the way back home, there was always the mandatory pit stop at Eepan and the Kadavu restaurant. This went on for quite a while, and we kept calling the whole thing \u201chealthy\u201d \u2014 because, hey, we were playing soccer every now and then\u2026 even though we broke Bruno\u2019s leg and split Hyder\u2019s lip along the way. No big deal.',
      'The court itself was not exactly friendly either. Maharoof and the Barsha boys suggested a concrete court \u2014 the kind of surface no sane person would risk playing on. But Ashramam, ever the optimists, decided that concrete was the perfect place for soccer. At one point we finally admitted to ourselves that this was going to end badly, so we stopped playing\u2026 and decided to spend more time at the Eepan stop and Kadavu instead.',
    ],
  },
];
