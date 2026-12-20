import { HeroSection } from "@/components/HeroSection";
import { SignatureMarquee } from "@/components/SignatureMarquee";
import { OffersBanner } from "@/components/OffersBanner";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { HighlightsSection } from "@/components/HighlightsSection";
import { MenuPreviewSection } from "@/components/MenuPreviewSection";
import { StorySection } from "@/components/StorySection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { GallerySection } from "@/components/GallerySection";
import { NewsletterSection } from "@/components/NewsletterSection";
import { ContactPreviewSection } from "@/components/ContactPreviewSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SignatureMarquee />
      <OffersBanner />
      <HowItWorksSection />
      <HighlightsSection />
      <MenuPreviewSection />
      <StorySection showCta />
      <ReviewsSection showCta />
      <GallerySection limit={4} showCta />
      <NewsletterSection />
      <ContactPreviewSection />
    </>
  );
}
