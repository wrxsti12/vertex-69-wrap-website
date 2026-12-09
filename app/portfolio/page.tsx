import { Suspense } from 'react'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { PortfolioHero } from '@/components/portfolio/portfolio-hero'
import { PortfolioGallery } from '@/components/portfolio/portfolio-gallery'

export const metadata = {
  title: '施工案例 | VERTEX 69.WRAP 維特汽車防護',
  description: 'VERTEX 69.WRAP 施工案例，改色包膜、犀牛皮保護膜、美容鍍膜作品持續更新中。',
}

export default function PortfolioPage() {
  return (
    <>
      <Navigation />
      <main>
        <PortfolioHero />
        <Suspense fallback={<div className="min-h-screen bg-background" />}>
          <PortfolioGallery />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
