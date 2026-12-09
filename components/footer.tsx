import Link from 'next/link'
import { MessageCircle, Phone, MapPin } from 'lucide-react'

const footerLinks = {
  services: [
    { label: '改色包膜', href: '/pricing' },
    { label: '犀牛皮保護膜', href: '/pricing' },
    { label: '美容 / 鍍膜', href: '/pricing' },
    { label: '查看完整報價', href: '/pricing' },
  ],
  support: [
    { label: 'Pricing 報價方案', href: '/pricing' },
    { label: '立即詢價', href: '/contact' },
    { label: '施工案例', href: '/portfolio' },
    { label: 'Testimonials', href: '/#testimonials' },
  ],
}

const socialLinks = [
  { icon: MessageCircle, href: 'https://line.me/ti/p/@699bynns', label: 'LINE' },
]

export function Footer() {
  return (
    <footer className="bg-card/75 backdrop-blur-sm border-t border-border/60">
      {/* Main Footer */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <span className="font-serif text-3xl font-semibold tracking-wider text-foreground">
                VERTEX <span className="text-primary">69</span>.WRAP
              </span>
            </Link>
            <p className="text-muted-foreground leading-relaxed mb-6 max-w-sm">
              維特汽車防護，專注改色包膜、犀牛皮保護膜、彩貼與美容鍍膜。
              專業細節．完美呵護，讓愛車煥然一新。
            </p>

            {/* Contact Info */}
            <div className="space-y-3 text-sm text-muted-foreground">
              <a href="tel:0910996166" className="flex items-center gap-3 hover:text-primary transition-colors">
                <Phone size={16} className="text-primary" />
                0910-996-166
              </a>
              <div className="flex items-center gap-3">
                <MapPin size={16} className="text-primary" />
                新北市三峽區國光街65號
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-serif text-lg font-medium mb-6 text-foreground">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-serif text-lg font-medium mb-6 text-foreground">Support</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="container mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} VERTEX 69.WRAP. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-muted-foreground hover:text-primary hover:bg-secondary rounded-full transition-all"
                aria-label={social.label}
              >
                <social.icon size={20} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
