'use client'

import { useEffect, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const faqs = [
  {
    question: '改色膜跟犀牛皮保護膜有什麼差別？',
    answer: '改色膜主要用於改變車身顏色、打造個人風格；犀牛皮（PPF）則是透明或消光保護膜，主要功能是抵禦石飛彈、刮痕與日曬，保護原廠烤漆。兩者可以單獨施作，也可以組合（例如改色犀牛皮）。我們會依你的預算與用車習慣推薦合適的方案。',
  },
  {
    question: '包膜 / 犀牛皮為什麼沒有列固定價格？',
    answer: '包膜類服務的報價會依車款大小、施工面積、選用的膜料品牌（KSG、3M、LNPPF、膜研所、Inozetek 等）而不同，因此採現場評估報價。歡迎加 LINE 詢問，我們會依你的車型與需求提供明確報價。',
  },
  {
    question: '施工需要多久時間？',
    answer: '依施作項目而定：一般美容打蠟約數小時內完成；全車鍍膜約需 1 天；全車包膜或犀牛皮依車款與膜料，約需 2-4 天。詳細工期會在報價時一併告知。',
  },
  {
    question: '需要先預約嗎？',
    answer: '需要。我們採預約制服務，請透過網站表單或 LINE 告訴我們車型、希望施作項目與方便的時間，我們會與你確認詳細時段。',
  },
  {
    question: '有提供保固及售後服務嗎？',
    answer: '有的。所有包膜、犀牛皮、鍍膜服務皆有完善保固，施工期間也會拍攝紀實回報車主，讓你安心掌握施工進度。',
  },
  {
    question: '外縣市可以施工嗎？',
    answer: '可以，我們全台配合拖車載運，外縣市車主也能安心交車施工，詳情請加 LINE 詢問載運方式與費用。',
  },
  {
    question: '12 月優惠和特斯拉專屬優惠怎麼使用？',
    answer: '12 月年前大優惠全館 8 折，特斯拉交車季另有專屬優惠，兩項優惠詳細適用項目與期限，請加 LINE 詢問最新活動內容。',
  },
  {
    question: '機車也能包膜 / 美容嗎？',
    answer: '可以，速可達、電動車、黃牌與紅牌重車皆提供美容及包膜服務，詳細價格請見報價表的「機車類」區塊，環島回來也有固定套餐 $2,500。',
  },
]

export function PricingFAQ() {
  const [isVisible, setIsVisible] = useState(false)
  const [openIndex, setOpenIndex] = useState<number | null>(0)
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
    <section ref={sectionRef} className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <span
              className={cn(
                'inline-block text-primary uppercase tracking-[0.3em] text-sm mb-4 opacity-0',
                isVisible && 'animate-fade-up'
              )}
            >
              FAQ
            </span>
            <h2
              className={cn(
                'font-serif text-3xl md:text-4xl font-light opacity-0',
                isVisible && 'animate-fade-up animation-delay-100'
              )}
            >
              Frequently Asked Questions
            </h2>
          </div>

          {/* FAQ Items */}
          <div
            className={cn(
              'space-y-4 opacity-0',
              isVisible && 'animate-fade-up animation-delay-200'
            )}
          >
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-border rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left bg-background hover:bg-secondary/50 transition-colors"
                >
                  <span className="font-medium text-foreground pr-4">{faq.question}</span>
                  <ChevronDown
                    className={cn(
                      'w-5 h-5 text-muted-foreground shrink-0 transition-transform duration-300',
                      openIndex === index && 'rotate-180'
                    )}
                  />
                </button>
                <div
                  className={cn(
                    'grid transition-all duration-300',
                    openIndex === index ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="p-5 pt-0 text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
