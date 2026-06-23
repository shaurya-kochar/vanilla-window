export interface Product {
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  longDescription: string;
  price: string;
  category: string;
  image: string;
  gallery: string[];
  ingredients: string[];
  occasions: string[];
  story: string;
}

export interface Collection {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  products: Product[];
}

export const collections: Collection[] = [
  {
    slug: 'celebration-cakes',
    name: 'Celebration Cakes',
    tagline: 'Masterpieces for Momentous Occasions',
    description: 'Each celebration cake is a canvas — hand-sculpted, meticulously decorated, and designed to become the centrepiece of your most treasured moments.',
    image: '/images/collection-celebration.png',
    products: [
      {
        slug: 'rose-garden-cake',
        name: 'The Rose Garden',
        subtitle: 'A Cascade of Sugar Roses',
        description: 'Three tiers of Madagascar vanilla sponge adorned with over sixty hand-crafted sugar roses in blush, ivory, and dusty rose.',
        longDescription: 'The Rose Garden is our most beloved celebration cake — a three-tier masterpiece that takes our artisans over forty hours to complete. Each sugar rose is individually crafted using Japanese flower-paste techniques, creating petals so delicate they appear to have been plucked from a morning garden. The cake itself is a symphony of Madagascar vanilla bean sponge layered with silky Swiss meringue buttercream and a whisper of rose-water. Every element is edible, every detail intentional.',
        price: '₹12,000',
        category: 'celebration-cakes',
        image: '/images/collection-celebration.png',
        gallery: ['/images/collection-celebration.png', '/images/hero-cake.png', '/images/occasion-wedding.png'],
        ingredients: ['Madagascar Vanilla Beans', 'Organic Free-Range Eggs', 'French Butter', 'Rose Water', 'Belgian White Chocolate', 'Edible Gold Leaf'],
        occasions: ['Weddings', 'Anniversaries', 'Milestone Birthdays', 'Engagement Celebrations'],
        story: 'Inspired by the rose gardens of the Palace of Versailles, The Rose Garden was first created for a wedding in 2019 and has since become our signature creation.',
      },
      {
        slug: 'golden-celebration',
        name: 'Golden Celebration',
        subtitle: 'Gilded Elegance',
        description: 'A two-tier chocolate ganache cake with geometric gold patterns and 24-karat edible gold leaf detailing.',
        longDescription: 'The Golden Celebration embodies opulence without excess. Two tiers of our signature dark chocolate ganache — made with 72% Valrhona chocolate — are finished with hand-painted geometric patterns in edible gold. The effect is architectural, almost sculptural, turning the cake into a statement piece that commands attention at any celebration.',
        price: '₹9,500',
        category: 'celebration-cakes',
        image: '/images/hero-cake.png',
        gallery: ['/images/hero-cake.png', '/images/collection-celebration.png'],
        ingredients: ['Valrhona Dark Chocolate 72%', 'Heavy Cream', 'French Butter', '24K Edible Gold Leaf', 'Sea Salt', 'Organic Eggs'],
        occasions: ['Birthdays', 'Corporate Events', 'Award Ceremonies', 'Grand Openings'],
        story: 'The geometric patterns on the Golden Celebration are inspired by Art Deco architecture — each line is hand-painted with a single-hair brush over six hours.',
      },
      {
        slug: 'pearl-cascade',
        name: 'Pearl Cascade',
        subtitle: 'Timeless Sophistication',
        description: 'A pristine white four-tier cake with hand-piped royal icing lace and cascading sugar pearl strands.',
        longDescription: 'Pearl Cascade is the epitome of bridal elegance. Four tiers of our lightest vanilla sponge are enveloped in Swiss meringue buttercream and adorned with intricate royal icing lacework inspired by vintage French needlepoint. Strands of hand-formed sugar pearls cascade down the tiers like a jeweled waterfall.',
        price: '₹18,000',
        category: 'celebration-cakes',
        image: '/images/occasion-wedding.png',
        gallery: ['/images/occasion-wedding.png', '/images/collection-celebration.png', '/images/hero-cake.png'],
        ingredients: ['Tahitian Vanilla', 'Swiss Meringue Buttercream', 'Royal Icing', 'Edible Pearls', 'French Flour', 'Organic Butter'],
        occasions: ['Weddings', 'Engagement Parties', 'Bridal Showers'],
        story: 'The lacework on the Pearl Cascade takes inspiration from the antique lace collections at the Musée des Tissus in Lyon.',
      },
    ],
  },
  {
    slug: 'signature-pastries',
    name: 'Signature Pastries',
    tagline: 'The Art of French Pâtisserie',
    description: 'Our signature pastries are small masterworks — each one a study in texture, flavour, and visual beauty, created with techniques passed down through generations of French pâtissiers.',
    image: '/images/collection-pastries.png',
    products: [
      {
        slug: 'chocolate-eclair',
        name: 'Chocolate Éclair Noir',
        subtitle: 'Dark Chocolate Perfection',
        description: 'Choux pastry filled with 72% dark chocolate crème pâtissière, topped with mirror-glaze chocolate and gold leaf.',
        longDescription: 'Our Éclair Noir elevates the humble éclair to haute couture status. The choux shell is baked until deeply golden, providing a satisfying shatter that gives way to silky dark chocolate crème pâtissière made with Valrhona Guanaja. The mirror glaze on top reflects light like polished obsidian, and a single piece of edible gold leaf adds the final note of luxury.',
        price: '₹450',
        category: 'signature-pastries',
        image: '/images/collection-pastries.png',
        gallery: ['/images/collection-pastries.png', '/images/journal-article.png'],
        ingredients: ['Valrhona Guanaja 72%', 'Free-Range Eggs', 'French Butter', 'Vanilla Extract', '24K Gold Leaf'],
        occasions: ['Afternoon Tea', 'Dinner Parties', 'Gift Boxes'],
        story: 'Our éclair recipe was perfected over two years, with over 200 test batches to achieve the ideal choux-to-cream ratio.',
      },
      {
        slug: 'berry-tart',
        name: 'Jewelled Berry Tart',
        subtitle: 'A Crown of Fresh Berries',
        description: 'Buttery sablé shell filled with vanilla crème mousseline, crowned with seasonal berries and edible flowers.',
        longDescription: 'The Jewelled Berry Tart is our ode to nature\'s beauty. A crisp, sandy sablé shell cradles a cloud of vanilla crème mousseline, upon which we arrange the finest seasonal berries — each one hand-selected for colour, size, and ripeness. Edible flowers and a light brushing of apricot glaze complete this garden-fresh jewel.',
        price: '₹550',
        category: 'signature-pastries',
        image: '/images/collection-pastries.png',
        gallery: ['/images/collection-pastries.png'],
        ingredients: ['Seasonal Berries', 'French Butter', 'Vanilla Bean', 'Organic Cream', 'Apricot Glaze', 'Edible Flowers'],
        occasions: ['Garden Parties', 'Summer Celebrations', 'Afternoon Tea'],
        story: 'Each tart features berries sourced from organic farms, selected at peak ripeness on the morning of preparation.',
      },
    ],
  },
  {
    slug: 'seasonal-collection',
    name: 'Seasonal Collection',
    tagline: 'Nature\'s Calendar, Our Inspiration',
    description: 'Our seasonal collection changes with the rhythms of nature — celebrating the finest ingredients each season brings, from autumn\'s warming spices to summer\'s jewelled fruits.',
    image: '/images/collection-seasonal.png',
    products: [
      {
        slug: 'autumn-spice-tart',
        name: 'Autumn Spice Tart',
        subtitle: 'Warmth in Every Bite',
        description: 'Spiced pumpkin custard in a cinnamon-scented pastry shell, topped with crème chantilly and candied pecans.',
        longDescription: 'The Autumn Spice Tart captures the essence of the season in a single, perfect dessert. Our spiced pumpkin custard — infused with Ceylon cinnamon, freshly grated nutmeg, and a whisper of star anise — sits in a buttery, cinnamon-scented sablé shell. Crowned with vanilla crème chantilly and house-candied pecans, it\'s autumn distilled into art.',
        price: '₹650',
        category: 'seasonal-collection',
        image: '/images/collection-seasonal.png',
        gallery: ['/images/collection-seasonal.png'],
        ingredients: ['Organic Pumpkin', 'Ceylon Cinnamon', 'Star Anise', 'Nutmeg', 'Pecans', 'Vanilla Bean', 'Brown Butter'],
        occasions: ['Autumn Gatherings', 'Thanksgiving', 'Festive Dinners'],
        story: 'This tart was born from our chef\'s childhood memories of autumn markets in southern France, where the air carried the scent of warm spices.',
      },
      {
        slug: 'pear-mousse',
        name: 'Golden Pear Mousse',
        subtitle: 'An Autumnal Masterwork',
        description: 'Pear-shaped mousse cake with caramel mirror glaze, spiced pear compote centre, and almond dacquoise base.',
        longDescription: 'The Golden Pear Mousse is a trompe-l\'œil masterpiece — a pear-shaped silicone mould creates the illusion of a perfect golden pear, finished with a caramel mirror glaze that catches the light like burnished metal. Inside, layers of spiced pear compote, brown butter mousse, and crisp almond dacquoise create a symphony of autumn flavours.',
        price: '₹750',
        category: 'seasonal-collection',
        image: '/images/collection-seasonal.png',
        gallery: ['/images/collection-seasonal.png'],
        ingredients: ['Williams Pear', 'Brown Butter', 'Almonds', 'Caramel', 'Gelatin', 'Spiced Compote'],
        occasions: ['Special Dinners', 'Autumn Celebrations', 'Gift Giving'],
        story: 'The mirror glaze technique used on this mousse requires precise temperature control — the glaze must be exactly 33°C for the perfect pour.',
      },
    ],
  },
  {
    slug: 'tea-cakes',
    name: 'Tea Cakes',
    tagline: 'Afternoon Rituals, Elevated',
    description: 'Our tea cakes are designed for the sacred ritual of afternoon tea — delicate, refined, and perfectly portioned to accompany your finest cup.',
    image: '/images/collection-teacakes.png',
    products: [
      {
        slug: 'lemon-drizzle',
        name: 'Lemon Drizzle Loaf',
        subtitle: 'Sunshine in a Slice',
        description: 'Moist lemon-scented loaf with a tangy lemon glaze, made with organic Amalfi lemons.',
        longDescription: 'Our Lemon Drizzle Loaf is deceptively simple — and therein lies its genius. Made with organic Amalfi lemons (zested and juiced on the morning of baking), French butter, and our proprietary blend of flours, it achieves that rare balance of moist tenderness and bright citrus flavour. The tangy glaze seeps into the warm cake, creating a crystalline top that shatters with each slice.',
        price: '₹400',
        category: 'tea-cakes',
        image: '/images/collection-teacakes.png',
        gallery: ['/images/collection-teacakes.png'],
        ingredients: ['Amalfi Lemons', 'French Butter', 'Free-Range Eggs', 'Organic Sugar', 'Fine Flour'],
        occasions: ['Afternoon Tea', 'Brunch', 'Casual Gifting'],
        story: 'This recipe uses a technique of folding lemon curd into the batter before baking, creating pockets of intense citrus throughout.',
      },
      {
        slug: 'madeleines',
        name: 'Madeleines',
        subtitle: 'Proust\'s Little Cakes',
        description: 'Classic French shell-shaped cakes with a golden crust and tender, honey-scented crumb.',
        longDescription: 'Our Madeleines pay homage to the most famous little cake in literature. Each shell-shaped cake is made with browned butter for depth, a touch of lavender honey for sweetness, and rested overnight for the signature "bump" that forms during baking. They emerge from the oven golden-crusted and impossibly tender — best enjoyed still warm, as Proust intended.',
        price: '₹350',
        category: 'tea-cakes',
        image: '/images/collection-teacakes.png',
        gallery: ['/images/collection-teacakes.png'],
        ingredients: ['Brown Butter', 'Lavender Honey', 'Organic Eggs', 'Fine Flour', 'Vanilla Extract'],
        occasions: ['Afternoon Tea', 'Morning Coffee', 'Petit Fours'],
        story: 'The batter for our Madeleines rests for exactly 24 hours — this cold rest is the secret to achieving the perfect "hump" during baking.',
      },
    ],
  },
];

export const allProducts: Product[] = collections.flatMap((c) => c.products);

export function getProductBySlug(slug: string): Product | undefined {
  return allProducts.find((p) => p.slug === slug);
}

export function getCollectionBySlug(slug: string): Collection | undefined {
  return collections.find((c) => c.slug === slug);
}
