'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Layers, Droplets, Sparkle } from 'lucide-react'
import { cn } from '@/lib/utils'

// 合作膜料品牌 — 依車主預算與用車習慣推薦適合的膜料及方案
const featuredWorks = [
  {
    id: 1,
    icon: Layers,
    title: 'KSG',
    category: 'TPU Color PPF',
    description: '百種車色任選，彈性高、耐候性佳',
  },
  {
    id: 2,
    icon: Droplets,
    title: '3M',
    category: '漆面保護膜',
    description: 'Science Applied to Life，品質穩定有保障',
  },
  {
    id: 3,
    icon: Sparkle,
    title: 'LNPPF・膜研所・Inozetek',
    category: '多品牌彈性選擇',
    description: '依預算與用車習慣，推薦最合適的膜料方案',
  },
]

export function FeaturedWork() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <span
              className={cn(
                'inline-block text-primary uppercase tracking-[0.3em] text-sm mb-4 opacity-0',
                isVisible && 'animate-fade-up'
              )}
            >
              Materials
            </span>
            <h2
              className={cn(
                'font-serif text-4xl md:text-5xl lg:text-6xl font-light opacity-0',
                isVisible && 'animate-fade-up animation-delay-100'
              )}
            >
              合作膜料品牌
            </h2>
          </div>
          <Link
            href="/pricing"
            className={cn(
              'group inline-flex items-center gap-2 text-primary hover:underline underline-offset-4 opacity-0',
              isVisible && 'animate-fade-up animation-delay-200'
            )}
          >
            查看完整報價
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 三大合作品牌 — 與 Our Services 相同的三欄結構 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {featuredWorks.map((work, index) => (
            <div
              key={work.id}
              className={cn(
                'group relative overflow-hidden rounded-lg border border-border/50 bg-card opacity-0',
                isVisible && 'animate-scale-in'
              )}
              style={{ animationDelay: `${200 + index * 150}ms` }}
            >
              <div className="relative aspect-[3/4] flex flex-col items-center justify-center text-center p-8 bg-gradient-to-br from-secondary via-secondary/60 to-background">
                <work.icon className="w-14 h-14 text-primary/70 mb-6" strokeWidth={1.25} />
                <span className="inline-block px-3 py-1 bg-primary/20 text-primary text-xs uppercase tracking-wider rounded-full mb-3">
                  {work.category}
                </span>
                <h3 className="font-serif text-xl md:text-2xl font-medium text-foreground group-hover:text-primary transition-colors mb-2">
                  {work.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{work.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
