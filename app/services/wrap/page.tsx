import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { WrapHero } from '@/components/services/wrap-hero'
import { WrapOptions } from '@/components/services/wrap-options'

export const metadata = {
  title: '貼膜服務 | VERTEX 69.WRAP 維特汽車防護',
  description: '改色膜、犀牛皮保護膜、全車彩貼 — 依車主需求挑選合適膜料與方案。服務新北三峽地區。',
}

export default function WrapServicePage() {
  return (
    <>
      <Navigation />
      <main>
        <WrapHero />
        <WrapOptions />
      </main>
      <Footer />
    </>
  )
}
