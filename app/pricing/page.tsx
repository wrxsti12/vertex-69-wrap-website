import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { PricingHero } from '@/components/pricing/pricing-hero'
import { PricingCards } from '@/components/pricing/pricing-cards'
import { PricingFAQ } from '@/components/pricing/pricing-faq'
import { PricingCTA } from '@/components/pricing/pricing-cta'

export const metadata = {
  title: 'Pricing | VERTEX 69.WRAP 維特汽車防護',
  description: '報價方案 — 改色包膜、犀牛皮保護膜、美容鍍膜。服務新北三峽地區。',
}

export default function PricingPage() {
  return (
    <>
      <Navigation />
      <main>
        <PricingHero />
        <PricingCards />
        <PricingFAQ />
        <PricingCTA />
      </main>
      <Footer />
    </>
  )
}
