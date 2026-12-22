export const SHOW = {
  spotify: 'https://open.spotify.com/show/09tDwQ4JnctsSYOvv08yKv',
  apple: 'https://podcasts.apple.com/us/podcast/embrace-conversation/id1599584716',
  youtube: 'https://www.youtube.com/@embracethecommunity',
}

// Newest first. The first entry fills the "latest episode" card. Episode links fall back to the
// show page until the platform lists the episode (Apple had not picked up Ep 1 on 30 Nov 2026).
export const EPISODES = [
  {
    num: '03',
    title: 'Taking a break from drinking in your 20s',
    who: 'with Olivia Clare',
    blurb: 'One glass turns into a bottle, and a board game night for two somehow needs two bottles. Courtney and Olivia Clare talk about taking a break from drinking, friends who get weird about it, and how one question from a therapist led Olivia back to work she loves.',
    short: 'Taking a break from drinking, friends who get weird about it, and finding work you love.',
    wide: '/podcast/ep03-wide.jpg',
    square: '/podcast/ep03-sq.jpg',
    alt: 'Olivia Clare recording Episode 3',
    spotify: 'https://open.spotify.com/episode/2MwYPeqarL4CuTa4X9pqDK',
    apple: 'https://podcasts.apple.com/us/podcast/taking-a-break-from-drinking-in-your-20s/id1599584716?i=1000808777395',
    youtube: 'https://youtu.be/LVXTG0e_sS8',
  },
  {
    num: '02',
    title: 'Navigating adult friendships',
    who: 'with Anthony Phai',
    blurb: "Friendships drift, blow up or just go quiet, and you're left wondering if it was you. Anthony Phai, psychotherapist in training and case leader at Oranga Tamariki, talks through relationship breakdowns, what we owe our friends, second chances, and why open conversations are so important.",
    short: 'What we owe our friends, second chances, and why open conversations are so important.',
    wide: '/podcast/ep02-wide.jpg',
    square: '/podcast/ep02-sq.jpg',
    alt: 'Anthony Phai recording Episode 2',
    spotify: 'https://open.spotify.com/episode/46dK6bAiudGU7E0zngsfZU',
    apple: 'https://podcasts.apple.com/us/podcast/navigating-adult-friendships/id1599584716?i=1000806154393',
    youtube: 'https://youtu.be/_aAEXT7FV6Y',
  },
  {
    num: '01',
    title: 'The why behind Embrace',
    who: 'with Courtney King',
    blurb: "Courtney talks through where Embrace came from and what's coming next. From here it's a guest every episode... because everyone has something to teach you if you're willing to listen & learn.",
    short: "Where Embrace came from, what it will cover, and what's next for the podcast.",
    wide: '/podcast/ep01-wide.jpg',
    square: '/podcast/ep01-sq.jpg',
    alt: 'Courtney recording Episode 1',
    spotify: 'https://open.spotify.com/episode/3PstUgociVRlsUpGiuYvSo',
    apple: 'https://podcasts.apple.com/us/podcast/the-why-behind-embrace-co/id1599584716?i=1000804823080',
    youtube: 'https://youtu.be/15AUgsRuYOU',
  },
]

// Episodes that are ready but not public yet. On release, add their links and move them to the top of EPISODES.
export const UPCOMING = []
