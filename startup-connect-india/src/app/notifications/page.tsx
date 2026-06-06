import React from 'react'
import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Bell, Heart, MessageSquare, UserPlus, Eye, CheckCircle,
  Rocket, Star, Check
} from 'lucide-react'
import { formatRelativeTime, cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Notifications — Startup Connect India',
}

const NOTIFICATIONS = [
  {
    id: '1', type: 'like', read: false,
    title: 'Priya Sharma liked your post',
    body: '"Raising a pre-seed round in India in 2024? Here are 7 things..."',
    avatar: 'PS', time: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    icon: Heart, iconColor: 'text-red-500 bg-red-50',
  },
  {
    id: '2', type: 'connection', read: false,
    title: 'Rahul Verma wants to connect',
    body: 'Senior Investor at Bharat Ventures wants to connect with you',
    avatar: 'RV', time: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    icon: UserPlus, iconColor: 'text-blue-500 bg-blue-50',
  },
  {
    id: '3', type: 'startup_approved', read: false,
    title: 'Your startup has been approved!',
    body: 'AgroVeda AI is now live in the Startup Directory.',
    avatar: 'SC', time: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    icon: CheckCircle, iconColor: 'text-green-500 bg-green-50',
  },
  {
    id: '4', type: 'comment', read: true,
    title: 'Anjali Nair commented on your post',
    body: '"Great insights! We had a similar experience raising in Tier 2 cities..."',
    avatar: 'AN', time: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    icon: MessageSquare, iconColor: 'text-purple-500 bg-purple-50',
  },
  {
    id: '5', type: 'view', read: true,
    title: 'Bharat Ventures viewed your startup',
    body: 'An investor viewed AgroVeda AI profile',
    avatar: 'BV', time: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    icon: Eye, iconColor: 'text-orange-500 bg-orange-50',
  },
  {
    id: '6', type: 'mention', read: true,
    title: 'Deepak Mishra mentioned you in a post',
    body: '"Shoutout to @kirandesai for the fundraising tips that helped us close our round!"',
    avatar: 'DM', time: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    icon: Bell, iconColor: 'text-yellow-500 bg-yellow-50',
  },
]

const MOCK_USER = { full_name: 'Kiran Desai', username: 'kirandesai', avatar_url: null, role: 'founder' }

export default function NotificationsPage() {
  const unreadCount = NOTIFICATIONS.filter(n => !n.read).length

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar user={MOCK_USER as any} />

      <main className="container mx-auto px-4 py-6 max-w-2xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Notifications</h1>
            {unreadCount > 0 && (
              <p className="text-sm text-slate-500 mt-1">{unreadCount} unread notifications</p>
            )}
          </div>
          <Button variant="outline" size="sm" className="gap-1.5">
            <Check className="h-4 w-4" /> Mark all read
          </Button>
        </div>

        <Tabs defaultValue="all">
          <TabsList className="mb-4">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="unread">
              Unread
              {unreadCount > 0 && (
                <Badge className="ml-1.5 h-4 w-4 p-0 text-xs flex items-center justify-center gradient-brand text-white border-0">
                  {unreadCount}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="mentions">Mentions</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <Card>
              <CardContent className="p-0">
                {NOTIFICATIONS.map((notif, i) => (
                  <div key={notif.id}>
                    <div className={cn(
                      'flex items-start gap-3 p-4 hover:bg-slate-50 transition-colors cursor-pointer',
                      !notif.read && 'bg-blue-50/50 hover:bg-blue-50'
                    )}>
                      <div className={cn('h-9 w-9 rounded-full flex items-center justify-center shrink-0 mt-0.5', notif.iconColor)}>
                        <notif.icon className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={cn('text-sm', !notif.read ? 'font-semibold text-slate-900' : 'text-slate-700')}>
                          {notif.title}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{notif.body}</p>
                        <p className="text-xs text-muted-foreground mt-1">{formatRelativeTime(notif.time)}</p>
                      </div>
                      {!notif.read && (
                        <div className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                      )}
                    </div>
                    {i < NOTIFICATIONS.length - 1 && <div className="border-b" />}
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="unread">
            <Card>
              <CardContent className="p-0">
                {NOTIFICATIONS.filter(n => !n.read).map((notif, i, arr) => (
                  <div key={notif.id}>
                    <div className="flex items-start gap-3 p-4 bg-blue-50/50 hover:bg-blue-50 transition-colors cursor-pointer">
                      <div className={cn('h-9 w-9 rounded-full flex items-center justify-center shrink-0 mt-0.5', notif.iconColor)}>
                        <notif.icon className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-slate-900">{notif.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{notif.body}</p>
                        <p className="text-xs text-muted-foreground mt-1">{formatRelativeTime(notif.time)}</p>
                      </div>
                      <div className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />
                    </div>
                    {i < arr.length - 1 && <div className="border-b" />}
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="mentions">
            <Card>
              <CardContent className="p-6 text-center">
                <Bell className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                <p className="text-sm text-muted-foreground">No mention notifications yet.</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
