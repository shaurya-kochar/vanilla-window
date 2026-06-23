export interface Testimonial {
  id: number;
  quote: string;
  author: string;
  occasion: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: 'The Rose Garden cake was the centrepiece of our wedding — guests couldn\'t believe the flowers were made of sugar. It was almost too beautiful to cut.',
    author: 'Priya & Arjun',
    occasion: 'Wedding, December 2024',
  },
  {
    id: 2,
    quote: 'Vanilla Window doesn\'t make cakes. They create edible art. Every detail, every flavour, every moment of unwrapping felt like a luxury experience.',
    author: 'Meera Kapoor',
    occasion: 'Anniversary Celebration',
  },
  {
    id: 3,
    quote: 'We ordered their signature pastry box for a corporate event. The presentation was impeccable — it set the tone for the entire evening.',
    author: 'Rahul Mehta',
    occasion: 'Corporate Gala',
  },
  {
    id: 4,
    quote: 'I\'ve travelled to Paris, Tokyo, and London for pastries. Vanilla Window rivals the finest I\'ve tasted anywhere in the world.',
    author: 'Ananya Sharma',
    occasion: 'Private Tasting',
  },
];
