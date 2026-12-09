'use client'

import { useState } from 'react'
import { Car, CalendarDays, Phone, Wrench, FileText, Check, MessageCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

// VERTEX 69.WRAP LINE 官方帳號 — 表單送出後導向這裡繼續討論報價細節
const LINE_ID = '@699bynns'

function buildLineMessage(data: {
  carModel: string
  dateTime: string
  phone: string
  service: string
  note: string
}): string {
  return [
    '您好，我想詢問包膜／美容服務，以下是我的愛車資料：',
    `車型/年份：${data.carModel}`,
    `日期/時間：${data.dateTime}`,
    `聯絡電話：${data.phone}`,
    `施作項目：${data.service}`,
    `備註：${data.note || '無'}`,
  ].join('\n')
}

export function ContactForm() {
  const [formData, setFormData] = useState({
    carModel: '',
    dateTime: '',
    phone: '',
    service: '',
    note: '',
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [lineUrl, setLineUrl] = useState('')

  const handleChange = (field: keyof typeof formData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setFormData((prev) => ({ ...prev, [field]: e.target.value }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.carModel || !formData.dateTime || !formData.phone || !formData.service) {
      setError('請填寫所有必填欄位')
      return
    }
    setError('')

    const text = buildLineMessage(formData)
    const url = `https://line.me/R/oaMessage/${LINE_ID}/?${encodeURIComponent(text)}`
    setLineUrl(url)
    setIsSubmitted(true)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  // ── Success State ──────────────────────────────────────────
  if (isSubmitted) {
    return (
      <div className="max-w-xl mx-auto bg-card border border-border rounded-lg p-8 md:p-12 text-center animate-scale-in">
        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/20 flex items-center justify-center">
          <Check className="w-8 h-8 text-primary" />
        </div>
        <h3 className="font-serif text-2xl font-light mb-3">資料已送出</h3>
        <p className="text-muted-foreground text-sm mb-2">
          我們已為你開啟 LINE，請完成加好友並送出訊息，方便我們盡快與你確認報價。
        </p>
        <p className="text-muted-foreground text-sm mb-6">若沒有自動開啟，請點擊下方按鈕。</p>

        <a
          href={lineUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-sans text-sm uppercase tracking-widest hover:bg-primary/90 transition-all mb-6"
        >
          <MessageCircle size={16} />
          開啟 LINE 繼續對話
        </a>

        <div className="text-left p-4 bg-secondary/50 border border-border rounded-lg text-sm space-y-1 text-muted-foreground mb-6">
          <p><span className="text-foreground">車型/年份：</span>{formData.carModel}</p>
          <p><span className="text-foreground">日期/時間：</span>{formData.dateTime}</p>
          <p><span className="text-foreground">聯絡電話：</span>{formData.phone}</p>
          <p><span className="text-foreground">施作項目：</span>{formData.service}</p>
          {formData.note && <p><span className="text-foreground">備註：</span>{formData.note}</p>}
        </div>

        <button
          onClick={() => {
            setIsSubmitted(false)
            setFormData({ carModel: '', dateTime: '', phone: '', service: '', note: '' })
            setLineUrl('')
          }}
          className="text-primary hover:underline underline-offset-4 text-sm"
        >
          再次填寫
        </button>
      </div>
    )
  }

  // ── Form ──────────────────────────────────────────────────
  return (
    <div className="max-w-xl mx-auto">
      <h2 className="font-serif text-3xl md:text-4xl font-light text-center mb-2">⭑ 請留下您的愛車資料</h2>
      <p className="text-center text-sm text-muted-foreground mb-8">以便報價，送出後將導引至 LINE 繼續討論</p>

      <form onSubmit={handleSubmit}>
        <div className="bg-card border border-border rounded-lg p-6 md:p-8 space-y-4">

          {/* 車型/年份 */}
          <div className="relative">
            <Car size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              required
              value={formData.carModel}
              onChange={handleChange('carModel')}
              placeholder="車型/年份（例如：Tesla Model 3・2024）"
              className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-primary transition-colors text-sm"
            />
          </div>

          {/* 日期/時間 */}
          <div className="relative">
            <CalendarDays size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              required
              value={formData.dateTime}
              onChange={handleChange('dateTime')}
              placeholder="方便施工的日期/時間（例如：12月中旬、平日白天）"
              className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-primary transition-colors text-sm"
            />
          </div>

          {/* 聯絡電話 */}
          <div className="relative">
            <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="tel"
              required
              value={formData.phone}
              onChange={handleChange('phone')}
              placeholder="聯絡電話"
              className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-primary transition-colors text-sm"
            />
          </div>

          {/* 施作項目 */}
          <div className="relative">
            <Wrench size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              required
              value={formData.service}
              onChange={handleChange('service')}
              placeholder="施作項目（例如：全車改色膜、犀牛皮、精緻美容...）"
              className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-primary transition-colors text-sm"
            />
          </div>

          {/* 備註 */}
          <div className="relative">
            <FileText size={16} className="absolute left-4 top-3.5 text-muted-foreground" />
            <textarea
              value={formData.note}
              onChange={handleChange('note')}
              placeholder="備註（選填）"
              rows={3}
              className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-primary transition-colors text-sm resize-none"
            />
          </div>

          {error && <p className="text-red-400 text-sm text-center">{error}</p>}

          {/* Submit */}
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-3 py-4 bg-primary text-primary-foreground font-sans text-sm uppercase tracking-widest hover:bg-primary/90 transition-all mt-2"
          >
            <MessageCircle size={16} />
            送出並加 LINE 詢問
          </button>
        </div>
      </form>
    </div>
  )
}
