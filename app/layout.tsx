import type { Metadata } from 'next'
import { Cormorant_Garamond, Lora } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import Image from 'next/image'
import './globals.css'

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-serif',
  display: 'swap',
})

const lora = Lora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://vertex-69-wrap.vercel.app'),
  title: 'VERTEX 69.WRAP | 維特汽車防護 － 包膜・犀牛皮・美容鍍膜',
  description: '新北三峽汽車包膜工作室，改色膜、犀牛皮保護膜、彩貼、美容打蠟、鍍膜服務，專業細節．完美呵護．讓愛車煥然一新。',
  keywords: ['汽車包膜', '犀牛皮', '改色膜', 'PPF', '美容鍍膜', '三峽包膜', '新北包膜', 'Car Wrap'],
  authors: [{ name: 'VERTEX 69.WRAP' }],
  openGraph: {
    title: 'VERTEX 69.WRAP | 維特汽車防護 － 包膜・犀牛皮・美容鍍膜',
    description: '新北三峽汽車包膜工作室，改色膜、犀牛皮保護膜、彩貼、美容打蠟、鍍膜服務，專業細節．完美呵護．讓愛車煥然一新。',
    type: 'website',
    locale: 'zh_TW',
    images: [{ url: '/brand/logo.jpg' }],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-TW" data-scroll-behavior="smooth" className={`${cormorantGaramond.variable} ${lora.variable}`}>
      <body className="font-sans antialiased">
        {/* 全域固定背景 — 純黑，Services 以下背景色 */}
        <div className="fixed inset-0 -z-10 bg-black" aria-hidden="true" />

        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
