import Hero from '@/components/sections/Hero';
import BrandStory from '@/components/sections/BrandStory';
import FeaturedCollections from '@/components/sections/FeaturedCollections';
import Craftsmanship from '@/components/sections/Craftsmanship';
import Occasions from '@/components/sections/Occasions';
import JournalPreview from '@/components/sections/JournalPreview';
import Testimonials from '@/components/sections/Testimonials';
import Newsletter from '@/components/sections/Newsletter';

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandStory />
      <FeaturedCollections />
      <Craftsmanship />
      <Occasions />
      <JournalPreview />
      <Testimonials />
      <Newsletter />
    </>
  );
}
