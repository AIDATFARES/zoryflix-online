/** Marketing content blocks. Every claim in this file must stay accurate for Zoryflix. */

/**
 * Content sections (homepage grid + /channels/).
 * No per-section channel counts: only the confirmed totals are published.
 */
export const categoryTabs = [
  { id: 'all', label: 'All sections' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Movies & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football from every league', text: 'League nights, cup ties and international breaks sit in clear groups, with kick-off times in the guide before the whistle.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NFL, NBA, NHL and MLB games', text: 'Package channels and one-game feeds make it simple to find a single fixture on a night with a dozen of them.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Motorsport and combat sport', text: 'Race weekends, boxing cards and cage fights have their own groups, so the big event is never buried.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A film library that keeps growing', text: 'New releases, classics and genre shelves inside the 200,000+ title VOD catalogue, each with artwork and a short synopsis.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Complete series on demand', text: 'Open a show, choose a season and press play. Pick up where you stopped last night or start from the pilot.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A dedicated 4K shelf', text: 'Ultra HD titles are gathered in one place, with Full HD versions next to them for slower lines and older TVs.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News around the clock', text: 'Domestic and international news channels from the early bulletin to the late-night wrap-up.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and regional stations', text: 'Big networks and their local stations, grouped by city with the current show and what follows it.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Food, travel, nature and music', text: 'Documentary, cooking, reality and music channels for the evenings when no match is on.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Children’s channels', text: 'Cartoon and kids’ channels have their own group, and most player apps can hide the adult sections behind a PIN.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Films for the whole sofa', text: 'Animated features and family-friendly titles in the on-demand library, ready for a Sunday afternoon.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Television from home and abroad', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, useful for homes that watch in two languages.' },
];

export const steps = [
  { n: 1, title: 'Pick a plan or ask for a trial', text: 'Choose 1, 2 or 3 screens and 3, 6 or 12 months on the [pricing page](/pricing/), or request a [free trial](/free-trial/) and test first.', href: '/pricing/', cta: 'See the plans' },
  { n: 2, title: 'Send us a WhatsApp message', text: 'The button opens a message that is already written. After payment is agreed, your [Xtream, M3U or MAG login](/support/getting-started/) comes in the same chat.', href: '/order/', cta: 'Use the order form' },
  { n: 3, title: 'Install the app and press play', text: 'Open the [guide for your device](/installation/), type in the login and the channel list loads. If anything blocks you, a person is online.', href: '/installation/', cta: 'Open the guides' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

/**
 * Real player screenshots (D:/iptv img/player): app title bar cropped, upscaled
 * to 1920px wide. Captions describe only what is visible; the channels come
 * from all over the world.
 */
export const screenFilters = [
  { id: 'all', label: 'All' },
  { id: 'sport', label: 'Live sport' },
  { id: 'live', label: 'Live TV' },
  { id: 'vod', label: 'Movies & series' },
];

const S = (name) => `/images/player/${name}.webp`;

/** Size of each processed screenshot. */
const SIZE = {
  'zf-netflix-movie-shelf': [1920, 965], 'zf-uk-football-night': [1920, 963], 'zf-cbs-local-news': [1920, 967],
  'zf-nbc-stations': [1920, 968], 'zf-nfl-replay': [1920, 971], 'zf-baseball-pitch': [1920, 961],
  'zf-basketball-night': [1920, 964], 'zf-movie-mercy': [1920, 963], 'zf-spidey-4k': [1920, 959],
  'zf-kids-snoopy': [1920, 957], 'zf-outcome-drama': [1920, 958],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 960];

export const screens = [
  { id: 'nfl', cat: 'sport', tag: 'American football', image: S('zf-nfl-replay'), title: 'An NFL replay with its package list', text: 'A game on the field in the preview window, with numbered replay channels for each fixture listed on the left.' },
  { id: 'movies-shelf', cat: 'vod', tag: '4K movies', image: S('zf-netflix-movie-shelf'), title: 'Poster shelves for 4K movies', text: 'A wall of film artwork with year and score, beside a long list of movie categories to browse.' },
  { id: 'cbs', cat: 'live', tag: 'Networks', image: S('zf-cbs-local-news'), title: 'Local stations of a national network', text: 'Regional channels listed city by city, with a live report playing and the guide strip underneath.' },
  { id: 'uk-football', cat: 'sport', tag: 'Football', image: S('zf-uk-football-night'), title: 'A football match on a UK sports group', text: 'A live game in the player, a column of sports channels and a scoreboard in the corner of the picture.' },
  { id: 'mercy', cat: 'vod', tag: 'Film player', image: S('zf-movie-mercy'), title: 'A film in the full-screen movie player', text: 'Title, progress bar, time left and the usual controls, with the movie categories kept in the side menu.' },
  { id: 'nbc', cat: 'live', tag: 'Networks', image: S('zf-nbc-stations'), title: 'A network’s channels with the schedule', text: 'Every station shows what is on now and what comes next, with a live outdoor scene in the player.' },
  { id: 'baseball', cat: 'sport', tag: 'Baseball', image: S('zf-baseball-pitch'), title: 'Baseball games, one channel each', text: 'Channels named by matchup and first pitch, with a pitcher mid-throw in the preview window.' },
  { id: 'spider', cat: 'vod', tag: '4K movies', image: S('zf-spidey-4k'), title: 'A 4K film category in the player', text: 'A superhero film playing full width, with the 4K movies category highlighted in the list beside it.' },
  { id: 'basketball', cat: 'sport', tag: 'Basketball', image: S('zf-basketball-night'), title: 'Basketball with a channel per game', text: 'A league package with separate game channels, and a live match showing the score bug at the bottom.' },
  { id: 'kids', cat: 'vod', tag: 'Family', image: S('zf-kids-snoopy'), title: 'An animated special in the kids’ category', text: 'A cartoon playing in the movie player, with the children’s section picked from the category menu.' },
  { id: 'drama', cat: 'vod', tag: 'Drama', image: S('zf-outcome-drama'), title: 'A recent film under the movie categories', text: 'A new drama playing full screen, with the same category menu available at any moment.' },
];

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp support' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'home markets' },
];

export const features = [
  { icon: 'spark', title: 'Sharp 4K when your gear allows it', text: 'Many channels and titles come in 4K Ultra HD and the rest in Full HD. What you see also depends on the screen and on [your internet connection](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'An on-screen TV guide', text: 'The [EPG](/support/getting-started/#epg-guide) loads in supported apps, so tonight’s schedule is a glance away instead of a channel-surfing session.' },
  { icon: 'devices', title: 'Runs on gear you already have', text: 'Install a player app on a [device from your own shelf](/devices/): Fire TV, Smart TV, Apple TV, MAG box, phone, tablet or computer.' },
  { icon: 'doc', title: 'Xtream, M3U or MAG portal', text: 'Pick the login that your app prefers. The [login types article](/support/getting-started/#login-types) shows which one matches which player.' },
  { icon: 'grid', title: 'A catalogue sorted by type', text: 'Sport, news, films, kids and world TV are grouped by topic and country, so the [channel line-up](/channels/) stays easy to browse.' },
  { icon: 'screens', title: 'One, two or three screens', text: 'Install the app on as many devices as you like. The [screen count of your plan](/pricing/) is how many may play at the same moment.' },
  { icon: 'chat', title: 'Humans on WhatsApp', text: 'Write to the [support team](/support/) any hour of the day. A person reads your message and replies with a fix, not a ticket number.' },
  { icon: 'gift', title: 'A free trial before you pay', text: 'Ask for a [free trial](/free-trial/) and see how the picture behaves on your own TV and your own internet line first.' },
];

/** Short reassurances shown with the plans. */
export const promises = [
  { icon: 'gift', title: 'Try it free first', text: 'A [free trial](/free-trial/) lets you test Zoryflix on your own screen before you pay anything.' },
  { icon: 'plans', title: 'Prices without surprises', text: '[Each plan](/pricing/) states its length, its screens and its monthly cost. No contract and no hidden add-ons.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault stops playback and support cannot solve it, the [refund policy](/refund-policy/) covers the first 5 days.' },
  { icon: 'globe', title: 'Made for three regions', text: 'Aimed at viewers in the USA, Canada and Europe, with channels collected from every corner of the world.' },
];
