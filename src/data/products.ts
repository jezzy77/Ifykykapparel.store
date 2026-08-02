import { Product } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'iykyk-heavyweight-hoodie',
    name: "The 'IYKYK' Heavyweight Hoodie",
    price: 135,
    category: 'outerwear',
    description: "Crafted from 500GSM ultra-dense organic French Terry cotton. Designed with our signature dropped shoulder architecture, double-lined seamless hood (no drawcords), and hidden side-seam pockets. Front features high-density micro-embossed tonal branding.",
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800',
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=800'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    material: '100% Organic French Terry Cotton (500GSM)',
    details: [
      'Pre-shrunk and garment-dyed for vintage texture',
      'Ribbed side gussets for enhanced mobility',
      'Double-stitched shoulders and sleeve cuffs',
      'Manufactured ethically with sustainable practices'
    ],
    features: [
      'Secret custom interior tag with unique batch serial',
      'Zero drawstrings for an ultra-clean modular neck-line',
      'Deep kangaroo pocket with interior phone sleeve'
    ],
    rating: 4.9,
    reviewsCount: 142,
    isNew: true,
    isTrending: true,
    inventoryCount: 12,
    gender: 'unisex',
    tags: ['unisex', 'men', 'women', 'hoodie', 'hoodies', 'outerwear']
  },
  {
    id: 'offline-oversized-tee',
    name: "The 'Offline' Oversized Tee",
    price: 55,
    category: 'tops',
    description: "A flawless, boxy streetwear tee engineered from 280GSM long-staple cotton. Featuring a tight mock-neck collar that maintains shape after years of wear, clean blind-hem stitching, and subtle rear coordinates print of our creative studio.",
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=800'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    material: '100% Combed Ring-Spun Cotton (280GSM)',
    details: [
      'Custom reactive garment dye process',
      '1.2-inch thick double-ribbed collar',
      'Reinforced shoulder-to-shoulder taping',
      'Flatlock comfort seam construction'
    ],
    features: [
      'Subtle back neck print with structural code',
      'Extended sleeve line for standard streetwear proportion',
      'Thick vintage drape weight'
    ],
    rating: 4.8,
    reviewsCount: 310,
    isNew: false,
    isTrending: true,
    inventoryCount: 45,
    gender: 'unisex',
    tags: ['unisex', 'men', 'women', 'tee', 'tops']
  },
  {
    id: 'shadow-double-knee-pants',
    name: "The 'Shadow' Double-Knee Trousers",
    price: 160,
    category: 'bottoms',
    description: "Relaxed-fit utility trousers forged from durable 14oz brushed cotton canvas. Enhanced with reinforced panels from the thigh down, brushed matte-black iron rivets, and adjustable ankle cinch straps for personalized taper.",
    images: [
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=800',
      'https://images.unsplash.com/photo-1517423568366-8b83523034fd?q=80&w=800'
    ],
    sizes: ['30', '32', '34', '36'],
    material: '100% Heavy-Duty Cotton Canvas (14oz)',
    details: [
      'YKK heavy metal zip-fly construction',
      'Dual utility side pockets and hammer buckle',
      'Double-knee reinforcement with bottom vents for dirt removal'
    ],
    features: [
      'Custom ankle cords to instantly shift between straight and jogger look',
      'Deep back welt pockets with micro-fleece interior lining',
      'Double belt-loop reinforcements'
    ],
    rating: 4.7,
    reviewsCount: 88,
    isNew: true,
    isTrending: false,
    inventoryCount: 8,
    gender: 'men',
    tags: ['men', 'pants', 'bottoms']
  },
  {
    id: 'form-ribbed-tank',
    name: "The 'Form' Ribbed Knit Tank Top",
    price: 45,
    category: 'tops',
    description: "Sleek, high-contrast rib-knit tank top sculpted from heavyweight organic cotton. Tailored for comfort with structured stretch, a scoop neck profile, and clean seamless edging. Designed to hold shape through active schedules.",
    images: [
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800'
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    material: '95% Organic Cotton, 5% Spandex Heavy Rib',
    details: [
      'Reinforced bindings at neck and armholes',
      'Heavy stretch structure that hugs the silhouette',
      'Breathable organic weave',
      'Flatlocked comfort internal seams'
    ],
    features: [
      'Micro-stitch branding detail near side hem',
      'Ideal for clean, high-minimalist summer pairing',
      'Double knit thickness prevents transparency'
    ],
    rating: 4.9,
    reviewsCount: 43,
    isNew: true,
    isTrending: true,
    inventoryCount: 18,
    gender: 'women',
    tags: ['women', 'tank top', 'tank tops', 'tops']
  },
  {
    id: 'cut-boxy-crop',
    name: "The 'Cut' Boxy Crop Top",
    price: 48,
    category: 'tops',
    description: "An elegant, boxy-cut crop top featuring double-stitch shoulder construction, clean high-collar neckline, and premium dense cotton drape. Tailored with a clean straight crop hem that falls perfectly.",
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800'
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    material: '100% Combed Ring-Spun Cotton (300GSM)',
    details: [
      'Thick vintage drape cotton weight',
      'Reinforced shoulder-to-shoulder interior piping',
      'Eco-friendly low-impact dye process'
    ],
    features: [
      'Signature minimal back collar tonal embroidery',
      'Boxy drop shoulders for clean, contemporary look',
      'Relaxed high-airflow fit'
    ],
    rating: 4.8,
    reviewsCount: 57,
    isNew: true,
    isTrending: true,
    inventoryCount: 14,
    gender: 'women',
    tags: ['women', 'crop top', 'crop tops', 'tops']
  },
  {
    id: 'apex-cargo-pants',
    name: "The 'Apex' Technical Cargo Pants",
    price: 145,
    category: 'bottoms',
    description: "Sleek high-rise technical cargo pants featuring adjustable leg width toggle cinches, deep layered utility pockets, and premium wind-resistant matte nylon finish. Cut designed specifically for elegant drape.",
    images: [
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=800'
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    material: '100% Matte Technical Recycled Nylon',
    details: [
      'Water-repellent DWR finish',
      'Adjustable toggle cinch at ankle cuffs',
      'YKK zipper pockets to secure accessories'
    ],
    features: [
      'Hidden key compartment in front belt loop',
      'Ergonomic articulation panels at knees for complete movement freedom',
      'Matte hardware details'
    ],
    rating: 4.6,
    reviewsCount: 29,
    isNew: true,
    isTrending: false,
    inventoryCount: 10,
    gender: 'women',
    tags: ['women', 'pants', 'bottoms']
  },
  {
    id: 'shell-tech-bucket',
    name: "The 'Shell' Tech Bucket Hat",
    price: 45,
    category: 'accessories',
    description: "A technical modular bucket hat featuring a quick-drying nylon shell, detachable security utility lanyard, and internal mesh sweatband ventilation to regulate heat.",
    images: [
      'https://images.unsplash.com/photo-1576871337622-98d48d4353d3?q=80&w=800'
    ],
    sizes: ['One Size'],
    material: '100% High-Performance Nylon Ripstop',
    details: [
      'Water-repellent and windproof crown',
      'Flexible packable brim design',
      'Adjustable rear drawcord for customized fit'
    ],
    features: [
      'Internal secret pocket for cash or tags',
      'Detachable cord with premium sliding toggle clasp',
      'Ultra-lightweight construction'
    ],
    rating: 4.7,
    reviewsCount: 38,
    isNew: false,
    isTrending: true,
    inventoryCount: 25,
    gender: 'unisex',
    tags: ['unisex', 'hat', 'hats', 'accessories']
  },
  {
    id: 'block-heavy-tee',
    name: "The 'Block' heavyweight Men's Tee",
    price: 58,
    category: 'tops',
    description: "An ultra-dense boxy tee engineered for comfort. Featuring a thick collar, clean tonal stitching, and a dense 300GSM custom-woven combed cotton fabric that holds structural form perfectly.",
    images: [
      'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=800'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    material: '100% Organic Combed Cotton (300GSM)',
    details: [
      'Thick rib 1.5-inch collar band',
      'Reinforced flatlock stitches',
      'Pre-shrunk to prevent dimensional change in laundry'
    ],
    features: [
      'Raw vintage aesthetic with pristine finish',
      'Clean unbranded look',
      'Heavy aesthetic drape'
    ],
    rating: 4.9,
    reviewsCount: 68,
    isNew: true,
    isTrending: true,
    inventoryCount: 30,
    gender: 'men',
    tags: ['men', 'tee', 'tops']
  },
  {
    id: 'clarity-crop-hoodie',
    name: "The 'Clarity' Crop Knit Hoodie",
    price: 115,
    category: 'outerwear',
    description: "Premium cropped hoodie knit from luxury organic French Terry cotton. Features a double-lined seamless hood, raw clean crop hem, and slightly elongated sleeves for a relaxed, sleek look.",
    images: [
      'https://images.unsplash.com/photo-1548624149-f9b1859aa730?q=80&w=800'
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    material: '100% Luxury French Terry Cotton (420GSM)',
    details: [
      'Seamless double-knit hood structure',
      'Premium color fastness reactive dye',
      'Manufactured with zero toxic chemical runoff'
    ],
    features: [
      'Relaxed dropped shoulders',
      'Clean raw-edge look that won\'t fray',
      'Sleek unbranded street style'
    ],
    rating: 4.8,
    reviewsCount: 42,
    isNew: true,
    isTrending: true,
    inventoryCount: 15,
    gender: 'women',
    tags: ['women', 'crop top', 'hoodie', 'hoodies', 'outerwear']
  },
  {
    id: 'silent-nylon-coach-jacket',
    name: "The 'Silent' Waterproof Coach Jacket",
    price: 185,
    category: 'outerwear',
    description: "A premium technical outer shell crafted from Japanese matte nylon. Fully windproof and waterproof (10k rating) with breathable membrane lining, storm-flap snap closure, and hidden chest security compartment.",
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800',
      'https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?q=80&w=800'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    material: '100% Japanese Technical Matte Nylon with DWR Coating',
    details: [
      'Taped internal seams for complete element exclusion',
      'Adjustable internal bottom hem drawcords',
      'Laser-cut underarm ventilation holes'
    ],
    features: [
      'Hidden internal RFID-blocking passport pocket',
      'Gloss-black heavy metal hardware buttons',
      'Convertible collar with structured lapel stitching'
    ],
    rating: 4.9,
    reviewsCount: 52,
    isNew: false,
    isTrending: true,
    inventoryCount: 5,
    gender: 'unisex',
    tags: ['unisex', 'men', 'women', 'jacket', 'outerwear']
  },
  {
    id: 'no-log-distressed-cap',
    name: "The 'Minimalist' Washed Cap",
    price: 40,
    category: 'accessories',
    description: "A vintage-cut, unstructured 6-panel cap featuring a naturally distressed curved visor. Premium washed cotton crown with internal sweatband moisture-wicking technology and self-fabric adjustable back strap with custom brushed pewter clasp.",
    images: [
      'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=800',
      'https://images.unsplash.com/photo-1534215754734-18e55d13ce35?q=80&w=800'
    ],
    sizes: ['One Size'],
    material: '100% Washed Cotton Twill',
    details: [
      'Unstructured low-profile 6-panel design',
      'Pre-curved visor with subtle distressed edges',
      'Tonal embroidered ventilation eyelets',
      'Premium metal sliding buckle'
    ],
    features: [
      'No visible exterior branding to support ultimate minimalism',
      'Comfortable broken-in feel from day one'
    ],
    rating: 4.6,
    reviewsCount: 198,
    isNew: false,
    isTrending: false,
    inventoryCount: 60,
    gender: 'unisex',
    tags: ['unisex', 'men', 'women', 'hat', 'hats', 'accessories']
  },
  {
    id: 'iykyk-knit-beanie',
    name: "The 'IFYKYK' Ribbed Knit Beanie",
    price: 35,
    category: 'accessories',
    description: "A luxury heavy-gauge wool-blend beanie designed to sit perfectly above the ears or with standard slouch drape. Heavy four-stitch ribbing ensures it maintains its elasticity and snugs cleanly.",
    images: [
      'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?q=80&w=800',
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=800'
    ],
    sizes: ['One Size'],
    material: '60% Merino Wool, 40% Recycled Acrylic',
    details: [
      'Premium insulating merino wool fibers',
      'Adaptable folding double-cuff design',
      'Soft-hand feel, zero irritation scratching'
    ],
    features: [
      'Fits comfortably and shields from element cold',
      'Designed for year-round styling'
    ],
    rating: 4.8,
    reviewsCount: 124,
    isNew: true,
    isTrending: true,
    inventoryCount: 32,
    gender: 'unisex',
    tags: ['unisex', 'men', 'women', 'hat', 'hats', 'accessories']
  }
];
