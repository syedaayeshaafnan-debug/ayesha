import { LookbookLook, Product } from '../types/shop';

export const HERO_CAMPAIGN_IMAGE =
  '/src/assets/images/hero_makeup_campaign_1797325184897.jpg';

export const EDITORIAL_PORTRAIT_IMAGE =
  '/src/assets/images/lookbook_editorial_portrait_1797325188294.jpg';

export const FREE_SHIPPING_THRESHOLD = 1499;
export const STANDARD_SHIPPING_FEE = 79;

export const PRODUCTS: Product[] = [
  {
    id: 'velvet-rose-lipstick',
    name: 'Velvet Rose Matte Lipstick',
    category: 'Lips',
    price: 899,
    volume: '3.8 g',
    tagline: 'Weightless cashmere pigment with 12-hour hydration.',
    description:
      'Formulated with cold-pressed rosehip oil and micro-velvet spheres, this couture bullet glides effortlessly in one swipe without feathering or dry lines.',
    ingredients:
      'Caprylic Triglyceride, Rosa Canina Fruit Oil, Shea Butter Esters, Vitamin E Tocopherol, Mineral Iron Oxides.',
    howToUse:
      'Apply directly from the center of the upper lip outward. Blot lightly with tissue and layer once more for studio intensity.',
    image: '/src/assets/images/product_velvet_lipstick_1797325186875.jpg',
    featured: true,
    tag: 'Bestseller',
    shades: [
      { id: 'rose-petal', name: '01 Rose Petal', hex: '#C85A7C', finish: 'Soft Matte' },
      { id: 'berry-velvet', name: '02 Berry Velvet', hex: '#9E335A', finish: 'Soft Matte' },
      { id: 'blush-nude', name: '03 Blush Nude', hex: '#D88C9A', finish: 'Satin Matte' },
      { id: 'crimson-silk', name: '04 Crimson Silk', hex: '#B42348', finish: 'Rich Matte' },
    ],
  },
  {
    id: 'sky-cloud-cushion',
    name: 'Sky Cloud Luminous Cushion',
    category: 'Face',
    price: 1599,
    volume: '15 g',
    tagline: 'Breathable second-skin coverage with airy pearl radiance.',
    description:
      'Housed in our signature sky-blue pearl compact, this serum-infused cushion blurs pores, evens redness, and leaves a fresh glass-skin finish suited for humid weather.',
    ingredients:
      'Niacinamide, Centella Asiatica Extract, Squalane, Micro-Pearl Silica, Titanium Dioxide SPF 35 PA++.',
    howToUse:
      'Press the ruby-cell puff gently into the cushion and tap outward from the center of the face. Build in thin layers over imperfections.',
    image: '/src/assets/images/product_sky_cushion_1797325186012.jpg',
    featured: true,
    tag: 'Signature',
    shades: [
      { id: 'porcelain-dew', name: '10 Porcelain Dew', hex: '#F3DFD3', finish: 'Luminous' },
      { id: 'warm-ivory', name: '20 Warm Ivory', hex: '#E7C6B0', finish: 'Luminous' },
      { id: 'honey-sand', name: '30 Honey Sand', hex: '#D1A687', finish: 'Luminous' },
      { id: 'amber-silk', name: '40 Amber Silk', hex: '#A97859', finish: 'Luminous' },
    ],
  },
  {
    id: 'petal-quartet-blush',
    name: 'Petal Quartet Blush & Glow Palette',
    category: 'Face',
    price: 1349,
    volume: '14 g',
    tagline: 'Four finely milled silk blushes and champagne highlight.',
    description:
      'Three buildable rose-to-peach cheek shades paired with a wet-look champagne pearl illuminator. Zero chalkiness, effortless watercolor blending.',
    ingredients:
      'Synthetic Fluorphlogopite, Jojoba Seed Oil, Boron Nitride, Squalane, Rose Damascena Flower Extract.',
    howToUse:
      'Swirl blush brush across Rose Pink or Coral Petal and sweep over cheekbones toward the temples. Tap Champagne Glow onto high points.',
    image: '/src/assets/images/product_blush_palette_1797325186068.jpg',
    featured: true,
    tag: 'Limited Run',
    shades: [
      { id: 'rosewater-quartet', name: 'Rosewater & Pearl', hex: '#E68FA8', finish: 'Silk Satin' },
      { id: 'sunset-blossom', name: 'Peach Blossom', hex: '#E89B84', finish: 'Silk Satin' },
    ],
  },
  {
    id: 'hydra-sky-serum',
    name: 'Hydra Sky Hyaluronic Primer Serum',
    category: 'Face',
    price: 1199,
    volume: '30 ml',
    tagline: 'Cooling glass-skin primer drops that grip makeup all day.',
    description:
      'Triple-molecular hyaluronic acid suspended in a weightless sky-blue botanical essence that plumps fine lines and locks foundation in place for 14 hours.',
    ingredients:
      'Sodium Hyaluronate, Blue Tansy Distillate, Panthenol B5, Rosewater Hydrosol, Glycerin.',
    howToUse:
      'Smooth 2–3 drops over clean moisturized skin. Wait 45 seconds for the soft tackiness before applying foundation or cushion.',
    image: '/src/assets/images/product_hydra_serum_1797325186620.jpg',
    featured: false,
    tag: 'Skincare-First',
    shades: [
      { id: 'clear-sky-dew', name: 'Universal Sky Dew', hex: '#8DD0F5', finish: 'Dewy Grip' },
    ],
  },
  {
    id: 'azure-silk-liner',
    name: 'Azure & Noir Precision Liner Duo',
    category: 'Eyes',
    price: 699,
    volume: '1.2 ml',
    tagline: 'Waterproof micro-felt brush liner in deep noir & sky shimmer.',
    description:
      'Engineered with an ultra-fine 0.1mm Japanese brush tip for crisp wings and luminous inner-corner accents that never smudge or flake.',
    ingredients:
      'Acrylates Copolymer, Chamomile Extract, Carbon Black / Ultramarine Pigments, Propanediol.',
    howToUse:
      'Shake gently before use. Glide along the upper lash line from inner corner to wing tip. Dot Sky Shimmer at the inner corner for instant lift.',
    artVariant: 'liner',
    featured: false,
    shades: [
      { id: 'celestial-azure', name: 'Celestial Sky Shimmer', hex: '#38BDF8', finish: 'Metallic Ink' },
      { id: 'ink-noir', name: 'Velvet Ink Noir', hex: '#1E293B', finish: 'Satin Matte' },
      { id: 'rose-bronze', name: 'Rosewood Espresso', hex: '#6D4C52', finish: 'Satin Matte' },
    ],
  },
  {
    id: 'rose-quartz-brushes',
    name: 'Rose & Sky Artisanal Brush Trio',
    category: 'Brushes & Sets',
    price: 1499,
    volume: '3 Brushes + Pouch',
    tagline: 'Ultra-soft vegan taklon bristles with lacquered handles.',
    description:
      'Includes the Cloud Buffing Foundation Brush, Tapered Rose Blush Brush, and Precision Lid Shader inside a travel-ready sky-blue pouch.',
    ingredients: '100% Cruelty-Free Micro-Taklon Fibers, Recycled Aluminum Ferrules.',
    howToUse:
      'Use the dense Cloud Brush for liquid or cushion bases, the Tapered Brush for blush blending, and the Shader for lid pigments.',
    artVariant: 'brushes',
    featured: false,
    tag: 'Gift Favorite',
    shades: [
      { id: 'blush-sky-set', name: 'Pink & Sky Edition', hex: '#F472B6', finish: 'Vegan Taklon' },
    ],
  },
  {
    id: 'petal-tint-lip-oil',
    name: 'Petal Dew Peptide Lip Oil',
    category: 'Lips',
    price: 749,
    volume: '5.5 ml',
    tagline: 'Cushiony mirror-shine lip treatment with tri-peptide plump.',
    description:
      'Zero stickiness, pure cushiony gloss. Infused with camellia oil and pink hibiscus extract to nourish dry lips while delivering a sheer tint.',
    ingredients:
      'Camellia Japonica Oil, Palmitoyl Tripeptide-1, Hibiscus Sabdariffa Extract, Squalane.',
    howToUse:
      'Swipe onto bare lips for an effortless daytime sheen or layer over Velvet Rose Matte Lipstick for lacquered fullness.',
    artVariant: 'lip-oil',
    featured: false,
    shades: [
      { id: 'pink-nectar', name: 'Pink Nectar', hex: '#F472B6', finish: 'Mirror Gloss' },
      { id: 'ice-cloud', name: 'Sky Ice Clear', hex: '#BAE6FD', finish: 'Crystal Gloss' },
      { id: 'cherry-glaze', name: 'Cherry Glaze', hex: '#E11D48', finish: 'Sheer Tint' },
    ],
  },
  {
    id: 'cloud-veil-mist',
    name: 'Cloud Veil Rosewater Setting Mist',
    category: 'Brushes & Sets',
    price: 949,
    volume: '75 ml',
    tagline: 'Micro-fine hydrating mist that melts powders into skin.',
    description:
      'Alcohol-free bi-phase mist combining pure Kannauj rosewater with weightless film-formers to extend makeup wear up to 16 hours.',
    ingredients:
      'Rosa Damascena Water, Niacinamide, Aloe Barbadensis Juice, PVP Botanical Complex.',
    howToUse:
      'Hold 20 cm from face and mist in an X and T motion after completing makeup. Allow to air dry naturally.',
    artVariant: 'mist',
    featured: false,
    shades: [
      { id: 'rose-sky-mist', name: 'Rosewater Mist', hex: '#F9A8D4', finish: 'Natural Satin' },
    ],
  },
];

export const LOOKBOOK_LOOKS: LookbookLook[] = [
  {
    id: 'skyline-dew',
    title: '01. Skyline Dew Editorial',
    season: 'Signature Campaign',
    subtitle: 'Luminous glass skin with sky-blue inner corner light and petal rose lips.',
    story:
      'Inspired by early morning coastal light, this four-step routine pairs our cooling Hydra Sky Primer with a sheer tap of Velvet Rose Lipstick and Celestial Sky Liner at the tear duct.',
    image: EDITORIAL_PORTRAIT_IMAGE,
    accentTone: 'sky',
    productIds: [
      'hydra-sky-serum',
      'sky-cloud-cushion',
      'azure-silk-liner',
      'velvet-rose-lipstick',
    ],
  },
  {
    id: 'rosewater-velvet',
    title: '02. Rosewater Soft Glam',
    season: 'Evening & Festive',
    subtitle: 'Monochromatic blush draping with lacquered berry-rose dimension.',
    story:
      'Designed for evening receptions and celebrations, this look layers Rosewater Quartet Blush high on the cheekbones and finishes with Velvet Rose Matte topped with Petal Dew Lip Oil.',
    image: '/src/assets/images/product_blush_palette_1797325186068.jpg',
    accentTone: 'pink',
    productIds: [
      'petal-quartet-blush',
      'velvet-rose-lipstick',
      'petal-tint-lip-oil',
      'cloud-veil-mist',
    ],
  },
  {
    id: 'bridal-atelier-kit',
    title: '03. The Atelier Essentials Kit',
    season: 'Curated Gift Suite',
    subtitle: 'Complete daily complexion, cheek, and lip wardrobe in one curated bag.',
    story:
      'Everything needed for polished bridal mornings or effortless everyday confidence—complete with our Vegan Taklon Brush Trio and hydrating Cloud Veil Setting Mist.',
    image: HERO_CAMPAIGN_IMAGE,
    accentTone: 'sky',
    productIds: [
      'sky-cloud-cushion',
      'petal-quartet-blush',
      'rose-quartz-brushes',
      'cloud-veil-mist',
    ],
  },
];
