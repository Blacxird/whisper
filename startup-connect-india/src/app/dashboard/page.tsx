import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import {
  TrendingUp, Users, Eye, Heart, Rocket, Bell, MessageSquare,
  Plus, Settings, ArrowUpRight, Activity, Star, ChevronRight,
  BookmarkPlus, PenSquare, Briefcase, CheckCircle, AlertCircle
} from 'lucide-react'
import { formatRelativeTime } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Dashboard — Startup Connect India',
  description: 'Your Startup Connect India dashboard',
}

const MOCK_USER = {
  full_name: 'Kiran Desai',
  username: 'kirandesai',
  avatar_url: null,
  role: 'founder',
  is_verified: true,
}

const STATS = [
  { label: 'Profile Views', value: '4,230', change: '+18%', changeType: 'up', icon: Eye, color: 'text-blue-600 bg-blue-50' },
  { label: 'Startup Upvotes', value: '342', change: '+23', changeType: 'up', icon: Heart, color: 'text-red-600 bg-red-50' },
  { label: 'Connections', value: '89', change: '+5', changeType: 'up', icon: Users, color: 'text-green-600 bg-green-50' },
  { label: 'Community Reach', value: '12.4K', change: '+8%', changeType: 'up', icon: Activity, color: 'text-purple-600 bg-purple-50' },
]

const RECENT_ACTIVITY = [
  { type: 'upvote', user: 'Priya S.', action: 'upvoted AgroVeda AI', time: new Date(Date.now() - 30 * 60 * 1000).toISOString(), avatar: 'PS' },
  { type: 'connection', user: 'Rahul V.', action: 'wants to connect with you', time: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), avatar: 'RV' },
  { type: 'comment', user: 'Anjali N.', action: 'commented on your post', time: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), avatar: 'AN' },
  { type: 'view', user: 'Bharat Ventures', action: 'viewed your startup profile', time: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(), avatar: 'BV' },
  { type: 'message', user: 'Deepak M.', action: 'sent you a message', time: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(), avatar: 'DM' },
]

const QUICK_ACTIONS = [
  { label: 'Add Startup', href: '/startup/new', icon: Plus, variant: 'gradient' as const },
  { label: 'Write Post', href: '/community', icon: PenSquare, variant: 'outline' as const },
  { label: 'Post a Job', href: '/jobs/new', icon: Briefcase, variant: 'outline' as const },
  { label: 'Edit Profile', href: '/profile/edit', icon: Settings, variant: 'outline' as const },
]

const PROFILE_COMPLETION = [
  { label: 'Add profile photo', done: false },
  { label: 'Write your bio', done: true },
  { label: 'Add your location', done: true },
  { label: 'List your first startup', done: true },
  { label: 'Connect LinkedIn', done: false },
  { label: 'Join a community', done: false },
]

const completionPercent = Math.round(
  (PROFILE_COMPLETION.filter(i => i.done).length / PROFILE_COMPLETION.length) * 100
)

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar user={MOCK_USER as any} />

      <main className="container mx-auto px-4 py-6 max-w-6xl">
        {/* Welcome header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Welcome back, {MOCK_USER.full_name.split(' ')[0]} 👋
            </h1>
            <p className="text-slate-500 text-sm mt-1">Here&apos;s what&apos;s happening with your startup ecosystem presence</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" asChild>
              <Link href="/notifications">
                <Bell className="h-4 w-4 mr-1.5" /> 5 new
              </Link>
            </Button>
            <Button variant="gradient" size="sm" asChild>
              <Link href="/startup/new">
                <Plus className="h-4 w-4 mr-1.5" /> Add Startup
              </Link>
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {STATS.map(stat => (
            <Card key={stat.label}>
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className={`h-9 w-9 rounded-lg flex items-center justify-center ${stat.color}`}>
                    <stat.icon className="h-4 w-4" />
                  </div>
                  <Badge variant={stat.changeType === 'up' ? 'success' : 'destructive'} className="text-xs">
                    {stat.change}
                  </Badge>
                </div>
                <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-4">
            {/* Quick Actions */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {QUICK_ACTIONS.map(action => (
                    <Button key={action.label} variant={action.variant} size="sm" asChild className="gap-1.5 h-9">
                      <Link href={action.href}>
                        <action.icon className="h-3.5 w-3.5" /> {action.label}
                      </Link>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm">Recent Activity</CardTitle>
                  <Link href="/notifications">
                    <Button variant="ghost" size="sm" className="h-7 text-xs gap-1">
                      View all <ChevronRight className="h-3 w-3" />
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent className="pt-0 space-y-3">
                {RECENT_ACTIVITY.map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full gradient-brand flex items-center justify-center text-white text-xs font-bold shrink-0">
                      {item.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-sm font-medium text-slate-900">{item.user}</span>
                      <span className="text-sm text-slate-500"> {item.action}</span>
                    </div>
                    <span className="text-xs text-muted-foreground shrink-0">{formatRelativeTime(item.time)}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* My Startups */}
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm">My Startups</CardTitle>
                  <Link href="/startup/new">
                    <Button variant="outline" size="sm" className="h-7 text-xs gap-1">
                      <Plus className="h-3 w-3" /> Add
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                  <div className="h-10 w-10 rounded-xl gradient-brand flex items-center justify-center text-white font-bold text-sm shrink-0">
                    AV
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm">AgroVeda AI</span>
                      <Badge variant="success" className="text-xs">Approved</Badge>
                    </div>
                    <div className="text-xs text-muted-foreground">AgriTech • Seed Stage • Pune</div>
                  </div>
                  <Link href="/startup/agroveda-ai">
                    <Button variant="ghost" size="icon" className="h-7 w-7">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Profile Completion */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Profile Strength</CardTitle>
                <CardDescription className="text-xs">{completionPercent}% complete</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="mb-4">
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full gradient-brand rounded-full transition-all"
                      style={{ width: `${completionPercent}%` }}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  {PROFILE_COMPLETION.map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                      {item.done
                        ? <CheckCircle className="h-4 w-4 text-green-500 shrink-0" />
                        : <AlertCircle className="h-4 w-4 text-slate-300 shrink-0" />
                      }
                      <span className={`text-xs ${item.done ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
                {completionPercent < 100 && (
                  <Button variant="outline" size="sm" className="w-full mt-3" asChild>
                    <Link href="/profile/edit">Complete Profile</Link>
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Upgrade Prompt */}
            <Card className="gradient-brand text-white border-0 overflow-hidden">
              <CardContent className="p-5">
                <Star className="h-7 w-7 mb-3 opacity-90" />
                <h3 className="font-bold mb-1">Go Pro</h3>
                <p className="text-white/80 text-xs mb-4 leading-relaxed">
                  Unlock featured startup listing, priority discovery, and advanced analytics.
                </p>
                <Button size="sm" className="bg-white text-primary hover:bg-white/90 w-full">
                  Upgrade Plan
                </Button>
              </CardContent>
            </Card>

            {/* Saved Startups */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-1.5">
                  <BookmarkPlus className="h-4 w-4 text-primary" /> Saved Startups
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-xs text-muted-foreground text-center py-3">
                  Bookmark startups to track them here.
                </p>
                <Button variant="outline" size="sm" className="w-full" asChild>
                  <Link href="/directory">Explore Directory</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
