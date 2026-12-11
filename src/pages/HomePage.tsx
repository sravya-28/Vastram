import { HeroSection } from '../components/home/HeroSection';
import { FeaturedCollectionsSection } from '../components/home/FeaturedCollectionsSection';
import { SignatureSareesSection } from '../components/home/SignatureSareesSection';
import { ArtOfWeavingSection } from '../components/home/ArtOfWeavingSection';
import { ShopByOccasionSection } from '../components/home/ShopByOccasionSection';
import { BrandStoryPreviewSection } from '../components/home/BrandStoryPreviewSection';
import { EditorialCampaignSection } from '../components/home/EditorialCampaignSection';
import { NewsletterSection } from '../components/home/NewsletterSection';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedCollectionsSection />
      <SignatureSareesSection />
      <ArtOfWeavingSection />
      <ShopByOccasionSection />
      <BrandStoryPreviewSection />
      <EditorialCampaignSection />
      <NewsletterSection />
    </>
  );
}
