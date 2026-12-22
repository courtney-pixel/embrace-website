// Events planned in outputs/events/2027-events-plan.md that have no date, venue or price yet.
// Read by the Events page (with an expression of interest form per event) and the homepage events section,
// so the two lists never drift. Each form posts to /api/submit as an "events" entry with kind "interest".
// color: the homepage ticket card's colour (dot, title, tear line, number, button). meta: optional detail line. times: the open timing question from each plan, offered as optional picks (may be empty).
export const IN_THE_WORKS = [
  {
    id: 'launch-brunch',
    color: 'var(--red)',
    name: 'Embrace Launch Brunch',
    title: 'Embrace Launch Brunch',
    line: "Embrace is launching, and we're doing it over brunch. Come along, eat something, and meet the rest of the people figuring it out.",
    meta: '',
    times: [],
  },
  {
    id: 'vision-boards',
    color: 'var(--brown)',
    name: '2027 Visionboard Workshop with Special Guest',
    title: '2027 Visionboard Workshop with Special Guest',
    line: "Intention setting for 2027, with magazines, glue and a professional tarot card reader. We work out what we actually want from the year, then make it into a beautiful piece of art.",
    meta: 'Early 2027 · about 2 hours',
    times: ['Weeknight evening', 'Weekend afternoon'],
  },
  {
    id: 'run-club',
    color: 'var(--blue)',
    name: 'Beginners Run Club',
    title: 'Beginners Run Club',
    line: "A beginner run at 6 minutes per kilometre and slower, which is talking pace. Small on purpose: under 30 people, so we actually learn each other's names.",
    meta: 'Weekly · free',
    times: ['Weekday morning', 'Weekday evening', 'Weekend morning'],
  },
]
