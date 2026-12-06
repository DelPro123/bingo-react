export const AFFILIATE_APK_URL =
  'https://d17qxd9ayfsi9g.cloudfront.net/bingo101_U3QGWNMWVKN.apk';

export type SlotType = 'Classic' | 'Video slots' | 'Jackpot' | 'Themed';
export type SlotFilterType = 'All games' | SlotType;
export type SlotTheme =
  | ''
  | 'Indian & festivals'
  | 'Mythology'
  | 'Ancient'
  | 'Fantasy'
  | 'Hollywood';
export type SortOption = 'pop' | 'new' | 'az';

export type VolatilityLevel = 'Low' | 'Medium' | 'High';

export interface SlotGame {
  id: string;
  name: string;
  provider: string;
  type: SlotType;
  theme: Exclude<SlotTheme, ''> | '';
  volatility: VolatilityLevel;
  cashbackWin: string;
  features: string[];
  badge?: 'Popular' | 'New';
  popularity: number;
  dateOrder: number;
  overview: string;
  specs: string;
  image: string;
}

export interface ExtendedCatalogGame {
  name: string;
  provider: string;
  volatility: VolatilityLevel;
  cashbackWin?: string;
}

export const SLOT_TYPES: SlotFilterType[] = [
  'All games',
  'Classic',
  'Video slots',
  'Jackpot',
  'Themed',
];

export const SLOT_THEMES: Exclude<SlotTheme, ''>[] = [
  'Indian & festivals',
  'Mythology',
  'Ancient',
  'Fantasy',
  'Hollywood',
];

export const BEST_FOR_BY_TYPE: Record<SlotType, string> = {
  Classic: 'New players who like simple, fast rounds.',
  'Video slots': 'Players who enjoy bonus features and themes.',
  Jackpot: 'Players chasing one big prize.',
  Themed: 'Players who choose a game by its look and story.',
};

export const SLOT_GAMES: SlotGame[] = [
  {
    id: 'power-of-the-kraken',
    name: 'Power of the Kraken I',
    provider: 'Uonoplay',
    type: 'Video slots',
    theme: 'Mythology',
    volatility: 'Low',
    cashbackWin: '5,000x',
    features: ['Bonus round', 'Free spins'],
    badge: 'Popular',
    popularity: 10,
    dateOrder: 5,
    overview:
      'Sea-myth video slot where a tentacled sea lord guards the bonus features.',
    specs: 'See the game inside the app',
    image: '/images/power-of-the-kraken.jpg',
  },
  {
    id: 'lucky-gems-500',
    name: 'Lucky Gems 500',
    provider: 'Uonoplay',
    type: 'Video slots',
    theme: 'Ancient',
    volatility: 'High',
    cashbackWin: '10,000x',
    features: ['Free spins', 'Multiplier'],
    badge: 'New',
    popularity: 9,
    dateOrder: 10,
    overview:
      'Gem-themed slot set in a golden temple, one of the games featured on this page.',
    specs: 'See the game inside the app',
    image: '/images/lucky-gems-500.jpg',
  },
  {
    id: 'fortune-gems-500',
    name: 'Fortune Gems 500',
    provider: 'Uonoplay',
    type: 'Video slots',
    theme: 'Ancient',
    volatility: 'High',
    cashbackWin: '12,500x',
    features: ['Multiplier', 'Bonus round'],
    popularity: 8,
    dateOrder: 6,
    overview: 'Jewel-themed slot in the Fortune Gems family.',
    specs: 'See the game inside the app',
    image: '/images/fortune-gems-500.webp',
  },
  {
    id: 'jungle-delight',
    name: 'Jungle Delight',
    provider: 'Uonoplay',
    type: 'Themed',
    theme: 'Fantasy',
    volatility: 'Medium',
    cashbackWin: '6,000x',
    features: ['Free spins'],
    badge: 'New',
    popularity: 7,
    dateOrder: 9,
    overview:
      'Lighthearted jungle slot with a cheerful lemur and plenty of fruit.',
    specs: 'See the game inside the app',
    image: '/images/jungle-delight.webp',
  },
  {
    id: 'coin-volcano',
    name: 'Coin Volcano',
    provider: 'Uonoplay',
    type: 'Jackpot',
    theme: 'Fantasy',
    volatility: 'Low',
    cashbackWin: '4,500x',
    features: ['Hold and Win', 'Jackpot'],
    badge: 'Popular',
    popularity: 9,
    dateOrder: 4,
    overview:
      'Hold and Win slot on a 3x3 grid, built around a coin-spewing volcano.',
    specs: 'See the game inside the app',
    image: '/images/coin-volcano.webp',
  },
  {
    id: 'fortune-gems-iv',
    name: 'Fortune Gems IV',
    provider: 'Uonoplay',
    type: 'Video slots',
    theme: 'Mythology',
    volatility: 'High',
    cashbackWin: '5,000x',
    features: ['Multiplier', 'Free spins'],
    popularity: 6,
    dateOrder: 8,
    overview: 'Golden guardian slot with gem multipliers from 3x up to 15x.',
    specs: 'See the game inside the app',
    image: '/images/fortune-gems-iv.webp',
  },
  {
    id: 'poker-kingdom',
    name: 'Poker Kingdom',
    provider: 'Uonoplay',
    type: 'Classic',
    theme: '',
    volatility: 'High',
    cashbackWin: '10,000x',
    features: ['Simple play', 'Bonus round'],
    popularity: 5,
    dateOrder: 3,
    overview: 'Crowns, coins and card symbols in a royal-court setting.',
    specs: 'See the game inside the app',
    image: '/images/poker-kingdom.webp',
  },
  {
    id: 'pinata-wins',
    name: 'Pinata Wins',
    provider: 'Uonoplay',
    type: 'Themed',
    theme: 'Indian & festivals',
    volatility: 'Low',
    cashbackWin: '5,000x',
    features: ['Free spins', 'Multiplier'],
    badge: 'New',
    popularity: 6,
    dateOrder: 11,
    overview: 'Colourful festival slot set in a bunting-lined street.',
    specs: 'See the game inside the app',
    image: '/images/pinata-wins.webp',
  },
  {
    id: 'super-ace',
    name: 'Super Ace I',
    provider: 'Uonoplay',
    type: 'Classic',
    theme: '',
    volatility: 'High',
    cashbackWin: '25,000x',
    features: ['Multiplier'],
    badge: 'Popular',
    popularity: 8,
    dateOrder: 2,
    overview: 'Card-style slot with a joker crown and high cashback win potential.',
    specs: 'See the game inside the app',
    image: '/images/super-ace.webp',
  },
  {
    id: 'wild-bandito',
    name: 'Wild Bandito',
    provider: 'Uonoplay',
    type: 'Themed',
    theme: 'Hollywood',
    volatility: 'Medium',
    cashbackWin: '7,500x',
    features: ['Wild symbols', 'Bonus round'],
    popularity: 5,
    dateOrder: 7,
    overview: 'Masked-bandit adventure slot with a fiesta backdrop.',
    specs: 'See the game inside the app',
    image: '/images/wild-bandito.webp',
  },
];

export const MORE_UONOPLAY_GAMES: ExtendedCatalogGame[] = [
  {
    name: 'Lucky Gems 1000',
    provider: 'Uonoplay',
    volatility: 'High',
    cashbackWin: '10,000x',
  },
  { name: 'Uono Aviator2', provider: 'Uonoplay', volatility: 'High' },
  { name: 'Uono Hammer', provider: 'Uonoplay', volatility: 'High' },
  { name: 'Roar Of Flames', provider: 'Uonoplay', volatility: 'Low' },
  { name: 'The Chronosphere', provider: 'Uonoplay', volatility: 'High' },
  { name: 'Pinata Frenzy', provider: 'Uonoplay', volatility: 'High' },
  { name: 'Fortunate Jaguar', provider: 'Uonoplay', volatility: 'Low' },
  { name: 'Wild Bounty Showdown', provider: 'Uonoplay', volatility: 'Low' },
  { name: 'Dragons Treasure Quest', provider: 'Uonoplay', volatility: 'Low' },
  { name: 'Symbiote', provider: 'Uonoplay', volatility: 'Low' },
  { name: 'Lion Saga Odyssey', provider: 'Uonoplay', volatility: 'Low' },
  { name: 'Gemstones Gold', provider: 'Uonoplay', volatility: 'Low' },
  { name: 'Super Ace II', provider: 'Uonoplay', volatility: 'Low' },
  { name: 'The Crypt', provider: 'Uonoplay', volatility: 'High' },
  { name: 'Casino Night', provider: 'Uonoplay', volatility: 'Low' },
  { name: 'Marvelous Gems', provider: 'Uonoplay', volatility: 'Low' },
  { name: 'Super 777', provider: 'Uonoplay', volatility: 'Low' },
];

export const WHATS_NEW_LOG = [
  { date: 'Nov 2026', entry: 'Lucky Gems 500 – added' },
  { date: 'Nov 2026', entry: 'Jungle Delight – added' },
  { date: 'Nov 2026', entry: 'Pinata Wins – added' },
];

export interface SlotTermItem {
  id: string;
  title: string;
  badge?: string;
  description: string;
  linkText?: string;
  linkHref?: string;
}

export const SLOT_TERMS: SlotTermItem[] = [
  {
    id: 'spin',
    title: 'Spin',
    description:
      'One spin is a complete round of the reels: you press Spin, the reels stop, and the game checks for winning lines.',
  },
  {
    id: 'paylines',
    title: 'Paylines and Winning Ways',
    description:
      'A payline is a line across the reels where matching symbols must land to win. Some games use “ways to win” instead, where symbols pay on neighbouring reels. Other terms depend on this one.',
  },
  {
    id: 'wild',
    title: 'Wild Symbols',
    description:
      'A wild substitutes for other symbols to help complete a winning combination.',
  },
  {
    id: 'scatter',
    title: 'Scatter Symbols',
    description:
      'Scatters pay anywhere on the reels and often trigger free spins.',
    linkText: 'Free spins',
    linkHref: '#free-spins',
  },
  {
    id: 'multiplier',
    title: 'Multipliers',
    description:
      'A multiplier increases a win by a set amount, such as 2x or 5x.',
  },
  {
    id: 'bonus',
    title: 'Bonus Rounds',
    description:
      'A separate feature inside a game. In some, you pick an icon on screen to reveal a prize.',
  },
  {
    id: 'jackpot',
    title: 'Jackpots',
    description:
      'A fixed jackpot is a set top prize. A progressive jackpot grows with bets inside the app.',
  },
  {
    id: 'rtp',
    title: 'RTP (Return to Player)',
    description:
      'The percentage a game returns to players over many spins. It is not a guarantee for a single session.',
  },
  {
    id: 'volatility',
    title: 'Volatility',
    description:
      'Low volatility means small, frequent wins. High volatility means rarer, bigger wins. Use it to match a game to your budget.',
  },
  {
    id: 'bet',
    title: 'Bet size and coin value',
    description:
      'Your stake per spin is set by choosing a coin value and how many coins to bet.',
  },
  {
    id: 'autoplay',
    title: 'Autoplay',
    badge: 'if offered',
    description:
      'Runs a set number of spins for you. Check the player tools under',
    linkText: 'Responsible Gaming',
    linkHref: '#responsible',
  },
];

export const FREE_SPINS_STEPS = [
  'Open the Bingo 101 app and open the side bar.',
  'Find the Telegram icon and tap to join.',
  'Join the official promotion group channel.',
  'Stay tuned every day. A game voucher is sent daily at 7 pm.',
];

export const INSTALL_STEPS = [
  'Download the app from the official Bingo 101 link.',
  'Allow installation from this source when your phone asks.',
  'Install and open the app.',
  'Register with your mobile number and OTP.',
  'Search the lobby for the slot you picked on this page.',
];

export interface FaqItem {
  question: string;
  answer: string;
  linkText?: string;
  linkHref?: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Can I try Bingo 101 slots for free before playing with money?',
    answer:
      'Check the game page in the app to see if a demo mode is offered. Demo play doesn’t count toward bonus wagering. You can also read each game’s details on this page before you download.',
  },
  {
    question: 'Which Bingo 101 slot is best for beginners?',
    answer:
      'Start with a low-volatility or classic slot such as Power of the Kraken I, Coin Volcano or Pinata Wins. They have straightforward mechanics and steadier small wins.',
  },
  {
    question: 'How do I get free spins in Bingo 101?',
    answer:
      'Claim them through the official promotion channel, or trigger them during play in slots with a free spins feature. Check the',
    linkText: 'free spins steps',
    linkHref: '#free-spins',
  },
  {
    question: 'How often are new slots added?',
    answer:
      'We update this page whenever a slot is added, removed or changed in the app. Check the What’s new log under the game directory.',
  },
  {
    question: 'What’s the minimum deposit and withdrawal?',
    answer:
      'The minimum deposit is ₹10 and the minimum withdrawal is ₹100. You can pay with UPI, Paytm, PhonePe or bank transfer.',
  },
  {
    question: 'How long do withdrawals take?',
    answer:
      'Withdrawal times vary by payment method. The current time range is shown in the app before you confirm a withdrawal.',
  },
  {
    question: 'What phone do I need?',
    answer:
      'An Android phone running Android 7.0 or later, with about 100 MB of free space.',
  },
  {
    question: 'Is Bingo 101 available in my state?',
    answer:
      'Real-money gaming is restricted in some Indian states, including Telangana, Andhra Pradesh, Assam, Odisha, Nagaland and Sikkim. Check your local laws before you play.',
  },
];
