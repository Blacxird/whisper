import React from 'react'
import Link from 'next/link'
import { Rocket, Mail } from 'lucide-react'
import { TwitterIcon, LinkedinIcon } from '@/components/ui/social-icons'

const footerLinks = {
  platform: [
    { href: '/directory', label: 'Startup Directory' },
    { href: '/community', label: 'Community' },
    { href: '/regions', label: 'Regional Hubs' },
    { href: '/events', label: 'Events' },
    { href: '/jobs', label: 'Jobs' },
  ],
  company: [
    { href: '/about', label: 'About Us' },
    { href: '/blog', label: 'Blog' },
    { href: '/press', label: 'Press' },
    { href: '/contact', label: 'Contact' },
  ],
  resources: [
    { href: '/help', label: 'Help Center' },
    { href: '/guidelines', label: 'Community Guidelines' },
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Terms of Service' },
  ],
}

export default function Footer() {
  return (
    <footer className="border-t bg-slate-50 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl mb-4">
              <div className="h-8 w-8 rounded-lg gradient-brand flex items-center justify-center">
                <Rocket className="h-4 w-4 text-white" />
              </div>
              <span>
                <span className="text-gradient">Startup</span>
                <span className="text-slate-700"> Connect India</span>
              </span>
            </Link>
            <p className="text-sm text-slate-500 max-w-xs leading-relaxed">
              India&apos;s premier platform for startup discovery, founder networking,
              and regional ecosystem collaboration.
            </p>
            <div className="flex items-center gap-3 mt-4">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
                className="h-8 w-8 rounded-full bg-slate-200 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <TwitterIcon className="h-3.5 w-3.5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                className="h-8 w-8 rounded-full bg-slate-200 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <LinkedinIcon className="h-3.5 w-3.5" />
              </a>
              <a href="mailto:hello@startupconnectindia.com"
                className="h-8 w-8 rounded-full bg-slate-200 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Mail className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-3">
                {category}
              </h4>
              <ul className="space-y-2">
                {links.map(link => (
                  <li key={link.href}>
                    <Link href={link.href}
                      className="text-sm text-slate-500 hover:text-primary transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} Startup Connect India. All rights reserved.
          </p>
          <p className="text-xs text-slate-400">
            Made with ❤️ for India&apos;s startup ecosystem
          </p>
        </div>
      </div>
    </footer>
  )
}
