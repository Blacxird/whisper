import React from 'react'
import type { Metadata } from 'next'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Rocket, Users, Globe, MessageSquare, TrendingUp, Clock,
  CheckCircle, XCircle, AlertTriangle, ArrowUpRight, Activity
} from 'lucide-react'
import { formatRelativeTime } from '@/lib/utils'

export const metadata: Metadata = { title: 'Dashboard' }

const PLATFORM_STATS = [
  { label: 'Total Startups', value: '12,432', change: '+24 today', icon: Rocket, color: 'text-blue-600 bg-blue-50' },
  { label: 'Total Users', value: '28,109', change: '+156 today', icon: Users, color: 'text-green-600 bg-green-50' },
  { label: 'Communities', value: '347', change: '+2 this week', icon: Globe, color: 'text-purple-600 bg-purple-50' },
  { label: 'Posts Today', value: '1,234', change: '+18%', icon: MessageSquare, color: 'text-orange-600 bg-orange-50' },
]

const PENDING_APPROVALS = [
  { name: 'TechVeda Solutions', founder: 'Arun Kumar', industry: 'SaaS', region: 'Bengaluru', submitted: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString() },
  { name: 'GreenPulse Energy', founder: 'Meera Jain', industry: 'CleanTech', region: 'Delhi', submitted: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString() },
  { name: 'DataSync Pro', founder: 'Vikram Shah', industry: 'AI/ML', region: 'Mumbai', submitted: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString() },
  { name: 'MediAssist AI', founder: 'Priya Reddy', industry: 'HealthTech', region: 'Hyderabad', submitted: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString() },
  { name: 'FarmLink Connect', founder: 'Suresh Patel', industry: 'AgriTech', region: 'Ahmedabad', submitted: new Date(Date.now() - 20 * 60 * 60 * 1000).toISOString() },
]

const RECENT_ACTIONS = [
  { action: 'Approved startup', target: 'AgroVeda AI', admin: 'Admin', time: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), type: 'approve' },
  { action: 'Suspended user', target: 'spam_user_123', admin: 'Admin', time: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(), type: 'suspend' },
  { action: 'Rejected startup', target: 'FakeCo Ltd.', admin: 'Admin', time: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(), type: 'reject' },
  { action: 'Created community', target: 'Kerala Startups', admin: 'Admin', time: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(), type: 'create' },
]

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Platform Overview</h1>
          <p className="text-slate-500 text-sm mt-1">Startup Connect India — Admin Dashboard</p>
        </div>
        <Badge variant="success" className="gap-1">
          <Activity className="h-3 w-3" /> All Systems Operational
        </Badge>
      </div>

      {/* Platform Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {PLATFORM_STATS.map(stat => (
          <Card key={stat.label}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <div className={`h-9 w-9 rounded-lg flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="h-4 w-4" />
                </div>
                <TrendingUp className="h-4 w-4 text-green-500" />
              </div>
              <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
              <div className="text-xs text-green-600 mt-1">{stat.change}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pending Approvals */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base flex items-center gap-2">
                  Pending Startup Approvals
                  <Badge className="gradient-brand text-white border-0">{PENDING_APPROVALS.length}</Badge>
                </CardTitle>
                <Button variant="outline" size="sm" asChild className="gap-1">
                  <a href="/admin/startups">View all <ArrowUpRight className="h-3 w-3" /></a>
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-3">
                {PENDING_APPROVALS.map((startup, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                    <div className="h-9 w-9 rounded-lg gradient-brand flex items-center justify-center text-white font-bold text-sm shrink-0">
                      {startup.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm truncate">{startup.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {startup.founder} • {startup.industry} • {startup.region}
                      </div>
                      <div className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                        <Clock className="h-2.5 w-2.5" /> Submitted {formatRelativeTime(startup.submitted)}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Button variant="outline" size="sm" className="h-7 w-7 p-0 border-green-200 text-green-600 hover:bg-green-50">
                        <CheckCircle className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm" className="h-7 w-7 p-0 border-red-200 text-red-600 hover:bg-red-50">
                        <XCircle className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Admin Actions */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Recent Actions</CardTitle>
          </CardHeader>
          <CardContent className="pt-0 space-y-3">
            {RECENT_ACTIONS.map((action, i) => (
              <div key={i} className="flex items-start gap-2">
                <div className={`h-6 w-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                  action.type === 'approve' ? 'bg-green-100' :
                  action.type === 'reject' ? 'bg-red-100' :
                  action.type === 'suspend' ? 'bg-yellow-100' : 'bg-blue-100'
                }`}>
                  {action.type === 'approve' ? <CheckCircle className="h-3 w-3 text-green-600" /> :
                   action.type === 'reject' ? <XCircle className="h-3 w-3 text-red-600" /> :
                   action.type === 'suspend' ? <AlertTriangle className="h-3 w-3 text-yellow-600" /> :
                   <Activity className="h-3 w-3 text-blue-600" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-slate-700">
                    <span className="font-medium">{action.action}</span>: {action.target}
                  </p>
                  <p className="text-xs text-muted-foreground">{formatRelativeTime(action.time)}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
