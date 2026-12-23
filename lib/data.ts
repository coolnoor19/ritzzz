import type {
  Activity,
  AdminRunRow,
  GalleryItem,
  TimelineItem,
  ValueItem,
  Announcement,
  Booking,
  ClubEvent,
  CrewMember,
  FaqItem,
  NavLink,
  Partner,
  Run,
  Runner,
  SocialLink,
  Stat,
  Step,
  Testimonial,
} from "./types";

const img = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const PHOTOS = {
  hero: img("1552674605-db6ffd4facb5", 2000),
  group: img("1530549387789-4c1017266635"),
  road: img("1476480862126-209bfaa8edc8"),
  track: img("1486218119243-13883505764c"),
  sunrise: img("1517836357463-d25dfeac3438"),
  stretch: img("1461896836934-ffe607ba8211"),
  crowd: img("1544717297-fa95b6ee9643"),
  team: img("1521804906057-1df8fdb718b7"),
  sport: img("1574680096145-d05b474e2155"),
  portrait: img("1593079831268-3381b0db4a77", 800),
};

export const CLUB = {
  name: "Ritzzz",
  city: "Bhubaneswar",
  tagline: "Run together. Grow together.",
  description:
    "Ritzzz is Bhubaneswar's community-first run club. Weekend runs, social events and good people, all in one place.",
  email: "hello@ritzzz.club",
  phone: "+91 90000 00000",
  heroImage: PHOTOS.hero,
};

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Runs", href: "/runs" },
  { label: "Events", href: "/events" },
  { label: "Community", href: "/community" },
  { label: "About", href: "/about" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "Instagram", href: "https://instagram.com/" },
  { label: "WhatsApp", href: "https://wa.me/" },
  { label: "YouTube", href: "https://youtube.com/" },
];

export const MARQUEE_WORDS = ["Run", "Sweat", "Connect", "Repeat"];

export const RUNS: Run[] = [
  {
    id: "sunrise-5k-kalinga",
    title: "Sunrise 5K at Kalinga Stadium",
    description:
      "A flat, fast loop around the stadium as the sun comes up. All paces welcome, nobody gets left behind.",
    date: "2027-01-03",
    time: "6:00 AM",
    location: "Kalinga Stadium, Gate 2",
    city: "Bhubaneswar",
    image: PHOTOS.sunrise,
    distances: ["3K", "5K", "7K"],
    price: 129,
    tiers: [
      { name: "Early Bird", price: 99 },
      { name: "Regular", price: 129 },
      { name: "Late", price: 149 },
    ],
    capacity: 150,
    booked: 118,
    isWeekend: true,
    organizerId: "crew-1",
    included: ["Wristband", "Water & electrolytes", "Event photos", "Post-run cafe"],
    rules: [
      "Arrive 20 minutes before the start.",
      "Carry your booking QR code.",
      "Keep to the left on the route.",
      "No headphones at the start line briefing.",
    ],
    schedule: [
      { time: "5:30 AM", label: "Check-in and wristbands" },
      { time: "5:50 AM", label: "Warm-up with the crew" },
      { time: "6:00 AM", label: "Flag off" },
      { time: "7:00 AM", label: "Photos and cafe hangout" },
    ],
  },
  {
    id: "lake-loop-3k",
    title: "Lake Loop 3K Social",
    description: "A relaxed beginner-friendly loop. Walk, jog or run, then coffee with the crew.",
    date: "2027-01-06",
    time: "6:15 AM",
    location: "Rabindra Mandap Lake Road",
    city: "Bhubaneswar",
    image: PHOTOS.road,
    distances: ["3K"],
    price: 0,
    tiers: [
      { name: "Early Bird", price: 0 },
      { name: "Regular", price: 0 },
      { name: "Late", price: 0 },
    ],
    capacity: 80,
    booked: 74,
    isWeekend: false,
    organizerId: "crew-2",
    included: ["Wristband", "Water", "Post-run chai"],
    rules: ["Arrive 15 minutes early.", "Beginners welcome.", "Stay with your pace group."],
    schedule: [
      { time: "6:00 AM", label: "Check-in" },
      { time: "6:15 AM", label: "Flag off" },
      { time: "7:00 AM", label: "Chai and chat" },
    ],
  },
  {
    id: "city-10k-challenge",
    title: "City 10K Challenge",
    description: "Our toughest regular run. Rolling roads, a proper pacer crew and a finish-line cafe.",
    date: "2027-01-10",
    time: "5:45 AM",
    location: "Janpath Square",
    city: "Bhubaneswar",
    image: PHOTOS.stretch,
    distances: ["5K", "7K", "10K"],
    price: 149,
    tiers: [
      { name: "Early Bird", price: 99 },
      { name: "Regular", price: 129 },
      { name: "Late", price: 149 },
    ],
    capacity: 120,
    booked: 120,
    isWeekend: true,
    organizerId: "crew-1",
    included: ["Wristband", "Water & electrolytes", "Finisher medal", "Event photos"],
    rules: ["Chip timing for 10K only.", "Hydrate the night before.", "Pacers wear purple bibs."],
    schedule: [
      { time: "5:15 AM", label: "Check-in" },
      { time: "5:45 AM", label: "Flag off" },
      { time: "7:15 AM", label: "Finish-line cafe" },
    ],
  },
  {
    id: "trail-5k-nandankanan",
    title: "Green Trail 5K",
    description: "Leave the tarmac behind. Shaded trail running on the edge of the city.",
    date: "2027-01-17",
    time: "6:00 AM",
    location: "Nandankanan Road Entry",
    city: "Bhubaneswar",
    image: PHOTOS.group,
    distances: ["3K", "5K"],
    price: 129,
    tiers: [
      { name: "Early Bird", price: 99 },
      { name: "Regular", price: 129 },
      { name: "Late", price: 149 },
    ],
    capacity: 100,
    booked: 41,
    isWeekend: true,
    organizerId: "crew-3",
    included: ["Wristband", "Water", "Event photos", "Post-run cafe"],
    rules: ["Trail shoes recommended.", "Do not litter.", "Follow the marked route."],
    schedule: [
      { time: "5:40 AM", label: "Check-in" },
      { time: "6:00 AM", label: "Flag off" },
      { time: "7:00 AM", label: "Cafe hangout" },
    ],
  },
];

export const NEXT_RUN: Run = RUNS[0];

export const STATS: Stat[] = [
  { label: "Active Runners", value: 900, suffix: "+" },
  { label: "Runs / Month", value: 40, suffix: "+" },
  { label: "Events Hosted", value: 100, suffix: "+" },
];

export const STEPS: Step[] = [
  { title: "Pick a Run", description: "Browse upcoming runs and choose your distance.", icon: "search" },
  { title: "Lock Your Spot", description: "Book in under a minute and get your QR ticket.", icon: "ticket" },
  { title: "Show Up & Run", description: "Meet the crew, run your pace, stay for the cafe.", icon: "footprints" },
];

export const ACTIVITIES: Activity[] = [
  { id: "runs", label: "Runs", images: [{ src: PHOTOS.road, alt: "Runners on a city road" }, { src: PHOTOS.sunrise, alt: "Runner at sunrise" }, { src: PHOTOS.stretch, alt: "Runner stretching" }] },
  { id: "relays", label: "Relays", images: [{ src: PHOTOS.track, alt: "Relay on a track" }, { src: PHOTOS.crowd, alt: "Runners at a start line" }, { src: PHOTOS.group, alt: "Relay team" }] },
  { id: "football", label: "Football", images: [{ src: PHOTOS.sport, alt: "Football on a turf" }, { src: PHOTOS.team, alt: "Team huddle" }, { src: PHOTOS.crowd, alt: "Players cheering" }] },
  { id: "cricket", label: "Cricket", images: [{ src: PHOTOS.sport, alt: "Cricket game" }, { src: PHOTOS.team, alt: "Cricket team" }, { src: PHOTOS.group, alt: "Friends at a match" }] },
  { id: "pickleball", label: "Pickleball", images: [{ src: PHOTOS.sport, alt: "Pickleball court" }, { src: PHOTOS.team, alt: "Doubles players" }, { src: PHOTOS.crowd, alt: "Players after a match" }] },
  { id: "volleyball", label: "Volleyball", images: [{ src: PHOTOS.sport, alt: "Beach volleyball" }, { src: PHOTOS.team, alt: "Volleyball team" }, { src: PHOTOS.group, alt: "Players at the net" }] },
];

export const CREW: CrewMember[] = [
  { id: "crew-1", name: "Aarav Mohanty", role: "Founder", image: PHOTOS.portrait, instagram: "https://instagram.com/" },
  { id: "crew-2", name: "Sneha Patra", role: "Run Captain", image: PHOTOS.portrait, instagram: "https://instagram.com/" },
  { id: "crew-3", name: "Rohit Das", role: "Pace Leader", image: PHOTOS.portrait, instagram: "https://instagram.com/" },
  { id: "crew-4", name: "Ishita Sahoo", role: "Community Lead", image: PHOTOS.portrait, instagram: "https://instagram.com/" },
];

export const EVENTS: ClubEvent[] = [
  { id: "run-and-rave", title: "Run & Rave", tagline: "5K at night, DJ at the finish.", date: "2027-01-24", location: "Marine Drive Ground", image: PHOTOS.crowd, price: 499 },
  { id: "turf-social", title: "Turf Social", tagline: "Football, cricket and chai.", date: "2027-02-01", location: "Kalinga Turf", image: PHOTOS.sport, price: 299 },
  { id: "field-day", title: "Field Day", tagline: "Relays and team games.", date: "2027-02-08", location: "Stadium Grounds", image: PHOTOS.track, price: 349 },
  { id: "duo-run", title: "Duo Run", tagline: "Pair up and run together.", date: "2027-02-14", location: "Lake Road", image: PHOTOS.team, price: 399 },
  { id: "festival-run", title: "Festival Run", tagline: "Our biggest day of the year.", date: "2027-03-01", location: "Janpath Square", image: PHOTOS.group, price: 599 },
];

export const ANNOUNCEMENTS: Announcement[] = [
  { id: "a1", title: "New Sunday batch for beginners", excerpt: "A gentler 3K with pace buddies starts this month.", date: "2026-12-20", tag: "Runs", image: PHOTOS.road },
  { id: "a2", title: "Festival Run tickets are live", excerpt: "Early bird pricing ends soon. Grab your spot.", date: "2026-12-18", tag: "Events", image: PHOTOS.crowd },
  { id: "a3", title: "Ritzzz crosses 900 runners", excerpt: "Thank you for showing up, every single weekend.", date: "2026-12-15", tag: "Community", image: PHOTOS.group },
];

export const TESTIMONIALS: Testimonial[] = [
  { id: "t1", name: "Priya S.", quote: "I came alone for my first 3K. Now these people are my weekend plan.", runs: 24, image: PHOTOS.portrait },
  { id: "t2", name: "Karan M.", quote: "Best-organised runs in the city. The cafe after is the cherry on top.", runs: 41, image: PHOTOS.portrait },
  { id: "t3", name: "Meera D.", quote: "I finished my first 10K here. The crew cheered louder than anyone.", runs: 18, image: PHOTOS.portrait },
];

export const FAQS: FaqItem[] = [
  { id: "f1", question: "Do I need to be an experienced runner?", answer: "No. We have 3K routes and walk-jog groups. Every pace is welcome." },
  { id: "f2", question: "How do I book a run?", answer: "Pick a run, choose your distance, and pay online. Your QR ticket appears in your dashboard." },
  { id: "f3", question: "What is included in the price?", answer: "A wristband, water, event photos and access to the post-run cafe hangout." },
  { id: "f4", question: "Can I cancel my booking?", answer: "Yes, up to 24 hours before the run from your dashboard." },
  { id: "f5", question: "Are the runs safe in the early morning?", answer: "Yes. Routes are marshalled, well lit and led by trained crew members." },
  { id: "f6", question: "Can I bring a friend?", answer: "Please do. Each person needs their own booking, and duo events are even better." },
];

export const BOOKINGS: Booking[] = [
  { id: "b1", runId: "sunrise-5k-kalinga", distance: "5K", status: "upcoming", amount: 99 },
  { id: "b2", runId: "lake-loop-3k", distance: "3K", status: "completed", amount: 0 },
];

export const LEADERBOARD: Runner[] = [
  { id: "r1", name: "Priya S.", km: 142, runs: 24, image: PHOTOS.portrait },
  { id: "r2", name: "Karan M.", km: 131, runs: 41, image: PHOTOS.portrait },
  { id: "r3", name: "Meera D.", km: 118, runs: 18, image: PHOTOS.portrait },
];

export const PARTNERS: Partner[] = [
  { id: "p1", name: "Odisha Hydrate" },
  { id: "p2", name: "Cafe Chai Stop" },
  { id: "p3", name: "PaceWear" },
  { id: "p4", name: "FitFuel" },
];

export function getRunById(id: string): Run | undefined {
  return RUNS.find((run) => run.id === id);
}

export const ABOUT_SHORT = {
  heading: "A run club that feels like a social club",
  body: [
    "Ritzzz started with five friends and a Sunday loop around the lake. Today it is nine hundred runners strong, and the loop is still the best part of the week.",
    "We believe the best runs end with coffee, laughter and plans for the next one. No egos, no pressure, just people moving together.",
  ],
  image: PHOTOS.group,
};

export const GALLERY: GalleryItem[] = [
  { id: "g1", src: PHOTOS.road, alt: "Runners on a city road", category: "Runs" },
  { id: "g2", src: PHOTOS.crowd, alt: "Crowd at a start line", category: "Events" },
  { id: "g3", src: PHOTOS.team, alt: "Crew members posing together", category: "Social" },
  { id: "g4", src: PHOTOS.sunrise, alt: "Sunrise run", category: "Runs" },
  { id: "g5", src: PHOTOS.sport, alt: "Turf game in action", category: "Events" },
  { id: "g6", src: PHOTOS.group, alt: "Post-run group photo", category: "Social" },
  { id: "g7", src: PHOTOS.stretch, alt: "Runner stretching before a run", category: "Runs" },
  { id: "g8", src: PHOTOS.track, alt: "Track relay", category: "Events" },
];

export const TIMELINE: TimelineItem[] = [
  { year: "2023", title: "The first loop", description: "Five friends, one lake road, one Sunday morning." },
  { year: "2024", title: "Going weekly", description: "Weekly runs, our first crew and the first post-run cafe." },
  { year: "2025", title: "Beyond running", description: "Football, cricket and pickleball join the calendar." },
  { year: "2026", title: "900 runners", description: "The biggest Festival Run yet and a crew of twelve." },
];

export const VALUES: ValueItem[] = [
  { title: "Community first", description: "Every runner is welcome, whatever the pace.", icon: "users" },
  { title: "Energy always", description: "We show up loud, early and happy.", icon: "flame" },
  { title: "Be kind", description: "We cheer for the last finisher the loudest.", icon: "heart" },
  { title: "Have fun", description: "If it is not fun, we change it.", icon: "smile" },
];

export const RUNNER_OF_WEEK = {
  name: "Priya S.",
  note: "Ran her first 10K this Sunday and brought three friends along.",
  image: PHOTOS.portrait,
  km: 142,
};

export const ADMIN_STATS = {
  runners: 912,
  bookings: 1284,
  revenue: 148600,
};

export const ADMIN_RUNS: AdminRunRow[] = RUNS.map((run) => ({
  id: run.id,
  title: run.title,
  date: run.date,
  booked: run.booked,
  capacity: run.capacity,
  status: run.booked >= run.capacity ? "Sold out" : "Live",
}));

export const USER_PROFILE = {
  name: "Aarav",
  totalKm: 86,
  streak: 6,
  runsCompleted: 14,
};
