'use client'

import React, { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  CheckCircle, XCircle, Search, Eye, Clock, Globe,
  Building2, MapPin
} from 'lucide-react'
import { formatRelativeTime, STAGE_LABELS, STAGE_COLORS, cn } from '@/lib/utils'

const ALL_STARTUPS = [
  { id: '1', name: 'TechVeda Solutions', founder: 'Arun Kumar', founder_username: 'arunkumar', industry: 'SaaS', region: 'Bengaluru', stage: 'pre_seed', status: 'pending', website: 'https://techveda.io', tagline: 'Enterprise data workflow automation for Indian SMBs', submitted: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString() },
  { id: '2', name: 'GreenPulse Energy', founder: 'Meera Jain', founder_username: 'meerajain', industry: 'CleanTech', region: 'Delhi', stage: 'seed', status: 'pending', website: 'https://greenpulse.in', tagline: 'Rooftop solar financing and management for housing societies', submitted: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString() },
  { id: '3', name: 'DataSync Pro', founder: 'Vikram Shah', founder_username: 'vikramshah', industry: 'AI/ML', region: 'Mumbai', stage: 'pre_seed', status: 'pending', website: 'https://datasync.pro', tagline: 'Real-time data synchronization platform for distributed teams', submitted: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString() },
  { id: '4', name: 'AgroVeda AI', founder: 'Kiran Desai', founder_username: 'kirandesai', industry: 'AgriTech', region: 'Pune', stage: 'seed', status: 'approved', website: 'https://agroveda.ai', tagline: 'AI-powered crop intelligence for Indian farmers', submitted: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString() },
  { id: '5', name: 'SpamCo Services', founder: 'Unknown User', founder_username: 'unknown', industry: 'E-Commerce', region: 'Unknown', stage: 'idea', status: 'rejected', website: '', tagline: 'Get rich quick with our proven system', submitted: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString() },
]

const STATUS_STYLES: Record<string, string> = {
  pending: 'warning',
  approved: 'success',
  rejected: 'destructive',
  suspended: 'secondary',
}

type Startup = typeof ALL_STARTUPS[0]

export default function AdminStartupsPage() {
  const [query, setQuery] = useState('')
  const [startups, setStartups] = useState(ALL_STARTUPS)

  const filtered = startups.filter(s =>
    s.name.toLowerCase().includes(query.toLowerCase()) ||
    s.founder.toLowerCase().includes(query.toLowerCase()) ||
    s.industry.toLowerCase().includes(query.toLowerCase())
  )

  const approve = (id: string) => setStartups(prev => prev.map(s => s.id === id ? { ...s, status: 'approved' } : s))
  const reject = (id: string) => setStartups(prev => prev.map(s => s.id === id ? { ...s, status: 'rejected' } : s))

  const pending = filtered.filter(s => s.status === 'pending')
  const approved = filtered.filter(s => s.status === 'approved')
  const rejected = filtered.filter(s => s.status === 'rejected')

  const StartupRow = ({ startup }: { startup: Startup }) => (
    <div className="flex items-start gap-3 p-4 border-b last:border-0 hover:bg-slate-50 transition-colors">
      <div className="h-10 w-10 rounded-lg gradient-brand flex items-center justify-center text-white font-bold text-sm shrink-0">
        {startup.name.slice(0, 2).toUpperCase()}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-medium text-sm">{startup.name}</span>
          <Badge variant={STATUS_STYLES[startup.status] as 'warning' | 'success' | 'destructive' | 'secondary'} className="text-xs capitalize">{startup.status}</Badge>
          <Badge variant="outline" className={cn('text-xs', STAGE_COLORS[startup.stage])}>{STAGE_LABELS[startup.stage]}</Badge>
        </div>
        <p className="text-xs text-slate-500 truncate mt-0.5">{startup.tagline}</p>
        <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground flex-wrap">
          <span className="flex items-center gap-1"><Building2 className="h-2.5 w-2.5" />{startup.industry}</span>
          <span className="flex items-center gap-1"><MapPin className="h-2.5 w-2.5" />{startup.region}</span>
          <span className="flex items-center gap-1"><Clock className="h-2.5 w-2.5" />{formatRelativeTime(startup.submitted)}</span>
          <span>by {startup.founder}</span>
        </div>
      </div>
      <div className="flex items-center gap-1.5 shrink-0">
        {startup.website && (
          <Button variant="ghost" size="icon" className="h-7 w-7" asChild>
            <a href={startup.website} target="_blank" rel="noopener noreferrer">
              <Globe className="h-3.5 w-3.5" />
            </a>
          </Button>
        )}
        <Button variant="ghost" size="icon" className="h-7 w-7">
          <Eye className="h-3.5 w-3.5" />
        </Button>
        {startup.status === 'pending' && (
          <>
            <Button
              variant="outline" size="sm"
              className="h-7 border-green-200 text-green-700 hover:bg-green-50 gap-1"
              onClick={() => approve(startup.id)}
            >
              <CheckCircle className="h-3.5 w-3.5" /> Approve
            </Button>
            <Button
              variant="outline" size="sm"
              className="h-7 border-red-200 text-red-700 hover:bg-red-50 gap-1"
              onClick={() => reject(startup.id)}
            >
              <XCircle className="h-3.5 w-3.5" /> Reject
            </Button>
          </>
        )}
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Startup Management</h1>
          <p className="text-slate-500 text-sm mt-1">Review, approve, and manage all startup listings</p>
        </div>
        <div className="flex items-center gap-3">
          {pending.length > 0 && (
            <Badge className="gradient-brand text-white border-0">
              {pending.length} pending
            </Badge>
          )}
        </div>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search startups, founders, industries..."
          className="pl-9"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
      </div>

      <Tabs defaultValue="pending">
        <TabsList>
          <TabsTrigger value="pending">
            Pending {pending.length > 0 && <Badge className="ml-1 gradient-brand text-white border-0 h-4 px-1 text-xs">{pending.length}</Badge>}
          </TabsTrigger>
          <TabsTrigger value="approved">Approved ({approved.length})</TabsTrigger>
          <TabsTrigger value="rejected">Rejected ({rejected.length})</TabsTrigger>
          <TabsTrigger value="all">All ({filtered.length})</TabsTrigger>
        </TabsList>

        {(['pending', 'approved', 'rejected'] as const).map(status => (
          <TabsContent key={status} value={status}>
            <Card>
              <CardContent className="p-0">
                {filtered.filter(s => s.status === status).length === 0 ? (
                  <div className="p-8 text-center text-muted-foreground text-sm">
                    No {status} startups found
                  </div>
                ) : (
                  filtered.filter(s => s.status === status).map(s => <StartupRow key={s.id} startup={s} />)
                )}
              </CardContent>
            </Card>
          </TabsContent>
        ))}

        <TabsContent value="all">
          <Card>
            <CardContent className="p-0">
              {filtered.map(s => <StartupRow key={s.id} startup={s} />)}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
