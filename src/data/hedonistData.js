export const ANNOUNCEMENTS = [
  'FREE MONOGRAMMING',
  'ONE-YEAR WARRANTY',
  'EASY EXCHANGES',
  'FREE US SHIPPING',
];

export const CATEGORIES = [
  {
    id: 'womens-wallets',
    title: "WOMEN'S WALLETS",
    badge: null,
    image: '/images/womens-wallet.jpg',
  },
  {
    id: 'mens-wallets',
    title: "MEN'S WALLETS",
    badge: null,
    image:
      'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'belts',
    title: 'RATCHET BELTS',
    badge: null,
    image:
      'https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'handmade',
    title: 'HANDMADE',
    badge: 'ARTISAN',
    image:
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'watch-bands',
    title: 'WATCH BANDS',
    badge: null,
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'keychains',
    title: 'KEYCHAINS',
    badge: 'NEW IN',
    image:
      'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'luggage-tags',
    title: 'LUGGAGE TAGS',
    badge: 'NEW IN',
    image:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'ipad-cases',
    title: 'IPAD CASES',
    badge: null,
    image:
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'buckles',
    title: 'BUCKLES',
    badge: 'NEW IN',
    image:
      'https://images.unsplash.com/photo-1559563458-527698bf5295?auto=format&fit=crop&w=600&q=80',
  },
];

export const MENU_ITEMS = [
  { id: 'new-arrivals', label: 'NEWLY CRAFTED', badge: 'NEW', type: 'tab', target: 'new' },
  { id: 'bestsellers', label: 'BESTSELLERS', badge: null, type: 'tab', target: 'bestsellers' },
  { id: 'shop-all', label: 'SHOP ALL', badge: null, type: 'header' },
  { id: 'womens-wallets', label: "WOMEN'S WALLETS", badge: null, type: 'category' },
  { id: 'mens-wallets', label: "MEN'S WALLETS", badge: null, type: 'category' },
  { id: 'belts', label: 'RATCHET BELTS', badge: null, type: 'category' },
  { id: 'handmade', label: 'HANDMADE LEATHER GOODS', badge: 'ARTISAN', type: 'category' },
  { id: 'watch-bands', label: 'APPLE & QUICK-RELEASE WATCH BANDS', badge: null, type: 'category' },
  { id: 'keychains', label: 'HANDMADE KEYCHAINS & HOLDERS', badge: null, type: 'category' },
  { id: 'luggage-tags', label: 'LEATHER LUGGAGE TAGS', badge: 'NEW', type: 'category' },
  { id: 'ipad-cases', label: 'HANDMADE IPAD CASES', badge: null, type: 'category' },
  { id: 'buckles', label: 'RATCHET BELT BUCKLES', badge: 'NEW', type: 'category' },
];

export const PRODUCTS = [
  {
    id: 'p1',
    name: 'Personalized Large Green Croco Leather Trifold Wallet for Women',
    shortName: 'Large Green Croco Trifold Wallet',
    category: 'womens-wallets',
    price: 89,
    originalPrice: null,
    rating: 4.8,
    reviews: 32,
    isBestSeller: true,
    isNew: false,
    personalizable: true,
    leatherType: 'Full-Grain Croco Embossed',
    rfid: true,
    colors: ['#4b5d2a', '#d7c9d4', '#6b1d24', '#1a1816'],
    image:
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80',
    description:
      'Crafted from full-grain vegetable-tanned leather with a rich croco-embossed finish. Features 12 card slots, ID window, full-length cash compartment, and free custom monogramming.',
  },
  {
    id: 'p2',
    name: 'Personalized Red Leather Bifold Wallet for Men',
    shortName: 'Red Leather Bifold Wallet for Men',
    category: 'mens-wallets',
    price: 69,
    originalPrice: null,
    rating: 4.6,
    reviews: 18,
    isBestSeller: true,
    isNew: false,
    personalizable: true,
    leatherType: 'Full-Grain Smooth',
    rfid: true,
    colors: ['#7c1f24', '#1a1816', '#4a2c22', '#9a5b2c'],
    image:
      'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80',
    description:
      'Classic men’s bifold crafted for everyday carry. Built from supple full-grain leather that develops a rich patina over years of use. Includes RFID blocking.',
  },
  {
    id: 'p3',
    name: 'Slim Dark Brown Leather Minimalist Wallet for Men',
    shortName: 'Slim Dark Brown Minimalist Wallet',
    category: 'mens-wallets',
    price: 64,
    originalPrice: null,
    rating: 4.8,
    reviews: 37,
    isBestSeller: true,
    isNew: false,
    personalizable: true,
    leatherType: 'Full-Grain Vegetable-Tanned',
    rfid: true,
    colors: ['#3d2720', '#1a1816', '#9a5b2c', '#6b1d24'],
    image:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=600&q=80',
    description:
      'Front-pocket friendly minimalist silhouette with quick-draw card access and a slim cash sleeve. Hand-finished edges and free hot-stamped initials.',
  },
  {
    id: 'p4',
    name: 'Personalized Small Red Leather Wallet for Women',
    shortName: 'Small Red Leather Wallet',
    category: 'womens-wallets',
    price: 59,
    originalPrice: null,
    rating: 4.7,
    reviews: 27,
    isBestSeller: true,
    isNew: false,
    personalizable: true,
    leatherType: 'Full-Grain Pebbled',
    rfid: true,
    colors: ['#7c1f24', '#3d2720', '#1a1816', '#b87344'],
    image:
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80',
    description:
      'Compact yet spacious women’s wallet designed for smaller handbags. Includes snap closure, zippered coin pocket, and 8 card slots.',
  },
  {
    id: 'p5',
    name: 'Black Leather Dress Ratchet Belt with Silver Frame Buckle',
    shortName: 'Black Leather Dress Ratchet Belt',
    category: 'belts',
    price: 44,
    originalPrice: null,
    rating: 4.8,
    reviews: 11,
    isBestSeller: true,
    isNew: false,
    personalizable: true,
    leatherType: 'Full-Grain Strap',
    rfid: false,
    colors: ['#1a1816', '#4a2c22'],
    image:
      'https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=600&q=80',
    description:
      'Micro-adjustable ratchet track system for a custom fit every time—no belt holes to stretch or crack. Trim-to-fit full-grain leather strap.',
  },
  {
    id: 'p6',
    name: 'Personalized Black Leather Zipper Wallet with ID Window',
    shortName: 'Black Leather Zipper Wallet',
    category: 'womens-wallets',
    price: 98,
    originalPrice: null,
    rating: 4.8,
    reviews: 18,
    isBestSeller: true,
    isNew: false,
    personalizable: true,
    leatherType: 'Full-Grain Pebbled',
    rfid: true,
    colors: ['#1a1816', '#7aa4d6', '#4a2c22', '#9a5b2c'],
    image:
      'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=600&q=80',
    description:
      'Full-length travel & everyday organizer wallet with exterior zip pocket, clear ID window, and fits a passport.',
  },
  {
    id: 'p7',
    name: 'Gray Leather Trifold Wallet for Women with Coin Pocket',
    shortName: 'Gray Leather Trifold Wallet',
    category: 'womens-wallets',
    price: 65,
    originalPrice: 89,
    rating: 4.8,
    reviews: 18,
    isBestSeller: false,
    isNew: true,
    personalizable: true,
    leatherType: 'Full-Grain Pebbled',
    rfid: true,
    colors: ['#d4d0c8', '#1a1816', '#4b5d2a', '#d7c9d4'],
    image:
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=600&q=80',
    description:
      'Soft dove-gray pebbled leather trifold with dedicated coin pocket and RFID protection. Save $24 for a limited time.',
  },
  {
    id: 'p8',
    name: 'Handmade Men’s Leather Wallet ID Slot & 4 Card Slots Tan Pull-Up',
    shortName: 'Handmade Tan Pull-Up Wallet',
    category: 'handmade',
    price: 49,
    originalPrice: 70,
    rating: 4.9,
    reviews: 14,
    isBestSeller: false,
    isNew: true,
    personalizable: true,
    leatherType: 'Hand Saddle-Stitched Pull-Up',
    rfid: false,
    colors: ['#9a6b48', '#4a2c22', '#7c1f24'],
    image:
      'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80',
    description:
      'Hand saddle-stitched in small artisan workshops using waxed thread that will never unravel. Pull-up leather lightens where flexed for instant character.',
  },
  {
    id: 'p9',
    name: 'Handmade Leather Key Chain — Light Green Croco',
    shortName: 'Handmade Key Chain Green',
    category: 'keychains',
    price: 24,
    originalPrice: null,
    rating: 4.9,
    reviews: 9,
    isBestSeller: false,
    isNew: true,
    personalizable: true,
    leatherType: 'Hand-Stitched Croco',
    rfid: false,
    colors: ['#3b5e4c', '#1a1816', '#9a5b2c'],
    image:
      'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&w=600&q=80',
    description:
      'Artisan-crafted leather key fob with solid brass split ring. Compact, durable, and personalizable.',
  },
  {
    id: 'p10',
    name: 'Polished Silver Curved Ratchet Buckle 1.38"',
    shortName: 'Polished Silver Ratchet Buckle',
    category: 'buckles',
    price: 23,
    originalPrice: null,
    rating: 4.8,
    reviews: 12,
    isBestSeller: false,
    isNew: true,
    personalizable: false,
    leatherType: 'Solid Zinc Alloy',
    rfid: false,
    colors: ['#c0c4c8', '#43464b', '#1a1816', '#d4af37'],
    image:
      'https://images.unsplash.com/photo-1559563458-527698bf5295?auto=format&fit=crop&w=600&q=80',
    description:
      'Interchangeable 1.38" curved ratchet buckle compatible with all Hedonist 1.38" leather belt straps.',
  },
  {
    id: 'p11',
    name: 'Tan Quick Release Leather Watch Band',
    shortName: 'Tan Quick Release Watch Band',
    category: 'watch-bands',
    price: 28,
    originalPrice: null,
    rating: 4.7,
    reviews: 9,
    isBestSeller: false,
    isNew: false,
    personalizable: false,
    leatherType: 'Full-Grain Smooth',
    rfid: false,
    colors: ['#9a5b2c', '#3d2720', '#1a1816', '#f2f0eb'],
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
    description:
      'Tool-free quick-release spring bars with soft nubuck lining for all-day wrist comfort.',
  },
  {
    id: 'p12',
    name: 'Handmade Leather Luggage Tag — Cognac',
    shortName: 'Handmade Luggage Tag Cognac',
    category: 'luggage-tags',
    price: 18,
    originalPrice: null,
    rating: 4.9,
    reviews: 16,
    isBestSeller: false,
    isNew: true,
    personalizable: true,
    leatherType: 'Hand Saddle-Stitched',
    rfid: false,
    colors: ['#9a5b2c', '#7c1f24', '#3d2720'],
    image:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80',
    description:
      'Privacy-flap luggage tag with sturdy buckle strap. Add free monogramming so your bag stands out on any carousel.',
  },
];

export const FOIL_OPTIONS = [
  { id: 'blind', label: 'Blind (No Foil)', hex: '#3d2720' },
  { id: 'gold', label: 'Gold Foil', hex: '#d4af37' },
  { id: 'silver', label: 'Silver Foil', hex: '#c0c4c8' },
  { id: 'black', label: 'Black Foil', hex: '#1a1816' },
];

export const COUPONS = [
  { code: 'HEDONIST10', description: '10% off orders over $120', minSpend: 120, discountPct: 10 },
  { code: 'CRAFT15', description: '$15 off your first handmade item', minSpend: 75, flatDiscount: 15 },
];
