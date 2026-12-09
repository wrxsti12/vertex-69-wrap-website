'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export function About() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.06 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about-section" ref={sectionRef} className="bg-transparent overflow-hidden">

      {/* ── Block 1: 個人照 + 品牌故事 ──────────────── */}
      <div className="container mx-auto px-6 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-12 lg:gap-20 items-start">

          {/* 品牌實拍 */}
          <div className={cn('relative opacity-0', isVisible && 'animate-slide-in-left')}>
            <div className="relative overflow-hidden rounded-sm">
              <Image
                src="/brand/materials.jpg"
                alt="VERTEX 69.WRAP 膜料與色卡"
                width={560}
                height={700}
                loading="lazy"
                className="w-full h-[480px] md:h-[580px] object-cover object-top"
              />
              <div className="absolute inset-0 border border-primary/10 rounded-sm pointer-events-none" />
              <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-card/70 to-transparent pointer-events-none" />
            </div>
            <p className="mt-4 text-[10px] text-muted-foreground/35 tracking-[0.25em] uppercase text-center">
              © 2026 VERTEX 69.WRAP · NEW TAIPEI
            </p>
          </div>

          {/* 文字區 */}
          <div className="flex flex-col justify-center lg:pt-8">
            <span className={cn(
              'inline-block text-primary uppercase tracking-[0.35em] text-xs mb-6 opacity-0',
              isVisible && 'animate-fade-up'
            )}>
              About
            </span>

            <h2 className={cn(
              'font-serif text-4xl md:text-5xl lg:text-6xl font-light leading-tight mb-3 opacity-0',
              isVisible && 'animate-fade-up animation-delay-100'
            )}>
              我們是 VERTEX 69.WRAP
            </h2>

            <p className={cn(
              'font-serif text-lg md:text-xl font-light text-primary/75 mb-8 leading-snug opacity-0',
              isVisible && 'animate-fade-up animation-delay-200'
            )}>
              專業細節．完美呵護，讓愛車煥然一新
            </p>

            <div className={cn(
              'space-y-5 leading-relaxed mb-10 opacity-0',
              isVisible && 'animate-fade-up animation-delay-300'
            )}>
              <p className="text-muted-foreground text-base">
                位於新北市三峽區，專注於汽車改色包膜、犀牛皮保護膜、彩貼與美容鍍膜。我們與 KSG、3M、LNPPF、膜研所、Inozetek 等原廠膜料品牌合作，百種顏色任君挑選。
              </p>
              <p className="text-muted-foreground/80 text-base">
                膜料品牌選擇很重要——我們會針對車主的預算與用車習慣，推薦最適合的膜料及方案。
              </p>
              <p className="text-foreground/70 text-base">
                從前置作業、施工到售後保固，每個環節都用心把關。
                <span className="text-primary"> 讓你的愛車安心交給我們。</span>
              </p>
            </div>

            {/* 為什麼選我們 */}
            <div className={cn(
              'border-t border-border/40 pt-8 mb-10 opacity-0',
              isVisible && 'animate-fade-up animation-delay-400'
            )}>
              <p className="text-primary text-xs uppercase tracking-[0.3em] mb-4">為什麼選我們</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6">
                {[
                  '全台配合拖車載運',
                  '貼膜前置作業流程完整',
                  '完善保固及售後服務',
                  '施工期間拍攝紀實回報車主',
                ].map((s, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <span className="text-primary font-serif text-sm font-medium leading-none mt-0.5">{i + 1}</span>
                    <span className="text-foreground/80 text-sm leading-relaxed">{s}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className={cn('opacity-0', isVisible && 'animate-fade-up animation-delay-500')}>
              <Link
                href="#services"
                className="inline-block px-9 py-3.5 border border-primary/50 text-primary font-sans text-sm tracking-[0.2em] uppercase hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                填寫詢價表單
              </Link>
            </div>
          </div>
        </div>
      </div>

    </section>
  )
}
