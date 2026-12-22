// Positive News, the permanent page at /columns/positive-news. One entry per week, newest first.
// The first entry is "this week". Older entries become the "Past weeks" archive at /columns/positive-news/<week>.
//
// Weekly update (full steps in C:\Projects\Embrace\directives\positive_news_web.md):
//   1. Copy the week's photos from outputs/social-mocks/happy-news/img/ into public/columns/positive-news/.
//   2. Add a new entry at the TOP of WEEKS: week, posted, then paste `cover` and `stories` straight
//      from the HN object in that week's positivenews-YYYY-Www.html. Leave the copy exactly as posted.
//   3. Photo paths stay as the carousel writes them ('img/x.jpg'). photoSrc() points them at public/columns/positive-news/.
//
// Story fields (same as the carousel's HN object):
//   lead = small line above the headline, head = the headline, body = the plain sentence(s),
//   outlet + date = the source line (linked to url), photo + pos = picture and crop,
//   credit = photo credit, tone = panel colour: yellow, white, cream (or pink, retired on the carousel).
// Fields the page ignores (title, sub, handle, preview, closer, credShadow) can be pasted in or left out.
// Optional cover.heroPos sets the crop of the wide page header (default '50% 45%': the sky under the title, the horizon below it).

export const WEEKS = [
  {
    week: '2026-W51',
    posted: '17 Dec 2026',
    cover: { photo: 'img/w51-cover-6.jpg', pos: '50% 50%' },
    stories: [
      { lead: "At 81, a Cairns great-grandmother has made it to", head: 'Everest Base Camp.',
        body: "Roslyn Hansford trained for two years on the trails around Cairns, then trekked 132km up to 5,364 metres with her son-in-law and her 26-year-old granddaughter. She may now be the oldest woman ever to do it, and she says it was wonderful!",
        outlet: 'ABC News', date: '16 Dec 2026', url: 'https://www.abc.net.au/news/2026-12-16/queensland-great-grandmother-oldest-woman-everest-base-camp-hike/107486962',
        photo: 'img/w51-everest-trail.jpg', pos: '50% 50%', credit: 'Pexels', tone: 'yellow' },
      { lead: "Told he would likely never walk again, Kai Colless became a", head: 'world champion.',
        body: "At 15, Kai needed 14 hours of emergency surgery after a rare condition made his spinal cord swell, and doctors said he would probably never walk again. Four months after leaving hospital he won his first para surfing event, and at 20 he has now won the world title four years in a row.",
        outlet: 'ABC News', date: '13 Dec 2026', url: 'https://www.abc.net.au/news/2026-12-13/kai-colless-para-surf-champion/107483446',
        photo: 'img/w51-surf-sunset.jpg', pos: '50% 70%', credit: 'Pexels', tone: 'white' },
      { lead: "Soon you will be able to do your cervical screening test at", head: 'home.',
        body: "From 2028, women aged 25 to 74 who are due for screening can get a free kit sent in the post, with a prepaid envelope to send it back. It is a $113 million federal program, part of Australia's goal to eliminate cervical cancer by 2035.",
        outlet: 'ABC News', date: '15 Dec 2026', url: 'https://www.abc.net.au/news/2026-12-15/cervical-cancer-home-screening-option/107500974',
        photo: 'img/w51-envelope.jpg', pos: '50% 40%', credit: 'Pexels', tone: 'cream' },
      { lead: "Four locals entered Whakatāne in a global ranking of", head: 'happy cities.',
        body: "Rob, Doug, Dave and Maurice answered 64 questions in two weeks, and their town came in 234th in the world, scoring best on air quality and access to nature. The organisers say it was the first entry they have ever had from residents rather than a council or consultants.",
        outlet: 'RNZ', date: '13 Dec 2026', url: 'https://www.rnz.co.nz/news/community/3189098/whakatane-on-the-map-as-one-of-world-s-happiest-cities',
        photo: 'img/w51-nz-beach.jpg', pos: '50% 50%', credit: 'Pexels', tone: 'yellow' },
      { lead: "An Auckland family's Christmas trees are now sold for", head: 'charity.',
        body: "The Masons started Jolly Jim's Christmas Trees in their driveway in 2022 to teach their kids Lily and Max about business. Now all the proceeds go to the Auckland City Mission and the Kindness Collective, and they are on track to sell 300 trees this year, up from about 200!",
        outlet: 'RNZ', date: '15 Dec 2026', url: 'https://www.rnz.co.nz/news/community/3223354/family-s-christmas-tree-sales-bring-cheer-to-families-in-need',
        photo: 'img/w51-tree-stall.jpg', pos: '50% 55%', credit: 'Pexels', tone: 'white' },
      { lead: "A teen who gave away his Make-A-Wish has now won an", head: 'award.',
        body: "In March, 14-year-old Jude Baker used his wish on backpacks, sleeping bags and hot meals for more than 300 people experiencing homelessness. Make-A-Wish has since given him its Infinite Wish Award, and about 1,400 people have donated almost $65,000 for a family holiday.",
        outlet: 'Good News Network', date: '15 Dec 2026', url: 'https://www.goodnewsnetwork.org/teen-make-a-wish-feeds-homeless-gofundme/',
        photo: 'img/w51-food-box.jpg', pos: '50% 50%', credit: 'Pexels', tone: 'cream' },
      { lead: "NASA's newest space telescope has sent back its first", head: 'photos.',
        body: "The Roman Space Telescope captured a billion-pixel image of the Carina Nebula, where new stars are forming, and a view of 300 million stars at the centre of the Milky Way. One Harvard astrophysicist called it \"a perfect Christmas gift. And it came early.\"",
        outlet: 'ABC News', date: '8 Dec 2026', url: 'https://www.abc.net.au/news/science/2026-12-08/nasa-releases-first-images-from-roman-telescope/107470898',
        photo: 'img/w51-roman-carina.jpg', pos: '50% 50%', credit: 'NASA, STScI, Caltech/IPAC', tone: 'yellow' },
      { lead: "A squirrel ambushing an owl is this year's funniest", head: 'wildlife photo.',
        body: "Kevin Lohman caught the moment a squirrel leapt at a young great horned owl in Santa Cruz, California, and it beat 10,000 entries from 112 countries. He says he had no idea the squirrel was even there until it jumped into the frame!",
        outlet: 'ABC News', date: '10 Dec 2026', url: 'https://www.abc.net.au/news/2026-12-10/winners-comedy-wildlife-photo-awards-2026/107482818',
        photo: 'img/w51-squirrel-leap.jpg', pos: '50% 50%', credit: 'Pexels', tone: 'white' },
    ],
  },
  {
    week: '2026-W50',
    posted: '9 Dec 2026',
    cover: { photo: 'img/cover-opt-8.jpg', pos: '50% 50%', heroPos: '50% 0%' },
    stories: [
      { lead: "After twenty years, Brisbane once again has", head: 'koalas.',
        body: "Researchers moved healthy koalas from an overcrowded reserve to Pooh Corner in Wacol. There are now more than 25 and counting!",
        outlet: 'ABC News', date: '7 Dec 2026', url: 'https://www.abc.net.au/news/2026-12-07/koala-resurgence-in-brisbane-bushland/107461098',
        photo: 'img/koala-trunk.jpg', pos: '50% 30%', credit: 'Pexels', tone: 'yellow' },
      { lead: "In NSW, you can now get an ADHD diagnosis from your", head: 'GP.',
        body: "A Port Macquarie woman is one of many who received her diagnosis in three weeks and for under $300 from the first cohort of NSW GPs to complete their training. Previously, a specialist could have meant an 18-month wait and cost over $800.",
        outlet: 'ABC News', date: '6 Dec 2026', url: 'https://www.abc.net.au/news/2026-12-06/adhd-diagnosis-general-practitioners-reduce-waiting-times-cost/107428658',
        photo: 'img/stethoscope-coat.jpg', pos: '50% 35%', credit: 'Pexels', tone: 'white' },
      { lead: "Enthusiast astronomers discover", head: 'meteorite.',
        body: "The 39-gram rock, found near Masterton, is 4.5 billion years old. Fireballs Aotearoa has gifted it to Auckland Museum.",
        outlet: 'RNZ', date: '2 Dec 2026', url: 'https://www.rnz.co.nz/news/national/2955738/meteorite-fever-enthusiast-astronomers-donate-4-point-5-billion-year-old-fragment-to-auckland-museum',
        photo: 'img/bolide.jpg', pos: '50% 50%', credit: 'Pexels', tone: 'cream' },
      { lead: "Her winning ticket was thrown out, but she still got the", head: '£12 million.',
        body: "The shop's machine didn't register Kath Main's ticket as a winner, so it went in the bin. After a successful investigation, on 3 December she could finally collect.",
        outlet: '1News', date: '7 Dec 2026', url: 'https://www.1news.co.nz/2026/12/07/nz-holiday-for-uk-woman-after-her-28m-lottery-ticket-was-binned/',
        photo: 'img/pound-notes.jpg', pos: '50% 50%', credit: 'Pexels', tone: 'yellow' },
      { lead: "Dingo pup", head: 'rescued.',
        body: 'Chris Wallace noticed a dingo acting strangely, howling and approaching the vehicle. He decided to take a closer look, finding her pup buried in a collapsed den and then managing to dig it out.',
        outlet: 'ABC News', date: '6 Dec 2026', url: 'https://www.abc.net.au/news/2026-12-06/outback-adventurers-rescue-dingo-stuck-in-simpson-desert/107462574',
        photo: 'img/dingo-grass.jpg', pos: '50% 45%', credit: 'Pexels', tone: 'white' },
      { lead: "You can now check a three-day", head: 'bluebottle forecast.',
        body: "Bluebottle Watch is an AI-powered tool that predicts the risk of bluebottle activity at NSW and Queensland beaches. The forecasts are on Surf Life Saving Australia's Beachsafe app.",
        outlet: 'ABC News', date: '3 Dec 2026', url: 'https://www.abc.net.au/news/2026-12-03/ai-bluebottle-forecast-tool-predicts-beach-presence/107453914',
        photo: 'img/bluebottle-sydney.jpg', pos: '50% 50%', credit: 'Pexels', tone: 'cream' },
      { lead: "The world's most threatened bird has grown to", head: '22.',
        body: "The Fatu Hiva monarch lives on one island in French Polynesia. A fourth chick has fledged at a breeding centre there, and numbers are up 37 percent in two years.",
        outlet: 'Good News Network', date: '5 Dec 2026', url: 'https://www.goodnewsnetwork.org/new-hope-for-worlds-most-threatened-bird-the-fatu-hiva-monarch/',
        photo: 'img/monarch-nest.jpg', pos: '50% 50%', credit: 'James Eaton, CC0', tone: 'yellow' },
    ],
  },
]

export const slugOf = w => w.week.toLowerCase()

// 'img/x.jpg' (as the carousel writes it) -> '/columns/positive-news/x.jpg'
export const photoSrc = p => `/columns/positive-news/${p.replace(/^.*\//, '')}`

// Panel colour and the colour the lead-in and headline take on it, as on the carousel
export const TONES = {
  yellow: { bg: 'var(--yellow)', head: 'var(--blue)' },
  white: { bg: 'var(--near-white)', head: 'var(--red)' },
  cream: { bg: '#f3f3e9', head: 'var(--brown)' },
  pink: { bg: 'var(--pink)', head: 'var(--red)' },
}
