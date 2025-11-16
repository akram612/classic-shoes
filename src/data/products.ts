interface ProductVariant {
  id: string;
  name: string;
  price: number;
  color: string;
  image: string;
  availableSizes: string[];
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  variants: ProductVariant[];
  features: string[];
  materials: string[];
  careInstructions: string[];
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Classic Oxford',
    slug: 'classic-oxford',
    description: 'Handcrafted full-grain leather Oxford shoes with Goodyear welt construction for durability and comfort.',
    category: 'dress',
    features: [
      'Goodyear welt construction',
      'Full-grain leather upper',
      'Leather lining',
      'Leather sole',
      'Made in Italy'
    ],
    materials: [
      'Upper: 100% Full-grain leather',
      'Lining: 100% Leather',
      'Sole: 100% Leather'
    ],
    careInstructions: [
      'Use shoe trees to maintain shape',
      'Clean with a soft brush or damp cloth',
      'Apply shoe cream regularly',
      'Use shoe horn when putting on'
    ],
    variants: [
      {
        id: '1-1',
        name: 'Black',
        price: 69.99,
        color: '#1A1A1A',
        image: '/shoes-photo/25718-001_t.jpg',
        availableSizes: ['7', '8', '9', '10', '11', '12']
      },
      {
        id: '1-2',
        name: 'Chestnut',
        price: 69.99,
        color: '#7B3F00',
        image: '/shoes-photo/25718-240_t.jpg',
        availableSizes: ['7', '8', '9', '10', '11']
      }
    ]
  },
  {
    id: '2',
    name: 'Modern Derby',
    slug: 'modern-derby',
    description: 'Contemporary Derby shoes featuring a sleek silhouette with premium leather and comfortable cushioning.',
    category: 'casual',
    features: [
      'Blake stitched construction',
      'Premium leather upper',
      'Leather lining',
      'Rubber sole for grip',
      'Made in Portugal'
    ],
    materials: [
      'Upper: Premium calf leather',
      'Lining: 100% Leather',
      'Sole: Durable rubber'
    ],
    careInstructions: [
      'Wipe with a damp cloth',
      'Use cedar shoe trees',
      'Apply leather conditioner monthly',
      'Protect with water repellent spray'
    ],
    variants: [
      {
        id: '2-1',
        name: 'Dark Brown',
        price: 64.99,
        color: '#3D2B1F',
        image: '/shoes-photo/25751-226_t.jpg',
        availableSizes: ['7', '8', '9', '10', '11', '12']
      },
      {
        id: '2-2',
        name: 'Black',
        price: 64.99,
        color: '#1A1A1A',
        image: '/shoes-photo/25751-001_t.jpg',
        availableSizes: ['7', '8', '9', '10', '11']
      }
    ]
  },
  {
    id: '3',
    name: 'Casual Loafers',
    slug: 'casual-loafers',
    description: 'Versatile penny loafers made from supple leather with a comfortable, flexible sole for all-day wear.',
    category: 'casual',
    features: [
      'Hand-sewn moccasin construction',
      'Soft leather upper',
      'Leather lining',
      'Flexible rubber sole',
      'Made in Spain'
    ],
    materials: [
      'Upper: Full-grain leather',
      'Lining: Calf leather',
      'Sole: Flexible rubber'
    ],
    careInstructions: [
      'Clean with a soft brush',
      'Use cedar shoe trees',
      'Condition with leather cream',
      'Store in a dry place'
    ],
    variants: [
      {
        id: '3-1',
        name: 'Brown',
        price: 59.99,
        color: '#5D4037',
        image: '/shoes-photo/25750-226_t.jpg',
        availableSizes: ['7', '8', '9', '10', '11']
      },
      {
        id: '3-2',
        name: 'Black',
        price: 59.99,
        color: '#1A1A1A',
        image: '/shoes-photo/25750-001_t.jpg',
        availableSizes: ['7', '8', '9', '10', '11', '12']
      }
    ]
  },
  {
    id: '4',
    name: 'Elegant Monk Strap',
    slug: 'elegant-monk-strap',
    description: 'Sophisticated monk strap shoes with a modern twist, featuring premium leather and a secure buckle closure.',
    category: 'dress',
    features: [
      'Single monk strap design',
      'High-quality leather upper',
      'Leather lining',
      'Leather sole',
      'Made in Italy'
    ],
    materials: [
      'Upper: Italian calf leather',
      'Lining: 100% Leather',
      'Sole: Leather with rubber top piece'
    ],
    careInstructions: [
      'Brush regularly',
      'Use shoe trees',
      'Polish with matching cream',
      'Avoid excessive water exposure'
    ],
    variants: [
      {
        id: '4-1',
        name: 'Dark Brown',
        price: 74.99,
        color: '#3E2723',
        image: '/shoes-photo/25753-001.jpg',
        availableSizes: ['8', '9', '10', '11', '12']
      },
      {
        id: '4-2',
        name: 'Black',
        price: 74.99,
        color: '#1A1A1A',
        image: '/shoes-photo/25719-240_t.jpg',
        availableSizes: ['7', '8', '9', '10', '11']
      }
    ]
  },
  {
    id: '5',
    name: 'Comfort Moccasins',
    slug: 'comfort-moccasins',
    description: 'Hand-stitched moccasins with a soft leather upper and flexible sole for ultimate comfort.',
    category: 'casual',
    features: [
      'Hand-stitched construction',
      'Soft leather upper',
      'Leather lining',
      'Flexible rubber sole',
      'Made in Portugal'
    ],
    materials: [
      'Upper: Soft nubuck leather',
      'Lining: Leather',
      'Sole: Flexible rubber'
    ],
    careInstructions: [
      'Brush with suede brush',
      'Use cedar shoe trees',
      'Protect with suede protector',
      'Clean with specialized suede cleaner'
    ],
    variants: [
      {
        id: '5-1',
        name: 'Taupe',
        price: 54.99,
        color: '#8D6E63',
        image: '/shoes-photo/25752-226_t.jpg',
        availableSizes: ['7', '8', '9', '10', '11']
      },
      {
        id: '5-2',
        name: 'Black',
        price: 54.99,
        color: '#1A1A1A',
        image: '/shoes-photo/25752-001_t.jpg',
        availableSizes: ['7', '8', '9', '10', '11', '12']
      }
    ]
  },
  {
    id: '6',
    name: 'Goias Loafers',
    slug: 'goias-loafers',
    description: 'Premium leather loafers with a modern silhouette, perfect for both casual and smart-casual occasions.',
    category: 'casual',
    features: [
      'Slip-on design',
      'Premium leather upper',
      'Leather lining',
      'Cushioned insole',
      'Made in Brazil'
    ],
    materials: [
      'Upper: Full-grain leather',
      'Lining: Leather',
      'Sole: Leather with rubber grip'
    ],
    careInstructions: [
      'Wipe with a damp cloth',
      'Use shoe trees',
      'Condition regularly',
      'Protect from water'
    ],
    variants: [
      {
        id: '6-1',
        name: 'Black',
        price: 69.99,
        color: '#1A1A1A',
        image: '/shoes-photo/740373_GOIAS_FLOATER_CEDAR_ITALIA_BLACK_PROFILE_9d98cd1f-7a97-4889-b959-3bbb4bbf7789_1024x1024.jpg',
        availableSizes: ['7', '8', '9', '10', '11', '12']
      }
    ]
  }
];

export const getProductBySlug = (slug: string): Product | undefined => {
  return products.find(product => product.slug === slug);
};

export const getRelatedProducts = (currentProductId: string, category: string, limit = 3): Product[] => {
  return products
    .filter(product => product.category === category && product.id !== currentProductId)
    .slice(0, limit);
};

export const getFeaturedProducts = (): Product[] => {
  // In a real app, this would filter products marked as featured
  return products.slice(0, 6);
};

export const getNewArrivals = (): Product[] => {
  // In a real app, this would filter products added in the last 30 days
  return [...products]
    .sort(() => 0.5 - Math.random())
    .slice(0, 6);
};

export const getProductsOnSale = (): Product[] => {
  // In a real app, this would filter products with a sale price
  return [...products]
    .filter((_, index) => index % 2 === 0) // Every other product as an example
    .slice(0, 6);
};
