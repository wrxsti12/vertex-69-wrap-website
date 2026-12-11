'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Palette, Shield, Layers, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const options = [
  {
    icon: Palette,
    title: 'Color Change',
    subtitle: '改色膜',
    description: '百種顏色任君挑選，KSG、3M、LNPPF、膜研所等原廠膜料，為愛車打造專屬車色。',
    image: '/brand/wrap-color-change.jpg',
  },
  {
    icon: Shield,
    title: 'Rhino Skin PPF',
    subtitle: '犀牛皮',
    description: '透明／消光／改色犀牛皮，抵禦石飛彈、刮痕與日曬，保護原廠烤漆歷久如新。',
    image: '/brand/wrap-rhino-skin.jpg',
  },
  {
    icon: Layers,
    title: 'Full Graphic Wrap',
    subtitle: '全車彩貼',
    description: '客製化圖樣與配色，打造獨一無二的個性化外觀。',
    image: '/brand/wrap-full-graphic.jpg',
    objectPosition: 'center 68%',
  },
]

export function WrapOptions() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="pb-24 md:pb-32">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {options.map((option, index) => (
            <Link
              key={option.title}
              href="/pricing#wrap"
              className={cn(
                'group relative overflow-hidden rounded-lg bg-card border border-border/50 hover:border-primary/50 transition-all duration-500 opacity-0',
                isVisible && 'animate-card-in'
              )}
              style={{ animationDelay: `${index * 180}ms` }}
            >
              {/* Photo Panel */}
              <div className="relative h-56 md:h-64 overflow-hidden bg-secondary">
                <Image
                  src={option.image}
                  alt={option.subtitle}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  style={{ objectPosition: option.objectPosition ?? 'center' }}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-black/10" />
              </div>

              {/* Content */}
              <div className="relative p-6 md:p-8 -mt-16">
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-primary/10 rounded-lg border border-primary/20 shrink-0">
                    <option.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-medium mb-0.5 group-hover:text-primary transition-colors">
                      {option.title}
                    </h3>
                    <p className="text-primary/70 text-xs uppercase tracking-widest mb-2">{option.subtitle}</p>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {option.description}
                    </p>
                  </div>
                </div>
                <div className="flex justify-end">
                  <span className="inline-flex items-center gap-2 text-sm text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0">
                    查看報價
                    <ArrowRight size={16} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div
          className={cn(
            'text-center mt-16 opacity-0',
            isVisible && 'animate-fade-up animation-delay-500'
          )}
        >
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-sans text-sm uppercase tracking-widest hover:bg-primary/90 transition-all duration-300"
          >
            立即詢價
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}
