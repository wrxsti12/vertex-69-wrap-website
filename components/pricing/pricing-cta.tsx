'use client'

import { useEffect, useRef, useState } from 'react'
import { MessageSquare, Phone } from 'lucide-react'
import { cn } from '@/lib/utils'

export function PricingCTA() {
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
    <section ref={sectionRef} className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-6">
        <div
          className={cn(
            'max-w-4xl mx-auto text-center opacity-0',
            isVisible && 'animate-fade-up'
          )}
        >
          <h2 className="font-serif text-3xl md:text-4xl font-light mb-6">
            還有其他問題？
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            加 LINE 詢問最快，我們會依你的車型與需求提供報價建議。
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://line.me/ti/p/@699bynns"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-sans text-sm uppercase tracking-widest hover:bg-primary/90 transition-all duration-300"
            >
              <MessageSquare size={18} />
              加 LINE 詢問
            </a>
            <a
              href="tel:0910996166"
              className="flex items-center gap-3 px-8 py-4 border border-border text-foreground font-sans text-sm uppercase tracking-widest hover:border-primary hover:text-primary transition-all duration-300"
            >
              <Phone size={18} />
              0910-996-166
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
