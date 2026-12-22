export const SHOW = {
  spotify: 'https://open.spotify.com/show/09tDwQ4JnctsSYOvv08yKv',
  apple: 'https://podcasts.apple.com/us/podcast/embrace-conversation/id1599584716',
  youtube: 'https://www.youtube.com/@embracethecommunity',
}

// Newest first. The first entry fills the "latest episode" card. Episode links fall back to the
// show page until the platform lists the episode (Apple had not picked up Ep 1 on 30 Nov 2026).
export const EPISODES = [
  {
    num: '01',
    title: 'The why behind Embrace',
    who: 'with Courtney King',
    blurb: "Courtney talks through where Embrace came from and what's coming next. From here it's a guest every episode... because everyone has something to teach you if you're willing to listen & learn.",
    short: "Where Embrace came from, what it will cover, and what's next for the podcast.",
    wide: '/podcast/ep01-wide.jpg',
    square: '/podcast/ep01-sq.jpg',
    alt: 'Courtney recording Episode 1',
    spotify: SHOW.spotify,
    apple: SHOW.apple,
    youtube: 'https://youtu.be/15AUgsRuYOU',
  },
]
