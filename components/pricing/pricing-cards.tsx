'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Check, Palette, Shield, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

const vehicleCategories = ['轎車', '休旅', '七人座', '箱型車']

// 一般打蠟 ～ 亞當石墨烯：依車型分級報價
const tieredPricing = [
  { name: '一般打蠟', prices: ['$1,200 起', '$1,600 起', '$2,200 起', '$2,600 起'] },
  { name: '精緻打蠟', prices: ['$1,800 起', '$2,200 起', '$2,800 起', '$3,200 起'] },
  { name: '進口手上蠟', prices: ['$3,000 起', '$3,500 起', '$4,000 起', '$4,500 起'] },
  { name: '亞當石墨烯', prices: ['$3,500', '$4,000', '$5,000', '—'] },
]

// 基礎拋光 ～ 雙層鍍膜：價格區間依現場車況報價
const rangePricing = [
  { name: '基礎拋光', range: 'NT$3,000 ~ 5,000' },
  { name: '細緻小美容', range: 'NT$5,000 ~ 8,000' },
  { name: '極致大美容', range: 'NT$8,000 ~ 12,000' },
  { name: '單層鍍膜', range: 'NT$18,000 ~ 22,000 ~ 26,000' },
  { name: '雙層鍍膜', range: 'NT$28,000 ~ 32,000 ~ 36,000' },
]

const wrapFilmTypes = ['改色膜', '透明犀牛皮', '消光犀牛皮', '改色犀牛皮', '彩貼']
const filmBrands = ['KSG', '3M', 'LNPPF', '膜研所', 'Inozetek']

const addOnServices = [
  { name: '水斑水垢去除', price: '價格依現況估價' },
  { name: '內裝皮革乳液保養', price: '$1,000' },
  { name: '內裝高溫蒸氣＋除菌噴霧', price: '$1,500' },
  { name: '前擋玻璃鍍膜', price: '$1,500' },
  { name: '全車玻璃鍍膜', price: '$4,000（全景天窗 $5,000）' },
]

const motorcyclePricing = [
  { name: '速可達／電動車', price: '$600 ~ 800（需拆椅墊 +200）' },
  { name: '黃牌重車', price: '$1,000 ~ 1,400' },
  { name: '紅牌重車', price: '$1,600 ~ 2,200' },
]

type Tab = 'wrap' | 'coating'

const tabs: { id: Tab; label: string; icon: typeof Palette }[] = [
  { id: 'wrap', label: '貼膜', icon: Palette },
  { id: 'coating', label: '鍍膜 / 美容', icon: Sparkles },
]

export function PricingCards() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeTab, setActiveTab] = useState<Tab>('wrap')
  const sectionRef = useRef<HTMLElement>(null)
  const tabsRef = useRef<HTMLDivElement>(null)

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

  // 依網址 hash（#wrap / #coating）切到對應分頁，並捲動到分頁區
  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash.replace('#', '')
      if (hash === 'wrap' || hash === 'coating') {
        setActiveTab(hash)
        tabsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
    applyHash()
    window.addEventListener('hashchange', applyHash)
    return () => window.removeEventListener('hashchange', applyHash)
  }, [])

  return (
    <section ref={sectionRef} className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-6 max-w-5xl">

        {/* 促銷橫幅 */}
        <div
          className={cn(
            'mb-12 rounded-lg border border-primary/30 bg-primary/5 p-6 text-center opacity-0',
            isVisible && 'animate-fade-up'
          )}
        >
          <p className="text-primary font-medium mb-1">🌟 12 月年前大優惠，全館 8 折 🌟</p>
          <p className="text-muted-foreground text-sm">🔥 特斯拉交車季專屬優惠 🔥</p>
        </div>

        {/* Tab 切換 */}
        <div
          ref={tabsRef}
          className={cn(
            'flex justify-center gap-3 mb-10 scroll-mt-28 opacity-0',
            isVisible && 'animate-fade-up animation-delay-100'
          )}
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'inline-flex items-center gap-2 px-6 py-3 rounded-lg border text-sm font-medium tracking-wide transition-all duration-300',
                activeTab === tab.id
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-card border-border text-muted-foreground hover:border-primary/50 hover:text-foreground'
              )}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* 鍍膜 / 美容 — 美容・打蠟・鍍膜 價目表 + 加值服務 + 機車類 */}
        {activeTab === 'coating' && (
          <>
            <div
              className={cn(
                'mb-10 opacity-0',
                isVisible && 'animate-fade-up animation-delay-100'
              )}
            >
              <h3 className="font-serif text-2xl font-medium mb-5 text-center">美容・打蠟・鍍膜</h3>
              <div className="overflow-x-auto rounded-lg border border-border">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-card border-b border-border">
                      <th className="text-left font-medium p-4 text-muted-foreground">服務項目</th>
                      {vehicleCategories.map((v) => (
                        <th key={v} className="text-center font-medium p-4 text-muted-foreground whitespace-nowrap">{v}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {tieredPricing.map((row, i) => (
                      <tr key={row.name} className={cn('border-b border-border/50', i % 2 === 1 && 'bg-card/40')}>
                        <td className="p-4 text-foreground">{row.name}</td>
                        {row.prices.map((p, j) => (
                          <td key={j} className="text-center p-4 text-foreground font-medium whitespace-nowrap">{p}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* 區間報價項目 */}
              <div className="mt-4 rounded-lg border border-border divide-y divide-border/50">
                {rangePricing.map((row) => (
                  <div key={row.name} className="flex items-center justify-between p-4 text-sm">
                    <span className="text-foreground">{row.name}</span>
                    <span className="text-foreground font-medium">{row.range}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground text-center mt-3">
                ・專業施工・透明收費・預約制服務・所有服務項目之價格，依現場車況報價為準
              </p>
            </div>

            {/* 加值服務 + 機車類 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <div
                className={cn(
                  'rounded-lg border border-border bg-card p-6 opacity-0',
                  isVisible && 'animate-fade-up animation-delay-300'
                )}
              >
                <h3 className="font-medium text-foreground mb-4">✨ 加值服務</h3>
                <div className="space-y-3">
                  {addOnServices.map((s) => (
                    <div key={s.name} className="flex items-start justify-between gap-3 text-sm">
                      <span className="text-muted-foreground">{s.name}</span>
                      <span className="text-foreground font-medium text-right shrink-0">{s.price}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className={cn(
                  'rounded-lg border border-border bg-card p-6 opacity-0',
                  isVisible && 'animate-fade-up animation-delay-400'
                )}
              >
                <h3 className="font-medium text-foreground mb-4">🏍️ 機車類</h3>
                <div className="space-y-3 mb-4">
                  {motorcyclePricing.map((s) => (
                    <div key={s.name} className="flex items-start justify-between gap-3 text-sm">
                      <span className="text-muted-foreground">{s.name}</span>
                      <span className="text-foreground font-medium text-right shrink-0">{s.price}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-primary text-center pt-3 border-t border-border/50">
                  環島回來固定套餐 $2,500
                </p>
              </div>
            </div>
          </>
        )}

        {/* 貼膜 — 包膜／改色膜，依車款及膜料報價 */}
        {activeTab === 'wrap' && (
          <div
            className={cn(
              'mb-10 rounded-lg border border-border bg-card p-6 md:p-8 opacity-0',
              isVisible && 'animate-fade-up animation-delay-200'
            )}
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2.5 bg-primary/10 rounded-lg border border-primary/20">
                <Palette className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-medium">包膜 / 改色膜服務</h3>
                <p className="text-muted-foreground text-xs">百種顏色任君挑選</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {wrapFilmTypes.map((t) => (
                <span key={t} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-background border border-border rounded-full text-sm text-foreground">
                  <Check className="w-3.5 h-3.5 text-green-400" />
                  {t}
                </span>
              ))}
            </div>

            <div className="flex items-start gap-2 mb-2">
              <Shield className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <p className="text-sm text-foreground font-medium">膜料品牌選擇很重要</p>
            </div>
            <p className="text-sm text-muted-foreground mb-3">
              合作品牌：{filmBrands.join('、')} 等
            </p>
            <p className="text-sm text-muted-foreground">
              我們會針對車主預算、用車習慣，推薦適合的膜料及方案 — 包膜類服務依車款及膜料報價，歡迎加 LINE 詢價。
            </p>
          </div>
        )}

        {/* Book CTA */}
        <div
          className={cn(
            'text-center opacity-0',
            isVisible && 'animate-fade-up animation-delay-500'
          )}
        >
          <p className="text-muted-foreground text-sm mb-4">想了解更詳細的報價？填寫表單，我們將盡快與你聯繫</p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-10 py-4 bg-primary text-primary-foreground font-sans text-sm uppercase tracking-widest hover:bg-primary/90 transition-all duration-300"
          >
            我要詢價
          </Link>
        </div>
      </div>
    </section>
  )
}
