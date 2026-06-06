import React from 'react'
import type { Metadata } from 'next'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  TrendingUp, Users, Rocket, MessageSquare, Eye,
  BarChart3, ArrowUp, ArrowDown, Globe
} from 'lucide-react'

export const metadata: Metadata = { title: 'Analytics' }

const KPI_METRICS = [
  { label: 'Total Users', value: '28,109', change: '+12.4%', up: true, icon: Users },
  { label: 'Active Startups', value: '12,432', change: '+8.2%', up: true, icon: Rocket },
  { label: 'Daily Active Users', value: '4,230', change: '+23.1%', up: true, icon: Eye },
  { label: 'Posts This Month', value: '18,902', change: '-3.2%', up: false, icon: MessageSquare },
]

const TOP_INDUSTRIES = [
  { name: 'SaaS', count: 2100, pct: 16.9 },
  { name: 'E-Commerce', count: 1890, pct: 15.2 },
  { name: 'AI/ML', count: 1560, pct: 12.6 },
  { name: 'FinTech', count: 1240, pct: 10.0 },
  { name: 'EdTech', count: 980, pct: 7.9 },
  { name: 'HealthTech', count: 870, pct: 7.0 },
  { name: 'Logistics', count: 750, pct: 6.0 },
  { name: 'AgriTech', count: 640, pct: 5.2 },
]

const TOP_REGIONS = [
  { name: 'Bengaluru', count: 3200, pct: 25.7 },
  { name: 'Mumbai', count: 2800, pct: 22.5 },
  { name: 'Delhi NCR', count: 2400, pct: 19.3 },
  { name: 'Hyderabad', count: 1600, pct: 12.9 },
  { name: 'Pune', count: 1200, pct: 9.7 },
  { name: 'Chennai', count: 980, pct: 7.9 },
]

const GROWTH_DATA = [
  { month: 'Jul', users: 18000, startups: 8200 },
  { month: 'Aug', users: 19400, startups: 8800 },
  { month: 'Sep', users: 21000, startups: 9400 },
  { month: 'Oct', users: 23200, startups: 10200 },
  { month: 'Nov', users: 25800, startups: 11000 },
  { month: 'Dec', users: 28109, startups: 12432 },
]

const maxUsers = Math.max(...GROWTH_DATA.map(d => d.users))

export default function AdminAnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Analytics Dashboard</h1>
        <p className="text-slate-500 text-sm mt-1">Platform performance metrics and insights</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {KPI_METRICS.map(m => (
          <Card key={m.label}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center">
                  <m.icon className="h-4 w-4 text-primary" />
                </div>
                <Badge variant={m.up ? 'success' : 'destructive'} className="gap-1 text-xs">
                  {m.up ? <ArrowUp className="h-2.5 w-2.5" /> : <ArrowDown className="h-2.5 w-2.5" />}
                  {m.change}
                </Badge>
              </div>
              <div className="text-2xl font-bold">{m.value}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{m.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Growth Chart (simplified bar chart) */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Platform Growth</CardTitle>
          <CardDescription>Users and startups growth over the last 6 months</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-end gap-3 h-32">
            {GROWTH_DATA.map((d, i) => (
              <div key={d.month} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full flex items-end gap-0.5 justify-center h-24">
                  <div
                    className="flex-1 gradient-brand rounded-t-sm opacity-80 transition-all"
                    style={{ height: `${(d.users / maxUsers) * 100}%` }}
                    title={`${d.users.toLocaleString()} users`}
                  />
                  <div
                    className="flex-1 bg-purple-400 rounded-t-sm opacity-60 transition-all"
                    style={{ height: `${(d.startups / maxUsers) * 100}%` }}
                    title={`${d.startups.toLocaleString()} startups`}
                  />
                </div>
                <span className="text-xs text-muted-foreground">{d.month}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <div className="h-2.5 w-2.5 gradient-brand rounded-sm" /> Users
            </div>
            <div className="flex items-center gap-1.5">
              <div className="h-2.5 w-2.5 bg-purple-400 rounded-sm" /> Startups
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Industries */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Top Industries</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {TOP_INDUSTRIES.map(ind => (
                <div key={ind.name}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="font-medium">{ind.name}</span>
                    <span className="text-muted-foreground">{ind.count.toLocaleString()} startups</span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full gradient-brand rounded-full"
                      style={{ width: `${ind.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Regions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Top Regions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {TOP_REGIONS.map(reg => (
                <div key={reg.name}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="font-medium">{reg.name}</span>
                    <span className="text-muted-foreground">{reg.count.toLocaleString()} startups</span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-purple-500 rounded-full"
                      style={{ width: `${reg.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
