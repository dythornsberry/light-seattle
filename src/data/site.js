export const PHONE_DISPLAY = '(425) 448-4998';
export const PHONE_TEL = '+14254484998';
export const REVIEWS_URL = 'https://share.google/9yveRSMkc18JTK1QZ';
// The Google Business Profile, by its CID. Ties the site to the profile in schema.
export const GOOGLE_PROFILE_URL = 'https://www.google.com/maps?cid=5099775362467888010';
export const BUSINESS_NAME = 'Seattle Christmas Light Installers';
export const SITE_URL = 'https://lightseattle.com';

export const photos = [
  { src: '/images/work/white-c9-wreath.webp', alt: 'Two story home with warm white C9 roofline lights and a wreath' },
  { src: '/images/work/tree-wraps-columns.webp', alt: 'Wrapped trees, columns and roofline lit in warm white' },
  { src: '/images/work/white-gables-garage.webp', alt: 'Every gable and the garage outlined in warm white lights' },
  { src: '/images/work/modern-roofline.webp', alt: 'Modern two story home with warm white roofline lights' },
  { src: '/images/work/porch-and-tree.webp', alt: 'Roofline, porch railing and wrapped tree in warm white' },
  { src: '/images/work/white-craftsman.webp', alt: 'Craftsman home with warm white lights on every roofline' },
  { src: '/images/work/big-tree.webp', alt: 'Large tree fully wrapped in warm white lights' },
  { src: '/images/work/roofline-wreath.webp', alt: 'Roofline lights with a lit wreath over the front door' },
  { src: '/images/work/white-two-homes.webp', alt: 'Two story home with warm white roofline and gable lights' },
  { src: '/images/work/roofline-red-door.webp', alt: 'Two story roofline outlined in warm white C9 bulbs' },
  { src: '/images/work/tree-and-roofline.webp', alt: 'Wrapped front yard tree and warm white roofline lights' },
  { src: '/images/work/driveway-home.webp', alt: 'Warm white roofline lights on a home set back from a long driveway' },
];

// Home page grid: warm white first, one multicolor install last.
// City pages keep rotating through `photos`, so they stay warm white.
export const homePhotos = [
  ...photos.filter((p) => p.src !== '/images/work/driveway-home.webp'),
  { src: '/images/work/seattle-multicolor-roofline.webp', alt: 'Multicolor lights on the gables, windows and front door of a Seattle home' },
];

export const included = [
  {
    title: 'Commercial grade lights',
    body: 'Warm white or any color. Leased for the season, nothing to buy.',
  },
  {
    title: 'Free fixes all season',
    body: 'If anything goes out, we fix it.',
  },
  {
    title: 'Takedown included',
    body: 'No extra charge when the season is over.',
  },
];

export const reviews = [
  { name: 'Owen A.', text: 'Dylan and his team did a very good job on my lights, made me enjoy my Christmas a lot better and overall just are amazing workers, thanks guys!' },
  { name: 'Lucas H.', text: 'Seattle Christmas Lights did a spectacular job making my home light up! Dylan and his crew were incredibly professional and the results blew me away. Highly recommend!!' },
  { name: 'Kai C.', text: 'They did a great job, very efficient and reasonably priced. Thanks Dylan and the rest of the crew! You guys did a great job!' },
  { name: 'Ajitesh S.', text: 'They did very good job Dylan and his crew had good service and super good prices. Definitely recommend.' },
  { name: 'Daniel S.', text: 'Super happy with how the lights turned out. Looks great.' },
  { name: 'Andrew B.', text: 'Great communication and my lights look fantastic!' },
];

export const installDetails = [
  'C9 LED bulbs, evenly spaced along every line',
  'Plastic clips made for gutters and shingles',
  'Cords run and tucked away to the nearest outdoor outlet',
  'A timer so the lights come on by themselves every night',
];

export const steps = [
  {
    title: 'Get a free quote',
    body: 'Fill out the form or call (425) 448-4998.',
  },
  {
    title: 'Approve your quote',
    body: 'Pick what gets lit. One flat price for the season.',
  },
  {
    title: 'We hang the lights',
    body: 'We text a heads up before we come. Nobody needs to be home.',
  },
];

export const faqs = [
  {
    q: 'When will my lights go up?',
    a: 'Installs run October through early December and crews are routed by neighborhood. A heads up text with a two day window goes out the week before. Wreaths go up the first week of November.',
  },
  {
    q: 'How does the quote work?',
    a: 'Most quotes are done from Google Maps or a photo and sent by text, usually the same day. Bigger properties sometimes get a quick visit. The roofline is the base, and trees, bushes and wreaths are optional add-ons to check off.',
  },
  {
    q: 'What if a section goes out?',
    a: 'Call or text and it goes on the service list, usually fixed within a day or two at no charge. Nobody needs to be home.',
  },
  {
    q: 'What colors are available?',
    a: 'Warm white is the most popular. Red and white, red green and white, and multicolor are also available at the same price. Lights are commercial grade C9 LED bulbs.',
  },
  {
    q: 'How much does it cost?',
    a: 'Installs start at $800. Every house is different, so the price depends on the roofline and whatever else gets lit. Fill out the form or call and a quote comes back fast, with one flat price for the whole season.',
  },
  {
    q: 'When do the lights come down?',
    a: 'Takedown is included and starts right after the holidays, routed by neighborhood. Need them down by a certain date? Just let us know.',
  },
  {
    q: 'Can you do trees, bushes and wreaths?',
    a: 'Yes. Wrapped trees, bushes and lit wreaths can all be added to the roofline. Trees with leaves still on are no problem.',
  },
  {
    q: 'Do I have to buy the lights?',
    a: 'No. The durable commercial grade lights and equipment are leased for the season, so there is nothing to buy or worry about. Takedown is included.',
  },
  {
    q: 'Can you put up lights I already own?',
    a: 'We only install our own commercial grade lights. That keeps every display looking clean and lets us fix anything fast.',
  },
  {
    q: 'Will it damage my roof or gutters?',
    a: 'No. Lights go up with plastic clips made for gutters and shingles, and come off clean at takedown.',
  },
  {
    q: 'How does the timer work?',
    a: 'Every install comes with a timer. Most people run the lights from 5pm to midnight or dusk to dawn, and the setting can be changed anytime.',
  },
  {
    q: 'My lights went up early. Do I need to plug them in?',
    a: 'Early installs are left unplugged so the lights are ready whenever the season starts. Just plug them in when it feels like Christmas.',
  },
  {
    q: 'Do I need to be home?',
    a: 'No. Everything happens outside. Cords get run and hidden to the nearest outdoor outlet.',
  },
  {
    q: 'When do I pay?',
    a: 'New customers pay a 50% deposit to hold an install date. The balance is invoiced after the lights are up.',
  },
  {
    q: 'Are you licensed and insured?',
    a: 'Yes. Licensed, bonded and insured.',
  },
];

export const cities = [
  {
    name: 'Seattle',
    path: 'seattle',
    intro: 'We hang professional Christmas lights on homes all over Seattle, from craftsman bungalows to tall modern builds. Older Seattle homes often have steep roofs, detached garages and big trees out front, and every one of those gets measured and lit so the lines come out clean.',
    sub: 'Older homes, steep roofs and a lot of roofline detail. We light all of it.',
    local: 'A lot of the Seattle homes we do are older, with more roofline detail than a newer build: dormers, porches, layered gables and trim lines. Those take longer to measure and hang, but they are also the houses that look the best lit up. We run lights along every line you want lit, not just the gutter.',
    reviewPicks: [1, 3, 5],
    areas: ['Wedgwood', 'Ravenna', 'View Ridge', 'Lake City', 'Northgate', 'Columbia City', 'Seward Park', 'Fremont', 'Wallingford', 'Greenwood', 'Queen Anne', 'Ballard', 'Madison Park', 'Capitol Hill', 'West Seattle'],
    faqs: [
      { q: 'Do you install in my Seattle neighborhood?', a: 'Yes. We install across all of Seattle, north end to West Seattle. Fill out the form and a quote comes back fast.' },
      { q: 'Can you light a steep or three story roof?', a: 'Yes. Steep roofs and tall homes are common in Seattle and our crews light them every week of the season.' },
    ],
  },
  {
    name: 'Shoreline',
    path: 'shoreline',
    intro: 'We hang professional Christmas lights on homes across Shoreline. A lot of Shoreline houses are ramblers and split levels on wooded lots, with long, low rooflines that look sharp with one clean line of warm white.',
    sub: 'Just north of Seattle and close to our home base, so Shoreline gets fast installs and fast fixes.',
    local: 'Shoreline is a few minutes west of our home base in Kenmore, so it is an easy stop for our crews all season. Big firs and cedars are common here and they drop needles on roofs and gutters all fall. Lights go up with clips made for gutters and shingles, so they stay put through the wind and rain.',
    reviewPicks: [0, 2, 4],
    areas: ['Richmond Beach', 'Innis Arden', 'Richmond Highlands', 'Hillwood', 'Echo Lake', 'Ballinger', 'North City', 'Ridgecrest', 'Parkwood'],
    faqs: [
      { q: 'Do you install in Richmond Beach and Innis Arden?', a: 'Yes. We install in Richmond Beach, Innis Arden and the rest of Shoreline, plus Lake Forest Park next door.' },
      { q: 'My house sits under big trees. Is that a problem?', a: 'No. Tree cover is normal in Shoreline. The clips hold the lights in place, and if a branch knocks a section out we fix it at no charge.' },
    ],
  },
  {
    name: 'Kenmore',
    path: 'kenmore',
    intro: 'Kenmore is home for us. Seattle Christmas Light Installers is based here, so Kenmore homes get some of the fastest installs and fixes we do.',
    sub: 'Our home base at the north end of Lake Washington.',
    local: 'Kenmore has lake view homes on the hills, newer two story builds and older ramblers on big lots. Hillside houses often have a tall front side and a steep driveway, and our crews are set up for both. If a section goes out in the middle of the season, we are already close by.',
    reviewPicks: [1, 4, 5],
    areas: ['Arrowhead', 'Inglewood', 'Moorlands', 'Uplake', 'Northlake Terrace', 'Kenlake Vista'],
    faqs: [
      { q: 'Are you based in Kenmore?', a: 'Yes. Kenmore is our home base, so it is one of the quickest places for us to get to.' },
      { q: 'Do you also cover Lake Forest Park and Brier?', a: 'Yes. We install in Lake Forest Park and Brier along with all of Kenmore.' },
    ],
  },
  {
    name: 'Edmonds',
    path: 'edmonds',
    intro: 'We hang professional Christmas lights on homes across Edmonds, from the Bowl near the ferry up to Picnic Point. Water view homes with long rooflines and big decks look great outlined in lights.',
    sub: 'Rooflines, decks and gates, lit and taken down for one flat price.',
    local: 'A lot of Edmonds homes face the water, so they catch more wind than houses farther inland. Lights go up with clips made for gutters and shingles and the cords get tucked away, so the display holds through winter storms. Deck railings and driveway gates can be lit along with the roofline.',
    reviewPicks: [3, 0, 5],
    areas: ['The Bowl', 'Seaview', 'Perrinville', 'Westgate', 'Five Corners', 'Meadowdale', 'Picnic Point', 'Woodway'],
    faqs: [
      { q: 'Do you install in Woodway and Picnic Point?', a: 'Yes. We install in Woodway, Picnic Point and Meadowdale along with the rest of Edmonds.' },
      { q: 'Can you light a deck or a driveway gate?', a: 'Yes. Deck railings, gates and fences can be added to any roofline install.' },
    ],
  },
  {
    name: 'Mukilteo',
    path: 'mukilteo',
    intro: 'We hang professional Christmas lights on homes across Mukilteo, from Old Town near the ferry to Harbour Pointe.',
    sub: 'Old Town to Harbour Pointe, with free fixes and takedown included.',
    local: 'Many Mukilteo homes are newer two story builds with clean rooflines and matching peaks, which look great outlined in warm white. If your HOA has rules about dates or colors, tell us and we plan the install around them.',
    reviewPicks: [2, 3, 1],
    areas: ['Old Town', 'Harbour Pointe', 'Chennault Beach', 'Olympus Terrace'],
    faqs: [
      { q: 'Do you come all the way up to Mukilteo?', a: 'Yes. We install in Mukilteo all season, along with Edmonds and Lynnwood.' },
      { q: 'Do you work with HOA rules?', a: 'Yes. If your HOA has rules about dates or colors, tell us and we plan the install around them. Clips come off clean at takedown.' },
    ],
  },
  {
    name: 'Lynnwood',
    path: 'lynnwood',
    intro: 'We hang professional Christmas lights on homes across Lynnwood, from Meadowdale to Alderwood.',
    sub: 'Meadowdale to Alderwood, with free fixes and takedown included.',
    local: 'Lynnwood has a mix of ramblers, split levels and newer two story homes, and each one gets measured and quoted for its own roofline. Warm white along the front roofline and peaks is the most popular look, with trees and bushes added if you want more.',
    reviewPicks: [0, 4, 2],
    areas: ['Meadowdale', 'Alderwood', 'Lynndale', 'North Lynnwood'],
    faqs: [
      { q: 'Do you install in Lynnwood?', a: 'Yes. Lynnwood is part of our regular service area, along with Edmonds, Mountlake Terrace and Brier.' },
      { q: 'Can you light just the front of the house?', a: 'Yes. A lot of homes do the front roofline and peaks only. We quote exactly what you want lit.' },
    ],
  },
  {
    name: 'Mountlake Terrace',
    path: 'mountlake-terrace',
    intro: 'We hang professional Christmas lights on homes across Mountlake Terrace, from Lake Ballinger to Cedar Way.',
    sub: 'Lake Ballinger to Cedar Way, with free fixes and takedown included.',
    local: 'A lot of Mountlake Terrace homes are single story ramblers with long, low rooflines, which look clean with a straight run of warm white. Trees, bushes and entry columns are easy to add to the same install.',
    reviewPicks: [5, 1, 3],
    areas: ['Lake Ballinger', 'Cedar Way', 'Melody Hill', 'Town Center'],
    faqs: [
      { q: 'Do you install in Mountlake Terrace?', a: 'Yes. Mountlake Terrace is a short drive from our base in Kenmore and part of our regular service area.' },
      { q: 'Is a single story home cheaper to light?', a: 'Often, yes. Price depends on how many feet of roofline you want lit and what else you add.' },
    ],
  },
];

export const serviceAreas = ['Seattle', 'Shoreline', 'Kenmore', 'Edmonds', 'Mukilteo', 'Lake Forest Park', 'Mountlake Terrace', 'Lynnwood', 'Brier', 'Woodway'];

export const businessSchema = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  '@id': `${SITE_URL}/#business`,
  name: BUSINESS_NAME,
  alternateName: 'Seattle Christmas Lights',
  url: SITE_URL,
  telephone: PHONE_TEL,
  image: `${SITE_URL}/images/og-image.jpg`,
  description: 'Professional Christmas and holiday light installation for homes in Seattle and the north end, from Shoreline and Kenmore up to Edmonds and Mukilteo. Commercial grade lights, free fixes all season and takedown included.',
  priceRange: '$800+',
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '07:00', closes: '19:00' }],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Kenmore',
    addressRegion: 'WA',
    addressCountry: 'US',
  },
  areaServed: serviceAreas.map((c) => ({ '@type': 'City', name: `${c}, WA` })),
  hasMap: GOOGLE_PROFILE_URL,
  sameAs: [GOOGLE_PROFILE_URL],
};

// Every page links its Service to the one business entity above by @id.
export const serviceSchema = ({ name, url, areaServed }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  serviceType: 'Christmas light installation',
  url,
  provider: { '@id': businessSchema['@id'] },
  areaServed: areaServed.map((c) => ({ '@type': 'City', name: `${c}, WA` })),
  offers: {
    '@type': 'Offer',
    priceCurrency: 'USD',
    priceSpecification: { '@type': 'PriceSpecification', minPrice: 800, priceCurrency: 'USD' },
  },
});
