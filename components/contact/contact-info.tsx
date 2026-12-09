'use client'

import { useEffect, useRef, useState } from 'react'
import { MapPin, Phone, MessageCircle, Clock } from 'lucide-react'
import { cn } from '@/lib/utils'

const STORE_ADDRESS = '新北市三峽區國光街65號'

const contactDetails = [
  {
    icon: MapPin,
    label: '店家地址',
    value: STORE_ADDRESS,
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(STORE_ADDRESS)}`,
  },
  {
    icon: Phone,
    label: '聯絡電話',
    value: '0910-996-166',
    href: 'tel:0910996166',
  },
  {
    icon: MessageCircle,
    label: 'LINE',
    value: '@699bynns',
    href: 'https://line.me/ti/p/@699bynns',
  },
  {
    icon: Clock,
    label: '營業時間',
    value: '採預約制服務\n詳細時段請透過 LINE 或電話洽詢',
  },
]

const socialLinks = [
  { icon: MessageCircle, href: 'https://line.me/ti/p/@699bynns', label: 'LINE' },
]

export function ContactInfo() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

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
    <div ref={sectionRef}>
      {/* Contact Details */}
      <div
        className={cn(
          'space-y-8 mb-12 opacity-0',
          isVisible && 'animate-slide-in-right'
        )}
      >
        <div>
          <h2 className="font-serif text-2xl md:text-3xl font-light mb-2">
            聯絡資訊
          </h2>
          <p className="text-muted-foreground">
            歡迎透過以下任一方式與我們聯繫。
          </p>
        </div>

        <div className="space-y-6">
          {contactDetails.map((item) => (
            <div key={item.label} className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <item.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">{item.label}</p>
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="text-foreground hover:text-primary transition-colors whitespace-pre-line"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="text-foreground whitespace-pre-line">{item.value}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Social Links */}
      <div
        className={cn(
          'opacity-0',
          isVisible && 'animate-slide-in-right animation-delay-200'
        )}
      >
        <h3 className="font-medium mb-4">追蹤我們</h3>
        <div className="flex items-center gap-3">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-card border border-border hover:border-primary hover:text-primary rounded-lg transition-all"
              aria-label={social.label}
            >
              <social.icon size={20} />
            </a>
          ))}
        </div>
      </div>

      {/* Map Placeholder */}
      <div
        className={cn(
          'mt-12 h-64 rounded-lg overflow-hidden border border-border opacity-0',
          isVisible && 'animate-slide-in-right animation-delay-300'
        )}
      >
        <div className="w-full h-full bg-card flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-8 h-8 text-primary mx-auto mb-3" />
            <p className="text-muted-foreground text-sm">
              {STORE_ADDRESS}
            </p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(STORE_ADDRESS)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary text-sm hover:underline underline-offset-4 mt-2 inline-block"
            >
              在 Google 地圖上查看
            </a>
          </div>
        </div>
      </div>

      {/* Book Now CTA */}
      <div
        className={cn(
          'mt-12 p-6 bg-primary/10 border border-primary/30 rounded-lg opacity-0',
          isVisible && 'animate-slide-in-right animation-delay-400'
        )}
      >
        <h3 className="font-serif text-xl font-medium mb-2">
          想直接聊聊？
        </h3>
        <p className="text-muted-foreground text-sm mb-4">
          不想填表單？直接加 LINE 跟我們討論也可以。
        </p>
        <a
          href="https://line.me/ti/p/@699bynns"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-6 py-3 bg-primary text-primary-foreground text-sm uppercase tracking-widest hover:bg-primary/90 transition-all"
        >
          加 LINE 詢問
        </a>
      </div>
    </div>
  )
}
