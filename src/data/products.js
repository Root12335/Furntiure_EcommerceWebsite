// Product images - individual chairs/furniture
import product1 from '../assets/images/1.png';
import product2 from '../assets/images/2.png';
import product3 from '../assets/images/3.png';
import product4 from '../assets/images/6-1.png';
import product5 from '../assets/images/7-1.png';
import product6 from '../assets/images/8-1.png';
import product7 from '../assets/images/9.png';
import product8 from '../assets/images/11.png';
import product9 from '../assets/images/12.png';
import product10 from '../assets/images/14.png';
import product11 from '../assets/images/Armchair.png';
import product12 from '../assets/images/Object.png';
import product13 from '../assets/images/Render-3.png';
import product14 from '../assets/images/Render-4.png';
import product15 from '../assets/images/Render-5.png';
import product16 from '../assets/images/Render-6.png';

// Category scene images
import categoryScene1 from '../assets/images/Group-9475.png';
import categoryScene2 from '../assets/images/Group-9481.png';
import categoryScene3 from '../assets/images/Group-9477-2.png';

export const products = [
  {
    id: 1,
    name: 'Luxe Tufted Armchair',
    category: 'Living Room',
    price: 320,
    oldPrice: null,
    image: product1,
    description: 'Elevate your living room with this exquisite tufted armchair. Upholstered in premium cream fabric with elegant button tufting and natural wood legs, it effortlessly blends classic sophistication with modern comfort.',
    badge: null
  },
  {
    id: 2,
    name: 'Contour Lounge Chair',
    category: 'Living Room',
    price: 280,
    oldPrice: 350,
    image: product2,
    description: 'A sculptural masterpiece with plush tufted cushioning and sleek modern legs. The Contour Lounge Chair offers the perfect balance of artistic design and everyday comfort for discerning homeowners.',
    badge: 'Sale'
  },
  {
    id: 3,
    name: 'Milano Cantilever Chair',
    category: 'Dining Room',
    price: 195,
    oldPrice: null,
    image: product3,
    description: 'Inspired by Italian craftsmanship, this cantilever chair features rich cognac leather upholstery on a sleek chrome frame. A statement piece for modern dining rooms and offices alike.',
    badge: 'New'
  },
  {
    id: 4,
    name: 'Shell Accent Chair',
    category: 'Living Room',
    price: 290,
    oldPrice: null,
    image: product4,
    description: 'With its graceful shell-shaped silhouette and channel tufting, this accent chair brings an air of elegance to any space. The neutral tone and tapered wooden legs make it endlessly versatile.',
    badge: null
  },
  {
    id: 5,
    name: 'Noir Swivel Chair',
    category: 'Office',
    price: 245,
    oldPrice: 310,
    image: product5,
    description: 'A bold and modern swivel chair with deep charcoal upholstery and contrasting black metal legs. Perfect for a contemporary home office or as a striking accent in any room.',
    badge: 'Sale'
  },
  {
    id: 6,
    name: 'CloudNest Lounge',
    category: 'Living Room',
    price: 375,
    oldPrice: 450,
    image: product6,
    description: 'Sink into pure comfort with the CloudNest Lounge. Its rounded silhouette, plush white upholstery, and natural wood legs create a cocoon of relaxation that feels like sitting on a cloud.',
    badge: 'Hot'
  },
  {
    id: 7,
    name: 'Scandinavian Bentwood',
    category: 'Seating',
    price: 210,
    oldPrice: null,
    image: product7,
    description: 'A beautiful marriage of form and function, this bentwood chair combines white tufted leather with warm wood curves. Its cantilevered design makes it a striking conversation piece.',
    badge: null
  },
  {
    id: 8,
    name: 'Comfort Swivel Lounge',
    category: 'Living Room',
    price: 340,
    oldPrice: null,
    image: product8,
    description: 'Relax in style with this plush swivel lounge chair. Featuring generous cushioning, textured fabric, and a sleek metal pedestal base, it is the ultimate reading nook companion.',
    badge: 'Popular'
  },
  {
    id: 9,
    name: 'Parsons Dining Chair',
    category: 'Dining Room',
    price: 155,
    oldPrice: null,
    image: product9,
    description: 'Classic and refined, the Parsons Dining Chair features clean lines, linen upholstery, and solid oak legs. Its understated elegance makes it perfect for both casual and formal dining.',
    badge: null
  },
  {
    id: 10,
    name: 'Vertex Swivel Chair',
    category: 'Office',
    price: 220,
    oldPrice: 275,
    image: product10,
    description: 'The Vertex brings bold character to your workspace with deep navy channel tufting and a star-shaped oak swivel base. Ergonomic comfort meets distinctive design.',
    badge: 'Sale'
  },
  {
    id: 11,
    name: 'Scandi Wood Armchair',
    category: 'Seating',
    price: 385,
    oldPrice: 480,
    image: product11,
    description: 'Bring Scandinavian warmth to your space with this beautifully ribbed armchair. Crafted with premium fabric and tapered wooden legs, it is an heirloom piece built for generations.',
    badge: 'Hot'
  },
  {
    id: 12,
    name: 'Azure Tufted Lounge',
    category: 'Living Room',
    price: 310,
    oldPrice: null,
    image: product12,
    description: 'Make a statement with this vibrant teal blue tufted lounge chair. The generous cushioning and mid-century wooden legs create a perfect blend of retro flair and modern comfort.',
    badge: 'New'
  },
  {
    id: 13,
    name: 'Vintage Wood Cantilever',
    category: 'Seating',
    price: 175,
    oldPrice: null,
    image: product13,
    description: 'A mid-century inspired cantilever chair with cream tufted cushioning and warm bentwood arms. Its floating design adds visual lightness to any room.',
    badge: null
  },
  {
    id: 14,
    name: 'Hampton Dining Chair',
    category: 'Dining Room',
    price: 145,
    oldPrice: 185,
    image: product14,
    description: 'The Hampton offers timeless dining room style with its wingback silhouette, linen fabric, and sturdy oak legs. Comfortable enough for long dinner conversations.',
    badge: 'Sale'
  },
  {
    id: 15,
    name: 'Contour Wing Chair',
    category: 'Living Room',
    price: 295,
    oldPrice: null,
    image: product15,
    description: 'A modern take on the classic wingback, this chair features smooth grey fabric and splayed wooden legs. Its button-tufted back adds a touch of sophistication to any living space.',
    badge: null
  },
  {
    id: 16,
    name: 'Nordic Lounge Chair',
    category: 'Seating',
    price: 260,
    oldPrice: null,
    image: product16,
    description: 'Inspired by Nordic minimalism, this lounge chair combines a clean wooden frame with soft grey cushioning. Perfect for creating a calm, inviting reading corner.',
    badge: 'Popular'
  }
];

export const categories = [
  {
    id: 1,
    title: "Living Room Collection",
    subtitle: "Sofas, lounges & more",
    image: categoryScene1,
    link: "/shop"
  },
  {
    id: 2,
    title: "Accent Chairs",
    subtitle: "Statement seating",
    image: categoryScene2,
    link: "/shop"
  },
  {
    id: 3,
    title: "Designer Pairs",
    subtitle: "Coordinated elegance",
    image: categoryScene3,
    link: "/shop"
  }
];
