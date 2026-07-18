export const products = [
  {
    id: 'tomatoes-5kg',
    name: 'Tomatoes, 5 kg',
    price: 120,
    farmerId: 'mang-ric',
    farmerLine: 'Mang Ric · Nueva Ecija',
    harvest: 'Harvested Jul 6',
    icon: '🍅',
    tint: 'var(--tint-tomato)',
    breakdown: { farmer: 84, delivery: 26, fee: 10 },
    deliveryWindow: 'Thursday, 2–5 PM',
    pickedNote: 'Picked Tuesday — that wait is freshness, not delay.',
  },
  {
    id: 'red-onions-1kg',
    name: 'Red onions, 1 kg',
    price: 65,
    farmerId: 'aling-nena',
    farmerLine: 'Aling Nena · Batangas',
    harvest: 'Harvested Jul 5',
    icon: '🧅',
    tint: 'var(--tint-onion)',
    breakdown: { farmer: 46, delivery: 14, fee: 5 },
    deliveryWindow: 'Friday, 9 AM–12 PM',
    pickedNote: 'Picked Wednesday — that wait is freshness, not delay.',
  },
  {
    id: 'kalabasa-2kg',
    name: 'Kalabasa, 2 kg',
    price: 58,
    farmerId: 'san-isidro-coop',
    farmerLine: "San Isidro Co-op · Laguna",
    harvest: 'Harvested Jul 7',
    icon: '🎃',
    tint: 'var(--tint-squash)',
    breakdown: { farmer: 40, delivery: 12, fee: 6 },
    deliveryWindow: 'Thursday, 2–5 PM',
    pickedNote: 'Picked Tuesday — that wait is freshness, not delay.',
  },
];

export const farmers = {
  'mang-ric': {
    id: 'mang-ric',
    farmName: "Mang Ric's Farm",
    ownerName: 'Ric Villanueva',
    region: 'Nueva Ecija',
    crops: 'Rice & vegetables',
    since: 2025,
    rating: 4.9,
    ratingsCount: 212,
    sales: 212,
    avgToFarmerPct: 70,
    note: "I've farmed the same land in Nueva Ecija for over 20 years. On anikita I set my own price — and you can see exactly what I'm paid.",
    listings: [
      { productId: 'tomatoes-5kg', name: 'Tomatoes, 5 kg', price: '₱120', harvest: 'Harvested Jul 6 · price locked', icon: '🍅', tint: 'var(--tint-tomato)' },
      { productId: null, name: 'Eggplant, 3 kg', price: '₱96', harvest: 'Harvested Jul 7 · price locked', icon: '🍆', tint: 'var(--tint-onion)' },
    ],
    reviews: [
      { who: 'Andrea R. · Quezon City', stars: 5, text: 'Fresher than the supermarket, and I could see he got ₱84 of my ₱120. Ordering again.' },
      { who: 'Verde Kitchen · Makati', stars: 5, text: 'Consistent quality across three bulk orders. Ric confirms fast, courier always on time.' },
    ],
  },
  'aling-nena': {
    id: 'aling-nena',
    farmName: "Aling Nena's Farm",
    ownerName: 'Nena Cruz',
    region: 'Batangas',
    crops: 'Root crops & alliums',
    since: 2025,
    rating: 4.8,
    ratingsCount: 96,
    sales: 96,
    avgToFarmerPct: 71,
    note: 'Same fields my mother worked. anikita lets buyers see the price is fair before they even order.',
    listings: [
      { productId: 'red-onions-1kg', name: 'Red onions, 1 kg', price: '₱65', harvest: 'Harvested Jul 5 · price locked', icon: '🧅', tint: 'var(--tint-onion)' },
    ],
    reviews: [
      { who: 'Marco T. · Manila', stars: 5, text: 'Strong, fresh onions and a fair price breakdown shown right at checkout.' },
    ],
  },
  'san-isidro-coop': {
    id: 'san-isidro-coop',
    farmName: 'San Isidro Farmers’ Co-op',
    ownerName: 'Co-op listing',
    region: 'Laguna',
    crops: 'Mixed vegetables',
    since: 2024,
    rating: 4.7,
    ratingsCount: 58,
    sales: 58,
    avgToFarmerPct: 69,
    note: 'Listed on behalf of our members — the payout goes straight to the member who grew it, not the co-op account.',
    listings: [
      { productId: 'kalabasa-2kg', name: 'Kalabasa, 2 kg', price: '₱58', harvest: 'Harvested Jul 7 · price locked', icon: '🎃', tint: 'var(--tint-squash)' },
    ],
    reviews: [
      { who: 'Household buyer · Laguna', stars: 4, text: 'Good value, nice to know which member farm it came from.' },
    ],
  },
};

export const initialWallet = {
  balance: 3180,
  ledger: [
    { id: 'l1', what: 'Order #1042 · Tomatoes 5 kg', meta: 'Paid Jul 8 · Andrea R., Quezon City', amount: 120, kind: 'in' },
    { id: 'l2', what: 'Order #1039 · Tomatoes 10 kg', meta: 'Paid Jul 7 · Verde Kitchen (institutional)', amount: 240, kind: 'in' },
    { id: 'l3', what: 'Order #1031 · Eggplant 8 kg', meta: 'Paid Jul 5 · SM pickup batch', amount: 320, kind: 'in' },
    { id: 'l4', what: 'Cash-out to GCash •• 8123', meta: 'Jul 4 · arrived in 2 min', amount: -2500, kind: 'out' },
  ],
};

export const activeListing = {
  name: 'Tomatoes · 5 kg',
  pricePerKilo: 24,
  note: "Price locked · You'll be paid within 2 days of delivery",
  newOrders: 1,
  harvested: 'Harvested Jul 6',
};

export const cashoutMethods = [
  { id: 'gcash', abbr: 'G', chip: 'var(--color-gcash)', name: 'GCash', sub: 'Account ending in •• 8123' },
  { id: 'maya', abbr: 'M', chip: 'var(--color-maya)', name: 'Maya', sub: 'Account ending in •• 4410' },
  { id: 'bank', abbr: 'LB', chip: 'var(--color-bank)', name: 'Landbank', sub: 'Savings •• 2087 · may take 1 day' },
];

export const methodNames = { gcash: 'GCash', maya: 'Maya', bank: 'Landbank' };

export const coopInfo = {
  name: "San Isidro Farmers' Co-op",
  weekTotal: 5040,
  orders: 6,
};

export const coopMembers = [
  { id: 'rv', init: 'RV', name: 'Mang Ric Villanueva', meta: '₱3,180 this week · 4 orders', badge: '✓ Verified', status: 'verified' },
  { id: 'nc', init: 'NC', name: 'Aling Nena Cruz', meta: '₱1,860 this week · 2 orders', badge: 'Pending ID', status: 'pending' },
  { id: 'jd', init: 'JD', name: 'Jun Dela Rosa', meta: 'No listing yet', badge: '✓ Verified', status: 'verified' },
];

export const pickableMembers = [
  { id: 'rv', init: 'RV', name: 'Mang Ric Villanueva', meta: '✓ Verified · 4 orders this week' },
  { id: 'nc', init: 'NC', name: 'Aling Nena Cruz', meta: 'Pending ID · payout held until verified' },
  { id: 'jd', init: 'JD', name: 'Jun Dela Rosa', meta: '✓ Verified · no listing yet' },
];

export const markets = [
  { id: 'sidcor', name: 'Sidcor Sunday Market', where: 'Centris, EDSA cor. Quezon Ave', dist: '2.1 km', when: 'Sundays · 6 AM–2 PM', sellers: '14 anikita farmers sell here' },
  { id: 'qcmem', name: 'QC Farmers Tiangge', where: 'Quezon Memorial Circle', dist: '3.4 km', when: 'Sat–Sun · 7 AM–3 PM', sellers: '9 anikita farmers sell here' },
  { id: 'cubao', name: 'Cubao Farmers Market', where: 'Araneta City, Gen. Roxas Ave', dist: '4.8 km', when: 'Daily · 4 AM–6 PM', sellers: 'Wet market · 5 anikita farmers' },
];

export const trackingOrder = {
  id: '1042',
  status: 'On the way',
  productId: 'tomatoes-5kg',
  steps: [
    { key: 'confirmed', title: 'Order confirmed', sub: 'Tuesday 8:14 AM · Ric accepted your order', done: true },
    { key: 'packed', title: 'Picked & packed at the farm', sub: 'Tuesday 4:30 PM · Nueva Ecija · that wait is freshness', done: true },
    { key: 'onway', title: 'On the way', sub: 'Courier picked up Thursday 11:02 AM · Lalamove', done: true, current: true },
    { key: 'delivered', title: 'Delivered', sub: 'Ric is paid within 2 days of this step', done: false },
  ],
};

export const initialChatMessages = [
  { id: 'c1', me: false, text: 'Magandang umaga po! Courier picks up the tomatoes at 11. Kaayos lahat.', meta: '8:47 AM · via SMS' },
  { id: 'c2', me: true, text: 'Good morning! Thanks — is the gate code needed for delivery?', meta: '8:52 AM · Read' },
  { id: 'c3', me: false, text: 'The courier will text you when near. No code needed daw.', meta: '8:58 AM · via SMS' },
];

export const chatQuickReplies = [
  'What time will it arrive?',
  'Please leave it with the guard',
  'Salamat po! 🙏',
];

export const starLabels = ['', 'Bad', 'Poor', 'Okay', 'Good', 'Excellent'];

export const ratingChipOptions = {
  consumer: ['Fresh produce', 'As described', 'On time', 'Great value', 'Arrived damaged', 'Late'],
  farmer: ['Easy to deal with', 'Paid promptly', 'Clear instructions', 'Hard to reach'],
};
