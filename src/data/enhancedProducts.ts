interface ProductVariant {
  id: string;
  name: string;
  price: number;
  color: string;
  colorName: string;
  image: string;
  availableSizes: string[];
  sku: string;
  inventory: number;
  onSale?: boolean;
  salePrice?: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  detailedDescription: string;
  category: string[];
  brand: string;
  rating: number;
  reviewCount: number;
  isNew: boolean;
  isBestSeller: boolean;
  isFeatured: boolean;
  tags: string[];
  variants: ProductVariant[];
  features: string[];
  materials: string[];
  careInstructions: string[];
  shippingInfo: {
    weight: string;
    dimensions: string;
    origin: string;
    deliveryTime: string;
  };
  returnPolicy: string;
  warranty: string;
}

const brands = ['Morinchi Heritage', 'Morinchi Classic', 'Morinchi Premium'];
const categories = ['dress', 'casual', 'athletic', 'boots', 'loafers', 'sneakers'];
const colors = [
  { name: 'Black', value: '#1A1A1A' },
  { name: 'Dark Brown', value: '#3D2B1F' },
  { name: 'Chestnut', value: '#7B3F00' },
  { name: 'Taupe', value: '#8D6E63' },
  { name: 'Navy', value: '#1E3A8A' },
  { name: 'Burgundy', value: '#7F1D1D' },
  { name: 'Oxblood', value: '#4A0404' },
  { name: 'Tobacco', value: '#713F12' },
  { name: 'Cognac', value: '#9A3412' },
  { name: 'Tan', value: '#B45309' }
];

// Helper function to generate a random SKU
const generateSKU = (prefix: string) => {
  return `${prefix}-${Math.floor(1000 + Math.random() * 9000)}`;
};

// Sample product data
export const enhancedProducts: Product[] = [
  {
    id: '1',
    name: 'Classic Oxford',
    slug: 'classic-oxford',
    description: 'Handcrafted full-grain leather Oxford shoes with Goodyear welt construction for durability and comfort.',
    detailedDescription: 'Our Classic Oxford shoes are meticulously crafted using the finest full-grain leather, featuring a timeless design that combines traditional craftsmanship with modern comfort. The Goodyear welt construction ensures durability and allows for multiple resoles, making these a long-term investment in your wardrobe.',
    category: ['dress', 'formal'],
    brand: 'Morinchi Heritage',
    rating: 4.8,
    reviewCount: 124,
    isNew: false,
    isBestSeller: true,
    isFeatured: true,
    tags: ['best-seller', 'premium', 'classic'],
    features: [
      'Goodyear welt construction',
      'Full-grain leather upper',
      'Leather lining',
      'Leather sole',
      'Made in Italy',
      'Cushioned insole',
      '360° Goodyear welt',
      'Hand-painted edges'
    ],
    materials: [
      'Upper: 100% Full-grain leather',
      'Lining: 100% Leather',
      'Sole: 100% Leather',
      'Insole: Cushioned leather',
      'Welt: 360° Goodyear'
    ],
    careInstructions: [
      'Use shoe trees to maintain shape',
      'Clean with a soft brush or damp cloth',
      'Apply shoe cream regularly',
      'Use shoe horn when putting on',
      'Rotate with other pairs',
      'Store in a cool, dry place'
    ],
    shippingInfo: {
      weight: '1.2 kg',
      dimensions: '32 x 22 x 12 cm',
      origin: 'Italy',
      deliveryTime: '3-5 business days'
    },
    returnPolicy: '30-day return policy. Items must be unworn and in original packaging.',
    warranty: '1-year craftsmanship warranty',
    variants: [
      {
        id: '1-1',
        name: 'Black',
        price: 69.99,
        color: '#1A1A1A',
        colorName: 'Black',
        image: '/shoes-photo/25718-001_t.jpg',
        availableSizes: ['7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12', '12.5', '13'],
        sku: generateSKU('OX-BLACK'),
        inventory: 45,
        onSale: false
      },
      {
        id: '1-2',
        name: 'Chestnut',
        price: 69.99,
        color: '#7B3F00',
        colorName: 'Chestnut',
        image: '/shoes-photo/25718-240_t.jpg',
        availableSizes: ['7', '8', '8.5', '9', '9.5', '10', '11', '12'],
        sku: generateSKU('OX-CHESTNUT'),
        inventory: 32,
        onSale: true,
        salePrice: 59.99
      },
      {
        id: '1-3',
        name: 'Oxblood',
        price: 74.99,
        color: '#4A0404',
        colorName: 'Oxblood',
        image: '/shoes-photo/oxblood-oxford.jpg',
        availableSizes: ['7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '12'],
        sku: generateSKU('OX-OXBLOOD'),
        inventory: 28,
        onSale: false
      }
    ]
  },
  {
    id: '2',
    name: 'Premium Derby',
    slug: 'premium-derby',
    description: 'Elegant derby shoes with a modern twist, featuring premium leather and comfortable cushioning.',
    detailedDescription: 'Our Premium Derby shoes combine classic style with modern comfort. Made from high-quality full-grain leather, these derbies feature a durable rubber sole with excellent grip and a cushioned insole for all-day comfort. The Goodyear welt construction ensures durability and allows for resoling, making them a sustainable choice for your wardrobe.',
    category: ['dress', 'casual'],
    brand: 'Morinchi Premium',
    rating: 4.7,
    reviewCount: 89,
    isNew: true,
    isBestSeller: true,
    isFeatured: true,
    tags: ['new-arrival', 'premium', 'comfort'],
    features: [
      'Goodyear welt construction',
      'Premium full-grain leather',
      'Leather lining',
      'Rubber sole with grip',
      'Cushioned insole',
      'Made in Spain',
      'Breathable leather lining',
      'Hand-painted edges'
    ],
    materials: [
      'Upper: 100% Full-grain leather',
      'Lining: 100% Leather',
      'Sole: Durable rubber',
      'Insole: Cushioned with memory foam',
      'Welt: 360° Goodyear'
    ],
    careInstructions: [
      'Use shoe trees to maintain shape',
      'Clean with a damp cloth',
      'Apply leather conditioner monthly',
      'Use water repellent spray',
      'Store in a cool, dry place',
      'Avoid excessive water exposure'
    ],
    shippingInfo: {
      weight: '1.1 kg',
      dimensions: '31 x 21 x 11 cm',
      origin: 'Spain',
      deliveryTime: '3-7 business days'
    },
    returnPolicy: '30-day return policy. Items must be in original condition with tags attached.',
    warranty: '2-year craftsmanship warranty',
    variants: [
      {
        id: '2-1',
        name: 'Dark Brown',
        price: 79.99,
        color: '#3D2B1F',
        colorName: 'Dark Brown',
        image: '/shoes-photo/derby-dark-brown.jpg',
        availableSizes: ['7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '12'],
        sku: generateSKU('DB-DARKBROWN'),
        inventory: 38,
        onSale: false
      },
      {
        id: '2-2',
        name: 'Navy',
        price: 84.99,
        color: '#1E3A8A',
        colorName: 'Navy',
        image: '/shoes-photo/derby-navy.jpg',
        availableSizes: ['7', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12'],
        sku: generateSKU('DB-NAVY'),
        inventory: 25,
        onSale: true,
        salePrice: 74.99
      },
      {
        id: '2-3',
        name: 'Black',
        price: 79.99,
        color: '#1A1A1A',
        colorName: 'Black',
        image: '/shoes-photo/derby-black.jpg',
        availableSizes: ['7', '7.5', '8', '8.5', '9', '9.5', '10', '11', '12'],
        sku: generateSKU('DB-BLACK'),
        inventory: 42,
        onSale: false
      }
    ]
  },
  {
    id: '3',
    name: 'Casual Loafers',
    slug: 'casual-loafers',
    description: 'Versatile penny loafers perfect for both casual and smart-casual occasions.',
    detailedDescription: 'Our Casual Loafers are the perfect blend of comfort and style. Made from supple leather with a soft lining, these loafers feature a comfortable rubber sole and a classic penny loafer design. The unlined construction makes them lightweight and perfect for warmer weather, while the cushioned insole provides all-day comfort.',
    category: ['casual', 'loafers'],
    brand: 'Morinchi Classic',
    rating: 4.5,
    reviewCount: 156,
    isNew: false,
    isBestSeller: true,
    isFeatured: true,
    tags: ['best-seller', 'casual', 'versatile'],
    features: [
      'Genuine leather upper',
      'Leather lining',
      'Lightweight rubber sole',
      'Cushioned insole',
      'Penny loafer design',
      'Unlined construction',
      'Handcrafted',
      'Versatile styling'
    ],
    materials: [
      'Upper: 100% Genuine leather',
      'Lining: 100% Leather',
      'Sole: Lightweight rubber',
      'Insole: Cushioned',
      'Decoration: Metal hardware'
    ],
    careInstructions: [
      'Use shoe trees to maintain shape',
      'Clean with a soft brush or damp cloth',
      'Apply leather conditioner',
      'Use water repellent spray',
      'Store in a cool, dry place',
      'Avoid excessive water exposure'
    ],
    shippingInfo: {
      weight: '0.9 kg',
      dimensions: '30 x 20 x 10 cm',
      origin: 'Portugal',
      deliveryTime: '5-10 business days'
    },
    returnPolicy: '30-day return policy. Items must be unworn and in original packaging.',
    warranty: '1-year craftsmanship warranty',
    variants: [
      {
        id: '3-1',
        name: 'Tan',
        price: 64.99,
        color: '#B45309',
        colorName: 'Tan',
        image: '/shoes-photo/loafer-tan.jpg',
        availableSizes: ['7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12'],
        sku: generateSKU('LF-TAN'),
        inventory: 52,
        onSale: false
      },
      {
        id: '3-2',
        name: 'Burgundy',
        price: 69.99,
        color: '#7F1D1D',
        colorName: 'Burgundy',
        image: '/shoes-photo/loafer-burgundy.jpg',
        availableSizes: ['7', '8', '8.5', '9', '9.5', '10', '10.5', '11', '12'],
        sku: generateSKU('LF-BURGUNDY'),
        inventory: 28,
        onSale: true,
        salePrice: 59.99
      },
      {
        id: '3-3',
        name: 'Black',
        price: 64.99,
        color: '#1A1A1A',
        colorName: 'Black',
        image: '/shoes-photo/loafer-black.jpg',
        availableSizes: ['7', '7.5', '8', '8.5', '9', '9.5', '10', '11', '12'],
        sku: generateSKU('LF-BLACK'),
        inventory: 47,
        onSale: false
      }
    ]
  },
  {
    id: '4',
    name: 'Athletic Runner',
    slug: 'athletic-runner',
    description: 'High-performance running shoes with advanced cushioning technology for maximum comfort.',
    detailedDescription: 'The Athletic Runner shoes are designed for serious runners who demand both performance and style. Featuring our proprietary cushioning technology, these shoes provide excellent shock absorption and energy return. The breathable mesh upper keeps your feet cool, while the durable rubber outsole offers superior traction on various surfaces. Perfect for both training and casual wear.',
    category: ['athletic', 'sneakers'],
    brand: 'Morinchi Sport',
    rating: 4.9,
    reviewCount: 231,
    isNew: true,
    isBestSeller: true,
    isFeatured: true,
    tags: ['new-arrival', 'performance', 'comfort'],
    features: [
      'Breathable mesh upper',
      'Advanced cushioning technology',
      'Shock-absorbing midsole',
      'Durable rubber outsole',
      'Reinforced toe cap',
      'Padded collar and tongue',
      'Moisture-wicking lining',
      'Reflective elements for visibility'
    ],
    materials: [
      'Upper: Engineered mesh with synthetic overlays',
      'Lining: Moisture-wicking textile',
      'Midsole: EVA foam with responsive cushioning',
      'Outsole: Durable rubber with flex grooves',
      'Insole: Removable, cushioned'
    ],
    careInstructions: [
      'Hand wash with mild detergent',
      'Air dry away from direct heat',
      'Remove insoles and laces before cleaning',
      'Use a soft brush for stubborn stains',
      'Avoid machine washing or drying',
      'Store in a well-ventilated area'
    ],
    shippingInfo: {
      weight: '0.7 kg',
      dimensions: '32 x 24 x 12 cm',
      origin: 'Vietnam',
      deliveryTime: '7-14 business days'
    },
    returnPolicy: '60-day return policy for unworn shoes in original condition.',
    warranty: '6-month manufacturer warranty',
    variants: [
      {
        id: '4-1',
        name: 'Black/Red',
        price: 89.99,
        color: '#1A1A1A',
        colorName: 'Black/Red',
        image: '/shoes-photo/runner-black-red.jpg',
        availableSizes: ['7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12', '13'],
        sku: generateSKU('RN-BLACKRED'),
        inventory: 67,
        onSale: false
      },
      {
        id: '4-2',
        name: 'White/Blue',
        price: 94.99,
        color: '#FFFFFF',
        colorName: 'White/Blue',
        image: '/shoes-photo/runner-white-blue.jpg',
        availableSizes: ['7', '8', '8.5', '9', '9.5', '10', '10.5', '11', '12'],
        sku: generateSKU('RN-WHITEBLUE'),
        inventory: 42,
        onSale: true,
        salePrice: 84.99
      },
      {
        id: '4-3',
        name: 'Gray/Orange',
        price: 89.99,
        color: '#808080',
        colorName: 'Gray/Orange',
        image: '/shoes-photo/runner-gray-orange.jpg',
        availableSizes: ['7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12', '13'],
        sku: generateSKU('RN-GRAYORANGE'),
        inventory: 38,
        onSale: false
      }
    ]
  },
  {
    id: '5',
    name: 'Leather Boots',
    slug: 'leather-boots',
    description: 'Stylish leather boots with a rugged sole, perfect for both urban and outdoor adventures.',
    detailedDescription: 'Our Leather Boots are built to last, featuring full-grain leather uppers, a durable rubber lug sole, and a comfortable cushioned insole. The classic lace-up design with metal eyelets provides a secure fit, while the padded collar offers additional ankle support. These boots are water-resistant and designed to withstand various weather conditions, making them perfect for year-round wear.',
    category: ['boots', 'casual'],
    brand: 'Morinchi Premium',
    rating: 4.8,
    reviewCount: 178,
    isNew: false,
    isBestSeller: true,
    isFeatured: true,
    tags: ['best-seller', 'weather-resistant', 'durable'],
    features: [
      'Full-grain leather upper',
      'Durable rubber lug sole',
      'Cushioned insole',
      'Padded collar for ankle support',
      'Metal eyelets',
      'Water-resistant',
      'Goodyear welt construction',
      'Made in Portugal'
    ],
    materials: [
      'Upper: 100% Full-grain leather',
      'Lining: 100% Textile',
      'Sole: Durable rubber',
      'Insole: Cushioned',
      'Hardware: Metal eyelets and hooks'
    ],
    careInstructions: [
      'Clean with a damp cloth',
      'Use leather conditioner regularly',
      'Apply water repellent spray',
      'Use shoe trees to maintain shape',
      'Store in a cool, dry place',
      'Avoid excessive water exposure'
    ],
    shippingInfo: {
      weight: '1.5 kg',
      dimensions: '35 x 25 x 15 cm',
      origin: 'Portugal',
      deliveryTime: '5-10 business days'
    },
    returnPolicy: '30-day return policy. Items must be in original condition with tags attached.',
    warranty: '2-year craftsmanship warranty',
    variants: [
      {
        id: '5-1',
        name: 'Dark Brown',
        price: 129.99,
        color: '#3D2B1F',
        colorName: 'Dark Brown',
        image: '/shoes-photo/boot-darkbrown.jpg',
        availableSizes: ['7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12', '13'],
        sku: generateSKU('BT-DARKBROWN'),
        inventory: 32,
        onSale: false
      },
      {
        id: '5-2',
        name: 'Black',
        price: 134.99,
        color: '#1A1A1A',
        colorName: 'Black',
        image: '/shoes-photo/boot-black.jpg',
        availableSizes: ['7', '8', '8.5', '9', '9.5', '10', '10.5', '11', '12'],
        sku: generateSKU('BT-BLACK'),
        inventory: 28,
        onSale: true,
        salePrice: 119.99
      },
      {
        id: '5-3',
        name: 'Tobacco',
        price: 129.99,
        color: '#713F12',
        colorName: 'Tobacco',
        image: '/shoes-photo/boot-tobacco.jpg',
        availableSizes: ['7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12', '13'],
        sku: generateSKU('BT-TOBACCO'),
        inventory: 24,
        onSale: false
      }
    ]
  },
  {
    id: '6',
    name: 'Minimalist Sneakers',
    slug: 'minimalist-sneakers',
    description: 'Clean, minimalist sneakers with premium materials and timeless design.',
    detailedDescription: 'The Minimalist Sneakers are the perfect combination of style and comfort. Featuring a sleek, streamlined design, these sneakers are made from premium leather with a soft textile lining. The flexible rubber sole provides excellent traction while maintaining a low-profile look. The memory foam insole ensures all-day comfort, making these sneakers perfect for both casual outings and everyday wear.',
    category: ['sneakers', 'casual'],
    brand: 'Morinchi Classic',
    rating: 4.6,
    reviewCount: 203,
    isNew: true,
    isBestSeller: true,
    isFeatured: true,
    tags: ['minimalist', 'versatile', 'comfortable'],
    features: [
      'Premium leather upper',
      'Textile lining',
      'Memory foam insole',
      'Flexible rubber sole',
      'Minimalist design',
      'Padded collar',
      'Lace-up closure',
      'Lightweight construction'
    ],
    materials: [
      'Upper: 100% Premium leather',
      'Lining: 100% Textile',
      'Sole: Flexible rubber',
      'Insole: Memory foam',
      'Laces: Cotton/polyester blend'
    ],
    careInstructions: [
      'Wipe clean with a damp cloth',
      'Use a soft brush for scuffs',
      'Air dry away from direct heat',
      'Use a suede brush for suede versions',
      'Store with shoe trees to maintain shape',
      'Avoid machine washing'
    ],
    shippingInfo: {
      weight: '0.8 kg',
      dimensions: '32 x 22 x 12 cm',
      origin: 'Italy',
      deliveryTime: '3-7 business days'
    },
    returnPolicy: '30-day return policy. Items must be unworn and in original packaging.',
    warranty: '1-year craftsmanship warranty',
    variants: [
      {
        id: '6-1',
        name: 'White',
        price: 74.99,
        color: '#FFFFFF',
        colorName: 'White',
        image: '/shoes-photo/sneaker-white.jpg',
        availableSizes: ['7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12'],
        sku: generateSKU('SN-WHITE'),
        inventory: 58,
        onSale: false
      },
      {
        id: '6-2',
        name: 'Black',
        price: 74.99,
        color: '#1A1A1A',
        colorName: 'Black',
        image: '/shoes-photo/sneaker-black.jpg',
        availableSizes: ['7', '8', '8.5', '9', '9.5', '10', '10.5', '11', '12'],
        sku: generateSKU('SN-BLACK'),
        inventory: 62,
        onSale: true,
        salePrice: 64.99
      },
      {
        id: '6-3',
        name: 'Taupe',
        price: 79.99,
        color: '#8D6E63',
        colorName: 'Taupe',
        image: '/shoes-photo/sneaker-taupe.jpg',
        availableSizes: ['7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12'],
        sku: generateSKU('SN-TAUPE'),
        inventory: 35,
        onSale: false
      },
      {
        id: '6-4',
        name: 'Navy',
        price: 79.99,
        color: '#1E3A8A',
        colorName: 'Navy',
        image: '/shoes-photo/sneaker-navy.jpg',
        availableSizes: ['7', '8', '8.5', '9', '9.5', '10', '10.5', '11', '12'],
        sku: generateSKU('SN-NAVY'),
        inventory: 41,
        onSale: false
      }
    ]
  }
];

// Helper functions
export const getProductBySlug = (slug: string): Product | undefined => {
  return enhancedProducts.find(product => product.slug === slug);
};

export const getRelatedProducts = (currentProductId: string, categories: string[], limit = 4): Product[] => {
  return enhancedProducts
    .filter(product => 
      product.id !== currentProductId && 
      product.category.some(cat => categories.includes(cat))
    )
    .slice(0, limit);
};

export const getFeaturedProducts = (limit = 6): Product[] => {
  return enhancedProducts
    .filter(product => product.isFeatured)
    .slice(0, limit);
};

export const getNewArrivals = (limit = 6): Product[] => {
  return enhancedProducts
    .filter(product => product.isNew)
    .slice(0, limit);
};

export const getBestSellers = (limit = 6): Product[] => {
  return enhancedProducts
    .filter(product => product.isBestSeller)
    .slice(0, limit);
};
