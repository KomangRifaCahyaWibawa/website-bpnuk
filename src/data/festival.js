export const festival = {
  name: 'Festival Rantau 2027',
  edition: '27th edition',
  tagline: 'A taste of all 13 states, in one London field.',
  dates: 'Sat 12 – Sun 13 June 2027',
  hours: '11:00–21:00 both days',
  timezone: 'Europe/London',
  venue: 'Riverside Fields, London',
  venueNote: 'Fictional venue',
  description:
    "Festival Rantau is the biggest Malaysian festival in Europe. For two days a London field turns into a kampung: a street of food stalls from every state, performers flown in from home, a kids' zone, careers talks and a pasar malam that runs until the lights go down. Everyone is welcome, Malaysian or not.",
}

export const festivalStats = [
  { value: 7400, label: 'visitors in 2026', separator: true },
  { value: 58, label: 'food & craft stalls' },
  { value: 31, label: 'performances' },
  { value: 120, label: 'volunteers' },
]

export const festivalHighlights = [
  {
    title: 'Jalan Makan',
    icon: 'bowl',
    description:
      '60 stalls planned for 2027: nasi kandar, laksa Sarawak, satay Kajang, cendol and more.',
  },
  {
    title: 'Pentas Utama — Main Stage',
    icon: 'mic',
    description:
      'Dikir barat, sape music, Chinese orchestra, bharatanatyam and Malaysian bands.',
  },
  {
    title: 'Kampung Kids',
    icon: 'kite',
    description: 'Wau-making, congkak and batik painting for under-12s.',
  },
  {
    title: 'Rantau Talks',
    icon: 'chat',
    description: 'Careers, homecoming and founder stories in the talks tent.',
  },
  {
    title: 'Pasar Malam',
    icon: 'lantern',
    description:
      'From 18:00 the stalls light up for a night market under string lights.',
  },
]

export const programme = {
  saturday: {
    label: 'Saturday 12 June',
    short: 'Saturday',
    items: [
      { time: '11:00', title: 'Gates open and Jalan Makan starts serving' },
      { time: '12:00', title: 'Opening ceremony with kompang and silat' },
      { time: '14:00', title: 'Rantau Talks: building a career between two countries' },
      { time: '16:00', title: 'Sape and dance from Sarawak and Sabah' },
      { time: '18:00', title: 'Pasar Malam opens' },
      { time: '20:00', title: 'Headline concert' },
    ],
  },
  sunday: {
    label: 'Sunday 13 June',
    short: 'Sunday',
    items: [
      { time: '11:00', title: 'Gates open — family morning' },
      { time: '12:30', title: 'Kampung Kids wau competition' },
      { time: '14:00', title: 'Masak-masak: live cooking battle between chapters' },
      { time: '16:00', title: 'Chinese orchestra and bharatanatyam' },
      { time: '19:30', title: 'Closing lantern walk' },
    ],
  },
}

export const tickets = [
  {
    id: 'early',
    name: 'Early bird',
    note: 'until 31 Mar 2027',
    price: '£8',
    detail: 'Standard day pass, booked early',
    highlight: true,
  },
  {
    id: 'standard',
    name: 'Standard day pass',
    note: 'One day',
    price: '£12',
    detail: 'Saturday or Sunday',
  },
  {
    id: 'family',
    name: 'Family pass',
    note: '2 adults + 3 kids',
    price: '£30',
    detail: 'A full day for the whole family',
  },
  {
    id: 'kids',
    name: 'Under 12s',
    note: 'With a paying adult',
    price: 'Free',
    detail: 'No ticket needed',
  },
]

export const venueZones = [
  { id: 'entrance', label: 'Entrance', x: 10, y: 80, tone: 'yellow' },
  { id: 'makan', label: 'Jalan Makan', x: 30, y: 58, tone: 'red' },
  { id: 'stage', label: 'Pentas Utama', x: 70, y: 52, tone: 'yellow' },
  { id: 'kids', label: 'Kampung Kids', x: 23, y: 30, tone: 'cream' },
  { id: 'talks', label: 'Rantau Talks', x: 53, y: 24, tone: 'cream' },
  { id: 'pasar', label: 'Pasar Malam', x: 77, y: 78, tone: 'red' },
  { id: 'welfare', label: 'Welfare tent', x: 44, y: 80, tone: 'cream' },
]

export const involvementOptions = [
  {
    intent: 'join',
    title: 'Become a member',
    icon: 'user',
    description: 'Free. Event updates and access to the welfare helpline.',
    cta: 'Join the network',
  },
  {
    intent: 'volunteer',
    title: 'Volunteer',
    icon: 'hands',
    description: 'Help at the festival, mentor a student or join the helpline rota.',
    cta: 'Find a role',
  },
  {
    intent: 'stalls',
    title: 'Apply for a stall',
    icon: 'soup',
    description: 'Bring a food, craft or community stall to Festival Rantau 2027.',
    cta: 'Reserve a pitch',
  },
  {
    intent: 'affiliate',
    title: 'Affiliate your association',
    icon: 'link',
    description: 'Campus or regional group? Join the network.',
    cta: 'Bring your group',
  },
  {
    intent: 'partner',
    title: 'Partner with us',
    icon: 'spark',
    description: 'Sponsor the festival or a community programme.',
    cta: 'Start a conversation',
  },
]

export const formIntents = {
  join: {
    label: 'Become a member',
    description: 'Tell us a little about you. This is a demo form — nothing is sent or stored.',
    messageLabel: 'Where in the UK are you based?',
    messagePlaceholder: 'e.g. Manchester, or a campus society name',
  },
  volunteer: {
    label: 'Volunteer with Rantau',
    description: 'Tell us how you would like to help. This is a demo form — nothing is sent or stored.',
    messageLabel: 'How would you like to help?',
    messagePlaceholder: 'e.g. festival crew, buddy scheme, helpline rota',
  },
  stalls: {
    label: 'Apply for a festival stall',
    description: 'Tell us about your stall idea. This is a demo form — nothing is sent or stored.',
    messageLabel: 'What would you like to sell or share?',
    messagePlaceholder: 'e.g. laksa Sarawak, batik crafts, a community info table',
  },
  affiliate: {
    label: 'Affiliate your association',
    description: 'Tell us about your campus or regional group. This is a demo form — nothing is sent or stored.',
    messageLabel: 'What is your association?',
    messagePlaceholder: 'e.g. University of Leeds Malaysian Society',
  },
  partner: {
    label: 'Partner with Rantau UK',
    description: 'Tell us what you have in mind. This is a demo form — nothing is sent or stored.',
    messageLabel: 'What kind of partnership?',
    messagePlaceholder: 'e.g. festival sponsorship, community programme',
  },
}
