// lib/seed.ts — 10 highly detailed dummy products (electronics + fashion mix)

export const seedProducts = [
  // ── ELECTRONICS ──────────────────────────────────────────────────────
  {
    title: 'Samsung Galaxy S25 Ultra',
    slug: 'samsung-galaxy-s25-ultra',
    description:
      'Experience the ultimate smartphone with the Galaxy S25 Ultra. Powered by the latest Snapdragon 8 Elite processor with 12GB RAM and 256GB storage. Features a stunning 6.8" Dynamic AMOLED 2X display, 200MP Quad-camera array with 100x Space Zoom, 5000mAh battery with 45W fast charging, and the built-in S Pen for precision creativity.',
    price: 289999,
    discountPrice: 259999,
    mainImage: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?q=80&w=800&auto=format&fit=crop',
    imageGallery: [
      'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1567581935884-3349723552ca?q=80&w=800&auto=format&fit=crop',
    ],
    category: 'Electronics',
    subCategory: 'Smartphones',
    brand: 'Samsung',
    stock: 45,
    ratingsAverage: 4.8,
    numReviews: 312,
  },
  {
    title: 'Apple MacBook Pro M4 14"',
    slug: 'apple-macbook-pro-m4-14',
    description:
      'The most powerful MacBook Pro ever. With the M4 Pro chip, enjoy unprecedented performance for demanding tasks like 8K video editing, 3D rendering, and machine learning. Features 18GB unified memory, 512GB SSD, Liquid Retina XDR display, and up to 22 hours of battery life. Thunderbolt 4 ports and MagSafe 3 charging.',
    price: 549999,
    discountPrice: 499999,
    mainImage: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop',
    imageGallery: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop',
    ],
    category: 'Electronics',
    subCategory: 'Laptops',
    brand: 'Apple',
    stock: 20,
    ratingsAverage: 4.9,
    numReviews: 178,
  },
  {
    title: 'Sony WH-1000XM6 Headphones',
    slug: 'sony-wh-1000xm6-headphones',
    description:
      'Industry-leading noise cancellation meets 40-hour battery life. The XM6 features Sony\'s new QN3 processor, dual-layer liquid crystal polymer drivers for crisp highs and deep lows, multipoint connection for up to 3 devices, and crystal-clear hands-free calling with precise voice pickup. Foldable design with plush cushioned ear pads.',
    price: 89999,
    discountPrice: 74999,
    mainImage: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop',
    imageGallery: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop',
    ],
    category: 'Electronics',
    subCategory: 'Audio',
    brand: 'Sony',
    stock: 78,
    ratingsAverage: 4.7,
    numReviews: 524,
  },
  {
    title: 'LG OLED evo C4 55" 4K TV',
    slug: 'lg-oled-c4-55-4k-tv',
    description:
      'Immerse yourself in perfect blacks and infinite contrast with LG\'s OLED evo panel. Powered by the Alpha 9 AI Processor Gen7, this TV delivers true 4K at 120Hz, Dolby Vision IQ, Dolby Atmos, NVIDIA G-Sync, AMD FreeSync Premium. 4 HDMI 2.1 ports, webOS 24 smart platform, and Bluetooth 5.0.',
    price: 399999,
    discountPrice: 349999,
    mainImage: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?q=80&w=800&auto=format&fit=crop',
    imageGallery: [
      'https://images.unsplash.com/photo-1593784991095-a205069470b6?q=80&w=800&auto=format&fit=crop',
    ],
    category: 'Electronics',
    subCategory: 'TVs',
    brand: 'LG',
    stock: 12,
    ratingsAverage: 4.9,
    numReviews: 89,
  },
  {
    title: 'Xiaomi Redmi Note 13 Pro 5G',
    slug: 'xiaomi-redmi-note-13-pro-5g',
    description:
      'Premium performance at an unbeatable price. The Redmi Note 13 Pro 5G packs a 200MP OIS camera, 6.67" AMOLED curved display at 144Hz, Snapdragon 7s Gen 2, 5100mAh battery with 67W HyperCharge, and premium glass-and-aluminum design. Available in Midnight Black, Arctic White, and Ocean Teal.',
    price: 69999,
    discountPrice: 59999,
    mainImage: 'https://images.unsplash.com/photo-1580910051074-3eb694886505?q=80&w=800&auto=format&fit=crop',
    imageGallery: [
      'https://images.unsplash.com/photo-1580910051074-3eb694886505?q=80&w=800&auto=format&fit=crop',
    ],
    category: 'Electronics',
    subCategory: 'Smartphones',
    brand: 'Xiaomi',
    stock: 120,
    ratingsAverage: 4.5,
    numReviews: 867,
  },
  {
    title: 'Logitech MX Master 3S Mouse',
    slug: 'logitech-mx-master-3s-mouse',
    description:
      'The most advanced master series mouse ever made. Features a near-silent MagSpeed electromagnetic scroll wheel, 8000 DPI Darkfield sensor that works on any surface including glass, USB-C quick charging (1 min charge = 3 hrs use), and Logi Bolt receiver with multi-device Bluetooth pairing for up to 3 computers.',
    price: 19999,
    discountPrice: 16999,
    mainImage: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?q=80&w=800&auto=format&fit=crop',
    imageGallery: [
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?q=80&w=800&auto=format&fit=crop',
    ],
    category: 'Electronics',
    subCategory: 'Accessories',
    brand: 'Logitech',
    stock: 200,
    ratingsAverage: 4.8,
    numReviews: 1243,
  },

  // ── FASHION ─────────────────────────────────────────────────────────
  {
    title: 'Premium Slim-Fit Chinos – Men',
    slug: 'premium-slim-fit-chinos-men',
    description:
      'Crafted from 98% premium cotton with 2% elastane for the perfect stretch. These slim-fit chinos feature a mid-rise waist, zip-fly closure, two side pockets, two back pockets, and a clean hemmed finish. Machine washable and wrinkle-resistant — ideal for both office and casual settings. Available in Navy, Olive, Beige, and Charcoal.',
    price: 4999,
    discountPrice: 3499,
    mainImage: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=800&auto=format&fit=crop',
    imageGallery: [
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=800&auto=format&fit=crop',
    ],
    category: 'Fashion',
    subCategory: "Men's Pants",
    brand: 'NexWear',
    stock: 500,
    ratingsAverage: 4.4,
    numReviews: 328,
  },
  {
    title: 'Classic Oversized Hoodie – Unisex',
    slug: 'classic-oversized-hoodie-unisex',
    description:
      'The ultimate comfort hoodie made from 320GSM premium fleece cotton blend. Features a spacious kangaroo pocket, ribbed cuffs and hem, adjustable drawstring hood, and reinforced double-stitched seams. Pre-washed to prevent shrinkage. Available in 12 colors including Stone, Forest Green, Black, and Dusty Rose. Sizes XS to 3XL.',
    price: 5999,
    discountPrice: 4499,
    mainImage: 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?q=80&w=800&auto=format&fit=crop',
    imageGallery: [
      'https://images.unsplash.com/photo-1556821840-3a63f15732ce?q=80&w=800&auto=format&fit=crop',
    ],
    category: 'Fashion',
    subCategory: 'Hoodies & Sweatshirts',
    brand: 'UrbanThread',
    stock: 350,
    ratingsAverage: 4.7,
    numReviews: 612,
  },
  {
    title: 'Women\'s Floral Wrap Midi Dress',
    slug: 'womens-floral-wrap-midi-dress',
    description:
      'An elegant wrap-style midi dress in lightweight viscose fabric with a beautiful floral print. Features a V-neckline, adjustable self-tie waist belt, flared A-line skirt, and short flutter sleeves. Perfect for brunches, garden parties, and office wear. Fully lined. Available in Blue Floral, Pink Garden, and Sage Bloom. Sizes XS–XL.',
    price: 6499,
    discountPrice: 5199,
    mainImage: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=800&auto=format&fit=crop',
    imageGallery: [
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=800&auto=format&fit=crop',
    ],
    category: 'Fashion',
    subCategory: "Women's Dresses",
    brand: 'FloraBelle',
    stock: 220,
    ratingsAverage: 4.6,
    numReviews: 445,
  },
  {
    title: 'Nike Air Max 270 React – Men',
    slug: 'nike-air-max-270-react-men',
    description:
      'Combining the soft comfort of React foam with the iconic 270 Air unit for unparalleled cushioning. The engineered mesh upper provides breathability and support where you need it most. Features a rubber traction sole for all-day wear. Available in Black/White, Triple Black, and Blue Fury. Sizes UK 6–12.',
    price: 24999,
    discountPrice: 19999,
    mainImage: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop',
    imageGallery: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop',
    ],
    category: 'Fashion',
    subCategory: "Men's Shoes",
    brand: 'Nike',
    stock: 85,
    ratingsAverage: 4.8,
    numReviews: 923,
  },
];
