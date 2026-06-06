import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import {
  LayoutDashboard, Rocket, Users, Globe, MessageSquare,
  BarChart3, Shield, LogOut, Settings, Bell
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'

export const metadata: Metadata = {
  title: { default: 'Admin CMS', template: '%s | Admin — Startup Connect India' },
}

const NAV_ITEMS = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/startups', label: 'Startups', icon: Rocket, badge: '12' },
  { href: '/admin/users', label: 'Users', icon: Users },
  { href: '/admin/communities', label: 'Communities', icon: Globe },
  { href: '/admin/posts', label: 'Posts', icon: MessageSquare, badge: '3' },
  { href: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col fixed top-0 bottom-0 left-0 z-40">
        {/* Logo */}
        <div className="p-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg gradient-brand flex items-center justify-center">
              <Rocket className="h-4 w-4 text-white" />
            </div>
            <div>
              <div className="text-sm font-bold">SCI Admin</div>
              <div className="text-xs text-slate-400">CMS Dashboard</div>
            </div>
          </div>
        </div>

        {/* Admin Profile */}
        <div className="p-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="gradient-brand text-white text-xs font-bold">AD</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium truncate">Admin User</div>
              <div className="text-xs text-slate-400">Super Admin</div>
            </div>
            <Badge className="bg-green-500/20 text-green-400 border-0 text-xs">Online</Badge>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-0.5">
          {NAV_ITEMS.map(item => (
            <Link key={item.href} href={item.href}>
              <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors group">
                <item.icon className="h-4 w-4 shrink-0" />
                <span className="text-sm flex-1">{item.label}</span>
                {item.badge && (
                  <Badge className="gradient-brand text-white border-0 text-xs h-4.5 min-w-[18px] px-1">
                    {item.badge}
                  </Badge>
                )}
              </div>
            </Link>
          ))}
        </nav>

        <Separator className="bg-slate-800" />

        {/* Footer */}
        <div className="p-3 space-y-0.5">
          <Link href="/" target="_blank">
            <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors text-sm">
              <Globe className="h-4 w-4" /> View Site
            </div>
          </Link>
          <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-400 hover:bg-red-900/30 hover:text-red-400 transition-colors text-sm">
            <LogOut className="h-4 w-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 ml-64">
        {/* Top bar */}
        <header className="bg-white border-b px-6 py-3 flex items-center justify-between sticky top-0 z-30">
          <div className="text-sm text-slate-500 flex items-center gap-1">
            <Shield className="h-4 w-4 text-primary" />
            Admin Control Panel
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-4 w-4" />
              <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500" />
            </Button>
          </div>
        </header>

        {/* Page content */}
        <div className="p-6">{children}</div>
      </div>
    </div>
  )
}
