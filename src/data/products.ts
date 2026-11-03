import { Product } from '../types/store';

// High-fidelity image assets generated for the store
export const HERO_IMAGE = '/src/assets/images/hero_luxury_shoes_bags_1793355585393.jpg';
export const CATEGORY_BAGS_IMAGE = '/src/assets/images/category_spotlight_bags_1793355585990.jpg';
export const CATEGORY_SHOES_IMAGE = '/src/assets/images/category_spotlight_shoes_1793355587023.jpg';
export const PRODUCT_FEATURE_IMAGE = '/src/assets/images/product_feature_leather_1793355587635.jpg';

export const PRODUCTS: Product[] = [
  {
    id: 'prod-bag-01',
    name: 'Atelier Structured Tote',
    category: 'bags',
    isNewArrival: true,
    price: 24500,
    compareAtPrice: 29000,
    subtitle: 'Full-Grain Calfskin · Hand-Painted Edges',
    description: 'An architectural silhouette crafted from smooth, vegetable-tanned Italian leather. Structured to hold a 14" laptop, planner, and daily essentials with effortless elegance.',
    features: [
      'Dual reinforced rolled top handles with 22cm drop',
      'Magnetic bridge closure with interior zippered valet pocket',
      'Protective brushed brass base feet to prevent wear',
      'Custom microfiber suede lining with slip organization slots'
    ],
    materials: '100% Certified Full-Grain Tuscan Calfskin, solid brass hardware with satin finish.',
    dimensions: '38cm W × 28cm H × 14cm D',
    image: CATEGORY_BAGS_IMAGE,
    secondaryImage: HERO_IMAGE,
    colors: [
      { name: 'Deep Burgundy', hex: '#5B1D2E' },
      { name: 'Dark Espresso', hex: '#2C2222' },
      { name: 'Warm Biscuit', hex: '#CBB49E' }
    ],
    sizes: ['Standard (14" Laptop)', 'Grande (16" Laptop)'],
    rating: 4.9,
    reviewCount: 48,
    stockStatus: 'In Stock'
  },
  {
    id: 'prod-shoe-01',
    name: 'Palermo Minimalist Derby',
    category: 'shoes',
    isNewArrival: false,
    price: 19500,
    subtitle: 'Hand-Welted Loafer Sole · Burnished Saddle',
    description: 'Sculpted from supple vegetable-tanned leather with a refined almond toe and stacked wooden heel. Engineered for all-day comfort without compromising clean tailoring.',
    features: [
      'Blake-stitched construction for flexible, repairable longevity',
      'Memory foam cushioned arch insert wrapped in glove leather',
      'Reinforced heel counter prevents slipping',
      'Beveled leather sole with inset rubber traction pad'
    ],
    materials: 'French box calf leather upper, vegetable-tanned bovine lining, stacked leather heel.',
    dimensions: 'Standard D-width fitting',
    image: CATEGORY_SHOES_IMAGE,
    secondaryImage: HERO_IMAGE,
    colors: [
      { name: 'Burnished Tan', hex: '#9E5B32' },
      { name: 'Dark Espresso', hex: '#2C2222' },
      { name: 'Burgundy Cordovan', hex: '#5B1D2E' }
    ],
    sizes: ['EU 40 / US 7.5', 'EU 41 / US 8.5', 'EU 42 / US 9.5', 'EU 43 / US 10.5', 'EU 44 / US 11.5'],
    rating: 4.8,
    reviewCount: 62,
    stockStatus: 'In Stock'
  },
  {
    id: 'prod-bag-02',
    name: 'Lucca Sculpted Crossbody',
    category: 'bags',
    isNewArrival: true,
    price: 16500,
    compareAtPrice: 19500,
    subtitle: 'Dual-Tone Saddle Leather · Solid Brass Clasp',
    description: 'A modern boxy silhouette featuring contrasting pebble-grain and smooth leather. Sized specifically for your phone, cardholder, cosmetics, and keys on busy city days.',
    features: [
      'Adjustable wide leather shoulder strap with 5 pin-buckle settings',
      'Signature push-lock clasp in brushed champagne brass',
      'Exterior back slip pocket for quick transit card access',
      'Featherweight 480g design for effortless carrying'
    ],
    materials: 'Combination pebble-grain calfskin and smooth semi-aniline hide.',
    dimensions: '22cm W × 17cm H × 7cm D',
    image: PRODUCT_FEATURE_IMAGE,
    secondaryImage: CATEGORY_BAGS_IMAGE,
    colors: [
      { name: 'Two-Tone Espresso/Cream', hex: '#3E2A27' },
      { name: 'Deep Burgundy', hex: '#5B1D2E' },
      { name: 'Monochrome Noir', hex: '#1C1917' }
    ],
    sizes: ['One Size (Compact)'],
    rating: 5.0,
    reviewCount: 31,
    stockStatus: 'Low Stock'
  },
  {
    id: 'prod-shoe-02',
    name: 'Sienna Court Low Sneaker',
    category: 'shoes',
    isNewArrival: true,
    price: 17500,
    subtitle: 'Alabaster Italian Leather · Margom Rubber Cupsole',
    description: 'The definitive minimal sneaker. Clean stitch-less toe box, tonal waxed cotton laces, and a subtle debossed gold heel foil. Pairs seamlessly with tailored trousers or denim.',
    features: [
      'Authentic vulcanized Italian rubber cupsole with herringbone grip',
      'Removable molded cork and antimicrobial leather footbed',
      'Padded collar and tongue for friction-free break-in',
      'Water and stain repellent pre-treatment on leather'
    ],
    materials: 'Smooth Napa calfskin leather, full calf leather lining, natural rubber outsole.',
    dimensions: 'True to European size standard',
    image: CATEGORY_SHOES_IMAGE,
    secondaryImage: HERO_IMAGE,
    colors: [
      { name: 'Alabaster White', hex: '#F4F2EC' },
      { name: 'Warm Ecru', hex: '#E2D9CC' },
      { name: 'Midnight Espresso', hex: '#2C2222' }
    ],
    sizes: ['EU 39 / US 6.5', 'EU 40 / US 7.5', 'EU 41 / US 8.5', 'EU 42 / US 9.5', 'EU 43 / US 10.5', 'EU 44 / US 11.5'],
    rating: 4.9,
    reviewCount: 84,
    stockStatus: 'In Stock'
  },
  {
    id: 'prod-bag-03',
    name: 'Venezia Daily Top-Handle',
    category: 'bags',
    isNewArrival: false,
    price: 28500,
    subtitle: 'Trapezoid Architectural Silhouette · Detachable Strap',
    description: 'A modern interpretation of mid-century luggage. Clean angled lines with hand-stitched bar tacks and an ultra-secure zipper opening that folds flat for packing.',
    features: [
      'Removable crossbody shoulder strap with trigger clasps',
      'Interior dual bellows compartment with center zip separator',
      'Smooth Swiss Raccagni two-way top zipper',
      'Reinforced leather handle with ergonomic hand grip curve'
    ],
    materials: 'Semi-matte French calf leather with water-resistant micro wax finish.',
    dimensions: '32cm W × 24cm H × 12cm D',
    image: CATEGORY_BAGS_IMAGE,
    secondaryImage: PRODUCT_FEATURE_IMAGE,
    colors: [
      { name: 'Deep Burgundy', hex: '#5B1D2E' },
      { name: 'Caramel Amber', hex: '#B26F3D' },
      { name: 'Graphite Black', hex: '#1C1917' }
    ],
    sizes: ['Midi (Daily Carry)', 'Miniature'],
    rating: 4.7,
    reviewCount: 19,
    stockStatus: 'In Stock'
  },
  {
    id: 'prod-shoe-03',
    name: 'Milano Penny Loafer',
    category: 'shoes',
    isNewArrival: false,
    price: 21000,
    compareAtPrice: 24000,
    subtitle: 'Classic Saddle Strap · Burnished Edge Finish',
    description: 'An understated everyday slip-on. Styled with a traditional saddle cut-out strap, low stacked heel, and soft unlined forefoot for immediate softness on first wear.',
    features: [
      'Unlined vamp construction for custom glove-like molding to foot',
      'Channel-stitched leather sole with brass nail reinforcement at heel',
      'Hand-burnished toe burnish using organic carnauba waxes',
      'Antibacterial leather-wrapped padded insole'
    ],
    materials: 'Hand-selected European calf leather, oiled oak-bark leather outsole.',
    dimensions: 'Standard width (E)',
    image: CATEGORY_SHOES_IMAGE,
    secondaryImage: HERO_IMAGE,
    colors: [
      { name: 'Burnished Tan', hex: '#8F532B' },
      { name: 'Dark Burgundy', hex: '#5B1D2E' },
      { name: 'Espresso Bean', hex: '#2C2222' }
    ],
    sizes: ['EU 40 / US 7.5', 'EU 41 / US 8.5', 'EU 42 / US 9.5', 'EU 43 / US 10.5', 'EU 44 / US 11.5'],
    rating: 4.8,
    reviewCount: 39,
    stockStatus: 'In Stock'
  },
  {
    id: 'prod-bag-04',
    name: 'Bologna Soft Pleat Shoulder Bag',
    category: 'bags',
    isNewArrival: true,
    price: 18000,
    subtitle: 'Draped Glove Leather · Magnetic Ruched Closure',
    description: 'Organic fluid curves meet minimalist utility. Softly draped folds create a spacious, pillowy volume that rests comfortably under the arm or on the shoulder.',
    features: [
      'Concealed multi-point magnetic closure with tactile click',
      'Wide seamless shoulder strap that evenly distributes weight',
      'Inner zip pocket and dual phone drop pockets',
      'Soft water-repellent cotton twill lining'
    ],
    materials: 'Ultra-supple lambskin leather, bonded cotton lining.',
    dimensions: '35cm W × 22cm H × 10cm D',
    image: PRODUCT_FEATURE_IMAGE,
    secondaryImage: CATEGORY_BAGS_IMAGE,
    colors: [
      { name: 'Warm Oat Cream', hex: '#E7DDD0' },
      { name: 'Deep Burgundy', hex: '#5B1D2E' },
      { name: 'Rich Espresso', hex: '#2C2222' }
    ],
    sizes: ['Standard Shoulder Fit'],
    rating: 4.9,
    reviewCount: 27,
    stockStatus: 'Limited Batch'
  },
  {
    id: 'prod-shoe-04',
    name: 'Verona Sculpted Low Mule',
    category: 'shoes',
    isNewArrival: false,
    price: 16000,
    subtitle: 'Beveled Architectural Heel · Squared Toe',
    description: 'Geometric elegance for effortless day-to-night transitions. Features a distinct 3.5cm sculptural beveled block heel and a modern softly squared apron toe.',
    features: [
      'Stable 3.5cm wrapped block heel with rubber cap',
      'High-vamp cut prevents walking slippage',
      'High-density rebound foam footbed from heel to toe',
      'Slip-resistant textured resin outsole'
    ],
    materials: 'Supple Italian napa leather upper and lining, natural wood core heel.',
    dimensions: 'Medium standard fit',
    image: CATEGORY_SHOES_IMAGE,
    secondaryImage: HERO_IMAGE,
    colors: [
      { name: 'Deep Burgundy', hex: '#5B1D2E' },
      { name: 'Dark Espresso', hex: '#2C2222' },
      { name: 'Alabaster', hex: '#F0ECE4' }
    ],
    sizes: ['EU 37 / US 6', 'EU 38 / US 7', 'EU 39 / US 8', 'EU 40 / US 9', 'EU 41 / US 10'],
    rating: 4.6,
    reviewCount: 22,
    stockStatus: 'In Stock'
  }
];
