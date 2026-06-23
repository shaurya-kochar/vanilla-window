export interface JournalArticle {
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  readTime: string;
  category: string;
}

export const articles: JournalArticle[] = [
  {
    slug: 'art-of-sugar-flowers',
    title: 'The Art of Sugar Flowers',
    subtitle: 'Where Botany Meets Pastry',
    excerpt: 'Each sugar flower in our atelier takes between four and eight hours to craft — a meditation in patience, precision, and the pursuit of botanical perfection.',
    content: `The creation of a sugar flower begins not in the kitchen, but in the garden. Our artisans study real flowers — their petal curves, their vein patterns, the way light plays through translucent edges — before ever touching paste to tool.

We use a Japanese flower paste technique that produces petals so fine they're nearly translucent, catching light the way nature intended. Each petal is individually wired, dusted with edible pigments, and assembled by hand.

A single sugar rose takes our most skilled artisan four hours to complete. A peony, with its complex layers and ruffled edges, can take six. An orchid, with its impossible curves and spotted patterns, up to eight.

But it is in this slow, deliberate process that art emerges. We don't manufacture sugar flowers — we grow them, one petal at a time.

The techniques we use draw from multiple traditions: the wiring methods of British sugarcraft, the colour theory of Japanese wagashi, and the sculptural approach of Italian zucchero artistico. This cross-pollination of traditions allows us to create flowers that exist nowhere in nature — and yet feel entirely real.

When you see a cascade of sugar roses on one of our celebration cakes, know that behind each bloom lies hours of quiet, focused artistry. It is this dedication to craft that separates a Vanilla Window creation from everything else.`,
    image: '/images/collection-celebration.png',
    date: '15 March 2025',
    readTime: '6 min read',
    category: 'Craftsmanship',
  },
  {
    slug: 'sourcing-finest-vanilla',
    title: 'Sourcing the Finest Vanilla',
    subtitle: 'A Journey to Madagascar',
    excerpt: 'We travelled eight thousand kilometres to find the perfect vanilla bean — and discovered that the best ingredients come with the best stories.',
    content: `Vanilla is the world's second most expensive spice, and for good reason. The orchid that produces the vanilla bean — Vanilla planifolia — blooms for just one day each year. On that single day, it must be hand-pollinated, or the opportunity is lost for another year.

We source our vanilla exclusively from the SAVA region of northeastern Madagascar, where the volcanic soil, tropical humidity, and generations of farming expertise produce beans of extraordinary complexity.

Our supplier, a family cooperative that has grown vanilla for four generations, practices a slow-curing process that takes nine months — far longer than the industry standard of three. This extended curing develops over 250 flavour compounds in each bean, creating a depth that synthetic vanillin could never replicate.

When you taste the vanilla in our crème pâtissière or our signature sponge, you're tasting the result of nearly a year's patient work, the terroir of volcanic Malagasy soil, and the craftsmanship of farmers who treat their harvest with the reverence it deserves.

At Vanilla Window, we believe that luxury begins with the ingredient. There are no shortcuts to flavour.`,
    image: '/images/craftsmanship-ingredients.png',
    date: '28 January 2025',
    readTime: '5 min read',
    category: 'Ingredients',
  },
  {
    slug: 'mirror-glaze-technique',
    title: 'The Mirror Glaze Technique',
    subtitle: 'Reflections of Perfection',
    excerpt: 'The secret to a perfect mirror glaze lies not in the recipe, but in temperature — a single degree can mean the difference between mirror and matte.',
    content: `Mirror glaze is perhaps the most unforgiving technique in modern pâtisserie. The concept is simple: a thin coating of gelatin-set ganache poured over a frozen mousse. The result, when executed perfectly, is a surface so smooth and reflective it could be mistaken for polished stone.

But execution is everything.

The glaze must be heated to exactly 35°C — not 34, not 36. At 35°C, the mixture has the precise viscosity needed to flow evenly over the curved surface of a mousse cake, self-leveling into a mirror-smooth finish before the gelatin begins to set.

Pour too warm, and the glaze slides off the cake entirely. Pour too cool, and it sets before it can level, creating an uneven, matte surface.

Our pastry chefs monitor the temperature with laboratory-grade thermometers, pouring in a single, confident motion that leaves no room for hesitation.

The colours we use are entirely natural — beetroot for our signature burgundy, turmeric for gold, activated charcoal for our dramatic black glaze. Each batch is hand-mixed, and the marbling effects you see on our mousse cakes are created by swirling two temperatures of glaze together in the seconds before pouring.

It is a technique that demands both precision and artistry — the science of a chemist, the eye of a painter, and the confidence of a performer.`,
    image: '/images/journal-article.png',
    date: '10 December 2024',
    readTime: '7 min read',
    category: 'Techniques',
  },
];

export function getArticleBySlug(slug: string): JournalArticle | undefined {
  return articles.find((a) => a.slug === slug);
}
