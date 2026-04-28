export interface Product {
  slug: string
  title: string
  subtitle: string
  description: string
  images: string[]
  materials: { name: string; description: string; image: string }[]
  dimensions: { label: string; value: string }[]
  category: string
}

const CATALOGUE: Product[] = [
  {
    slug: 'avant-chair',
    title: 'The Avant Chair',
    subtitle: 'Sculptural seating in wild oak and Tuscan leather',
    description: 'A study in structural honesty. The Avant Chair emerged from a single question: what if a chair needed no fasteners at all? Each joint is hand-cut and tension-fitted, the leather seat suspended on webbing that adjusts to the sitter over time.',
    images: [
      'https://picsum.photos/seed/avant-chair-1/1200/800',
      'https://picsum.photos/seed/avant-chair-2/800/600',
      'https://picsum.photos/seed/avant-chair-3/800/600',
    ],
    materials: [
      { name: 'Wild Oak', description: 'Sustainably harvested French oak, air-dried for 36 months', image: 'https://picsum.photos/seed/material-oak/400/300' },
      { name: 'Tuscan Leather', description: 'Full-grain vegetable-tanned leather from Santa Croce sull\'Arno', image: 'https://picsum.photos/seed/material-leather/400/300' },
      { name: 'Brass Accents', description: 'Solid cast brass, left unlacquered to develop natural patina', image: 'https://picsum.photos/seed/material-brass/400/300' },
    ],
    dimensions: [
      { label: 'Height', value: '78 cm' },
      { label: 'Width', value: '62 cm' },
      { label: 'Depth', value: '58 cm' },
      { label: 'Seat Height', value: '46 cm' },
      { label: 'Weight', value: '12 kg' },
    ],
    category: 'Seating',
  },
  {
    slug: 'obsidian-lounge',
    title: 'Obsidian Lounge Chair',
    subtitle: 'Hand-carved African blackwood with waxed cord seating',
    description: 'Inspired by the volcanic glass of the Ethiopian highlands, the Obsidian Lounge Chair is carved from a single block of African blackwood. The cord seat is hand-waxed and woven by master artisans in a technique that dates back four centuries.',
    images: [
      'https://picsum.photos/seed/obsidian-1/1200/800',
      'https://picsum.photos/seed/obsidian-2/800/600',
      'https://picsum.photos/seed/obsidian-3/800/600',
    ],
    materials: [
      { name: 'African Blackwood', description: 'Density-ranked Mpingo wood from sustainable Tanzanian groves', image: 'https://picsum.photos/seed/material-ebony/400/300' },
      { name: 'Waxed Cord', description: 'Egyptian cotton cord, triple-waxed with natural beeswax', image: 'https://picsum.photos/seed/material-cord/400/300' },
    ],
    dimensions: [
      { label: 'Height', value: '82 cm' },
      { label: 'Width', value: '72 cm' },
      { label: 'Depth', value: '68 cm' },
      { label: 'Seat Height', value: '42 cm' },
      { label: 'Weight', value: '18 kg' },
    ],
    category: 'Seating',
  },
  {
    slug: 'trapezoid-console',
    title: 'Trapezoid Console',
    subtitle: 'Travertine slab on a floating brass base',
    description: 'A single slab of Roman travertine, book-matched for symmetry, set upon a cantilevered brass frame. The Trapezoid Console challenges the notion that stone must be heavy. It appears to float — an effect achieved through hidden steel reinforcement.',
    images: [
      'https://picsum.photos/seed/trapezoid-1/1200/800',
      'https://picsum.photos/seed/trapezoid-2/800/600',
    ],
    materials: [
      { name: 'Roman Travertine', description: 'Classic ivory travertine from the Tivoli quarries, honed finish', image: 'https://picsum.photos/seed/material-travertine/400/300' },
      { name: 'Brass Frame', description: 'Polished solid brass with clear lacquer protection', image: 'https://picsum.photos/seed/material-brass/400/300' },
    ],
    dimensions: [
      { label: 'Height', value: '90 cm' },
      { label: 'Width', value: '160 cm' },
      { label: 'Depth', value: '40 cm' },
      { label: 'Weight', value: '65 kg' },
    ],
    category: 'Tables',
  },
  {
    slug: 'arc-dining',
    title: 'Arc Dining Table',
    subtitle: 'Solid European oak with a cerused finish',
    description: 'The Arc Dining Table is defined by its gently arched legs — a structural solution that eliminates the need for stretchers and aprons. The cerused finish opens the oak grain with a wire brush, then seals it with white lime paste for texture.',
    images: [
      'https://picsum.photos/seed/arc-dining-1/1200/800',
      'https://picsum.photos/seed/arc-dining-2/800/600',
    ],
    materials: [
      { name: 'European Oak', description: 'French Quercus robur, quarter-sawn for stability, 60mm thickness', image: 'https://picsum.photos/seed/material-oak/400/300' },
      { name: 'Cerused Finish', description: 'Lime-paste cerused finish with matte hardwax oil seal', image: 'https://picsum.photos/seed/material-ceruse/400/300' },
    ],
    dimensions: [
      { label: 'Height', value: '75 cm' },
      { label: 'Width', value: '200 cm' },
      { label: 'Depth', value: '100 cm' },
      { label: 'Weight', value: '85 kg' },
    ],
    category: 'Tables',
  },
  {
    slug: 'dining-chair-4',
    title: 'Dining Chair No. 4',
    subtitle: 'Steam-bent ash with woven paper cord seat',
    description: 'The fourth iteration of an archetype. No. 4 distills the dining chair to its essence: a single continuous curve forms the backrest and rear legs, steamed and bent in one piece. The paper cord seat is woven by hand in a continuous spiral.',
    images: [
      'https://picsum.photos/seed/dining4-1/1200/800',
      'https://picsum.photos/seed/dining4-2/800/600',
    ],
    materials: [
      { name: 'Steam-Bent Ash', description: 'North American white ash, steamed to 100°C and bent over solid forms', image: 'https://picsum.photos/seed/material-ash/400/300' },
      { name: 'Paper Cord', description: 'Danish paper cord, 310-meter coils per seat, woven by hand', image: 'https://picsum.photos/seed/material-cord/400/300' },
    ],
    dimensions: [
      { label: 'Height', value: '80 cm' },
      { label: 'Width', value: '50 cm' },
      { label: 'Depth', value: '50 cm' },
      { label: 'Seat Height', value: '46 cm' },
      { label: 'Weight', value: '6 kg' },
    ],
    category: 'Seating',
  },
  {
    slug: 'lounge-ottoman',
    title: 'Lounge Ottoman',
    subtitle: 'Upholstered bouclé on a eucalyptus ply frame',
    description: 'Generous proportions and a fully upholstered silhouette make the Lounge Ottoman a versatile anchor for any seating arrangement. The eucalyptus ply frame is wrapped in high-resilience foam and finished in textured bouclé.',
    images: [
      'https://picsum.photos/seed/ottoman-1/1200/800',
      'https://picsum.photos/seed/ottoman-2/800/600',
    ],
    materials: [
      { name: 'Bouclé Fabric', description: 'Italian bouclé in undyed natural wool, 80% wool 20% polyamide', image: 'https://picsum.photos/seed/material-boucle/400/300' },
      { name: 'Eucalyptus Ply', description: 'FSC-certified eucalyptus plywood, formaldehyde-free', image: 'https://picsum.photos/seed/material-ply/400/300' },
    ],
    dimensions: [
      { label: 'Height', value: '42 cm' },
      { label: 'Width', value: '90 cm' },
      { label: 'Depth', value: '70 cm' },
      { label: 'Weight', value: '15 kg' },
    ],
    category: 'Seating',
  },
  {
    slug: 'side-table-brass',
    title: 'Side Table Brass',
    subtitle: 'Solid brass with a brushed satin finish',
    description: 'A solid cylinder of brass, turned on a lathe, hollowed, and hand-brushed to a satin luster. The Side Table Brass weighs twenty-two kilograms — not because it must, but because mass communicates permanence.',
    images: [
      'https://picsum.photos/seed/brass-table-1/1200/800',
      'https://picsum.photos/seed/brass-table-2/800/600',
    ],
    materials: [
      { name: 'Solid Brass', description: 'CW617N brass, turned and hand-brushed, clear lacquered', image: 'https://picsum.photos/seed/material-brass/400/300' },
    ],
    dimensions: [
      { label: 'Height', value: '55 cm' },
      { label: 'Diameter', value: '35 cm' },
      { label: 'Weight', value: '22 kg' },
    ],
    category: 'Tables',
  },
  {
    slug: 'floor-lamp-arc',
    title: 'Floor Lamp Arc',
    subtitle: 'Powder-coated steel with hand-blown opaline glass',
    description: 'A counterbalanced arc rises from a cast-iron base, suspending a hand-blown opaline glass shade. The Floor Lamp Arc is engineered to precise tolerances: the arc swings a full meter yet requires only a three-kilogram counterweight.',
    images: [
      'https://picsum.photos/seed/lamp-arc-1/1200/800',
      'https://picsum.photos/seed/lamp-arc-2/800/600',
    ],
    materials: [
      { name: 'Powder-Coated Steel', description: 'Cold-rolled steel with electrostatic powder coating, matte black', image: 'https://picsum.photos/seed/material-steel/400/300' },
      { name: 'Opaline Glass', description: 'Hand-blown opaline glass shade, mouth-blown in Murano', image: 'https://picsum.photos/seed/material-glass/400/300' },
      { name: 'Cast Iron Base', description: 'Cast iron with felted bottom, powder-coated to match stem', image: 'https://picsum.photos/seed/material-iron/400/300' },
    ],
    dimensions: [
      { label: 'Height', value: '185 cm' },
      { label: 'Arc Reach', value: '100 cm' },
      { label: 'Base Diameter', value: '30 cm' },
      { label: 'Shade Diameter', value: '25 cm' },
      { label: 'Weight', value: '14 kg' },
    ],
    category: 'Lighting',
  },
  {
    slug: 'coffee-table-nero',
    title: 'Coffee Table Nero',
    subtitle: 'Nero Marquina marble on a bronzed steel base',
    description: 'The Coffee Table Nero pairs a monolithic slab of Nero Marquina marble — fossil-rich black stone from the Basque Country — with a bronzed steel base. The contrast is deliberate: cool stone against warm metal, rough fossil against polished bronze.',
    images: [
      'https://picsum.photos/seed/nero-1/1200/800',
      'https://picsum.photos/seed/nero-2/800/600',
    ],
    materials: [
      { name: 'Nero Marquina Marble', description: 'Black marble with white fossil veins, honed finish, from Markina, Spain', image: 'https://picsum.photos/seed/material-marble/400/300' },
      { name: 'Bronzed Steel', description: 'Corten steel base with acid-etched bronze patina, clear sealed', image: 'https://picsum.photos/seed/material-bronze/400/300' },
    ],
    dimensions: [
      { label: 'Height', value: '38 cm' },
      { label: 'Width', value: '120 cm' },
      { label: 'Depth', value: '70 cm' },
      { label: 'Weight', value: '55 kg' },
    ],
    category: 'Tables',
  },
]

export function getProductBySlug(slug: string): Product | undefined {
  return CATALOGUE.find((p) => p.slug === slug)
}

export function getRelatedProducts(category: string, excludeSlug: string): Product[] {
  return CATALOGUE.filter((p) => p.category === category && p.slug !== excludeSlug).slice(0, 4)
}

export default CATALOGUE
