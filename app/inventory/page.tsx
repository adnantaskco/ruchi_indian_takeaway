import { InventoryHero } from "@/components/inventory/InventoryHero";
import { InventoryFeatures } from "@/components/inventory/InventoryFeatures";
import { InventoryToolsSection } from "@/components/inventory/InventoryToolsSection";
import { InventoryWhySection } from "@/components/inventory/InventoryWhySection";
import { InventoryPricingDemo } from "@/components/inventory/InventoryPricingDemo";
import { InventoryEcommerceFaq } from "@/components/inventory/InventoryEcommerceFaq";
import { InventoryCtaFooter } from "@/components/inventory/InventoryCtaFooter";

export default function InventoryPage() {
  return (
    <main className="w-full bg-white text-[#020000]">
      <InventoryHero />
      <InventoryFeatures />
      <InventoryToolsSection />
      <InventoryWhySection />
      <InventoryPricingDemo />
      <InventoryEcommerceFaq />
      <InventoryCtaFooter />
    </main>
  );
}
