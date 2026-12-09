import { Suspense } from 'react'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { ContactHero } from '@/components/contact/contact-hero'
import { ContactForm } from '@/components/contact/contact-form'

export const metadata = {
  title: '立即詢價 | VERTEX 69.WRAP 維特汽車防護',
  description: '留下愛車資料，我們將透過 LINE 與你確認包膜、犀牛皮、美容鍍膜等服務細節與報價。',
}

export default function ContactPage() {
  return (
    <>
      <Navigation />
      <main>
        <ContactHero />
        <div className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-6">
            <Suspense fallback={<div className="min-h-[60vh] bg-background" />}>
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
