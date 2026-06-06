import React from 'react'
import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import PostCard from '@/components/community/PostCard'
import CommunityCard from '@/components/community/CommunityCard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { PenSquare, TrendingUp, Clock, Flame, Hash, Users } from 'lucide-react'
import type { Post, Community } from '@/types'

export const metadata: Metadata = {
  title: 'Community — Startup Connect India',
  description: "Join discussions, share updates, and connect with founders, investors, and mentors in India's startup community.",
}

const MOCK_POSTS: Post[] = [
  {
    id: '1',
    content: 'Just crossed 45,000 farmers on AgroVeda AI! The journey from 100 to 45K users in 18 months has been humbling.\n\nKey lesson: rural India does not lack technology adoption willingness - they lack products designed FOR them, not AT them.',
    type: 'achievement',
    author_id: '1',
    author: {
      id: '1',
      full_name: 'Kiran Desai',
      username: 'kirandesai',
      role: 'founder',
      is_verified: true,
      email: '',
      created_at: '',
      updated_at: '',
    },
    community: {
      id: '1',
      name: 'AgriTech India',
      slug: 'agritech-india',
      description: '',
      member_count: 3400,
      post_count: 890,
      is_active: true,
      moderator_id: '1',
      created_at: '',
    },
    likes_count: 234,
    comments_count: 45,
    is_pinned: false,
    tags: ['agritech', 'growth', 'ruralIndia'],
    created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    user_liked: false,
  },
  {
    id: '2',
    content: 'Raising a pre-seed round in India in 2024? Here are 7 things I wish someone had told me before I started the process.\n\n1. Angel networks matter more than VCs at this stage\n2. SAFE notes are still uncommon - prepare for equity rounds\n3. Warm intros convert 5x better than cold outreach\n4. Pitch deck is the beginning, not the end\n\nFull thread incoming',
    type: 'update',
    author_id: '2',
    author: {
      id: '2',
      full_name: 'Priya Sharma',
      username: 'priyasharma',
      role: 'founder',
      is_verified: true,
      email: '',
      created_at: '',
      updated_at: '',
    },
    likes_count: 567,
    comments_count: 123,
    is_pinned: true,
    tags: ['fundraising', 'preseed', 'founders'],
    created_at: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    user_liked: true,
  },
  {
    id: '3',
    content: 'Looking for a technical co-founder for my HealthTech startup. We are building AI-powered diagnostic tools for rural clinics.\n\nIdeal candidate: strong ML background, experience with medical imaging, and passion for social impact.\n\nWe already have a pilot running with 3 rural clinics in Rajasthan. Founder equity + competitive salary.\n\nDM me or comment below!',
    type: 'question',
    author_id: '3',
    author: {
      id: '3',
      full_name: 'Rahul Mehta',
      username: 'rahulmehta',
      role: 'founder',
      is_verified: false,
      email: '',
      created_at: '',
      updated_at: '',
    },
    likes_count: 89,
    comments_count: 34,
    is_pinned: false,
    tags: ['cofounder', 'healthtech', 'hiring', 'ML'],
    created_at: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    user_liked: false,
  },
]

const MOCK_COMMUNITIES: Community[] = [
  {
    id: '1',
    name: 'Bengaluru Startups',
    slug: 'bengaluru-startups',
    description: 'The hub for all startup activity in Bengaluru and Karnataka ecosystem.',
    region: { id: '1', name: 'Bengaluru', slug: 'bengaluru', state: 'Karnataka', city: 'Bengaluru' },
    member_count: 8400,
    post_count: 2300,
    is_active: true,
    moderator_id: '1',
    created_at: '2022-01-01',
  },
  {
    id: '2',
    name: 'FinTech India',
    slug: 'fintech-india',
    description: "India's largest community for FinTech founders, investors, and enthusiasts.",
    industry: { id: '1', name: 'FinTech', slug: 'fintech' },
    member_count: 12000,
    post_count: 4500,
    is_active: true,
    moderator_id: '2',
    created_at: '2022-01-01',
  },
  {
    id: '3',
    name: 'Deep Tech Founders',
    slug: 'deeptech-founders',
    description: 'Where deep tech, AI/ML, and hard science startups connect and share insights.',
    member_count: 5600,
    post_count: 1800,
    is_active: true,
    moderator_id: '3',
    created_at: '2022-01-01',
  },
]

const TRENDING_TAGS = [
  'fundraising', 'productmarket', 'hiring', 'b2b', 'ruralIndia',
  'AIstartups', 'D2C', 'edtech', 'agritech', 'healthtech',
]

export default function CommunityPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1">
        <div className="bg-white border-b">
          <div className="container mx-auto px-4 py-6">
            <h1 className="text-2xl font-bold text-slate-900 mb-1">Community</h1>
            <p className="text-slate-500 text-sm">Connect with 28,000+ founders, investors, and startup enthusiasts</p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main feed */}
            <div className="lg:col-span-2 space-y-4">
              {/* Create post */}
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <Avatar className="h-9 w-9 shrink-0">
                      <AvatarFallback className="gradient-brand text-white text-sm font-bold">
                        YO
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <Textarea
                        placeholder="Share an update, ask a question, or announce something..."
                        className="resize-none border-0 bg-slate-50 focus-visible:ring-0 text-sm"
                        rows={2}
                      />
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex gap-2">
                          {['Update', 'Question', 'Announcement'].map(type => (
                            <Button
                              key={type}
                              variant="ghost"
                              size="sm"
                              className="h-7 text-xs text-muted-foreground"
                            >
                              {type}
                            </Button>
                          ))}
                        </div>
                        <Button variant="gradient" size="sm" className="gap-1.5">
                          <PenSquare className="h-3.5 w-3.5" /> Post
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Feed tabs */}
              <Tabs defaultValue="trending">
                <TabsList>
                  <TabsTrigger value="trending" className="gap-1">
                    <Flame className="h-3.5 w-3.5" /> Trending
                  </TabsTrigger>
                  <TabsTrigger value="latest" className="gap-1">
                    <Clock className="h-3.5 w-3.5" /> Latest
                  </TabsTrigger>
                  <TabsTrigger value="following" className="gap-1">
                    <Users className="h-3.5 w-3.5" /> Following
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="trending" className="mt-4 space-y-4">
                  {MOCK_POSTS.map(post => (
                    <PostCard key={post.id} post={post} />
                  ))}
                </TabsContent>

                <TabsContent value="latest" className="mt-4 space-y-4">
                  {[...MOCK_POSTS].reverse().map(post => (
                    <PostCard key={post.id} post={post} />
                  ))}
                </TabsContent>

                <TabsContent value="following" className="mt-4">
                  <Card>
                    <CardContent className="p-8 text-center">
                      <Users className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                      <p className="text-sm text-muted-foreground">
                        Follow founders and communities to see their updates here.
                      </p>
                      <Button variant="outline" size="sm" className="mt-3">
                        Explore Community
                      </Button>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              {/* Communities */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">Active Communities</CardTitle>
                </CardHeader>
                <CardContent className="pt-0 space-y-3">
                  {MOCK_COMMUNITIES.map(community => (
                    <CommunityCard key={community.id} community={community} />
                  ))}
                  <Button variant="outline" size="sm" className="w-full" asChild>
                    <a href="/regions">View All Communities</a>
                  </Button>
                </CardContent>
              </Card>

              {/* Trending Tags */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center gap-1.5">
                    <TrendingUp className="h-4 w-4 text-primary" /> Trending Topics
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0 flex flex-wrap gap-1.5">
                  {TRENDING_TAGS.map(tag => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="text-xs cursor-pointer hover:bg-primary/10 hover:text-primary transition-colors gap-0.5"
                    >
                      <Hash className="h-2.5 w-2.5" />{tag}
                    </Badge>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
