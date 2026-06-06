import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import StartupCard from '@/components/startup/StartupCard'
import PostCard from '@/components/community/PostCard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import {
  MapPin, Calendar, Briefcase, Globe, Link2,
  MessageSquare, UserPlus, CheckCircle, Star, ExternalLink,
  Rocket, Users, BookOpen,
} from 'lucide-react'
import { formatDate, ROLE_LABELS } from '@/lib/utils'
import type { Startup, Post } from '@/types'

export const metadata: Metadata = {
  title: 'Founder Profile',
  description: 'Founder profile on Startup Connect India',
}

const MOCK_FOUNDER = {
  id: '1',
  user: {
    id: '1',
    full_name: 'Kiran Desai',
    username: 'kirandesai',
    avatar_url: null as string | null,
    role: 'founder' as const,
    bio: `Ex-IIT Bombay, Ex-Google. Building AgroVeda AI to transform Indian agriculture.

I have been in the tech industry for 8 years, previously working on ML infrastructure at Google and building a B2B SaaS company that was acquired in 2020. Currently focused on solving the productivity crisis in Indian farming using AI and satellite technology.

Open to connecting with fellow founders, investors in AgriTech, and anyone passionate about rural India's digital transformation.`,
    location: 'Pune, Maharashtra',
    website: 'https://kirandesai.in',
    linkedin_url: 'https://linkedin.com/in/kirandesai',
    twitter_url: 'https://twitter.com/kirandesai',
    is_verified: true,
    created_at: '2022-05-10',
    updated_at: '2024-01-10',
    email: 'kiran@agroveda.ai',
  },
  years_experience: 8,
  expertise: ['AI/ML', 'Product Management', 'Fundraising', 'AgriTech', 'Rural India', 'B2B Sales'],
  education: 'B.Tech Computer Science, IIT Bombay (2015)',
  achievements: [
    'Forbes 30 Under 30 India 2023',
    'Rs 1.5 Cr Pre-seed raised in 2023',
    'Previous startup acquired (2020)',
    'NASSCOM Emerge50 Winner',
  ],
  open_to_mentor: true,
  open_to_invest: false,
}

const MOCK_STARTUPS: Startup[] = [
  {
    id: '1',
    name: 'AgroVeda AI',
    slug: 'agroveda-ai',
    tagline: 'AI-powered crop intelligence for Indian farmers to maximize yields and minimize losses',
    founding_year: 2022,
    stage: 'seed',
    status: 'approved',
    industry_id: '1',
    industry: { id: '1', name: 'AgriTech', slug: 'agritech' },
    region_id: '1',
    region: { id: '1', name: 'Pune', slug: 'pune', state: 'Maharashtra', city: 'Pune' },
    founder_id: '1',
    team_size: 12,
    upvotes_count: 342,
    views_count: 4200,
    is_hiring: true,
    description: '',
    created_at: '2022-06-01',
    updated_at: '2024-01-01',
  },
]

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
    likes_count: 234,
    comments_count: 45,
    is_pinned: false,
    created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    user_liked: false,
  },
  {
    id: '2',
    content: 'Raising a pre-seed round in India in 2024? Here are 7 things I wish someone had told me before I started the process. Took us 6 months, 80+ investor meetings, and 3 term sheets before we closed. #startups #fundraising #indiafounders',
    type: 'update',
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
    likes_count: 567,
    comments_count: 123,
    is_pinned: false,
    created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    user_liked: true,
  },
]

export default async function FounderProfilePage({
  params,
}: {
  params: Promise<{ username: string }>
}) {
  const { username } = await params
  // In production, fetch founder data from Supabase using `username`
  void username
  const founder = MOCK_FOUNDER
  const user = founder.user

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1">
        {/* Header Banner */}
        <div className="bg-white border-b">
          <div className="h-32 sm:h-40 gradient-brand opacity-10" />
          <div className="container mx-auto px-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4 -mt-10 sm:-mt-12 pb-6">
              <div className="relative">
                <Avatar className="h-20 w-20 sm:h-24 sm:w-24 border-4 border-white shadow-lg">
                  <AvatarImage src={user.avatar_url ?? undefined} />
                  <AvatarFallback className="gradient-brand text-white text-2xl font-bold">
                    {user.full_name.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                {user.is_verified && (
                  <div className="absolute -bottom-1 -right-1 h-6 w-6 bg-blue-500 rounded-full flex items-center justify-center border-2 border-white">
                    <CheckCircle className="h-3 w-3 text-white" />
                  </div>
                )}
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{user.full_name}</h1>
                  <Badge variant="info" className="capitalize">{ROLE_LABELS[user.role]}</Badge>
                  {founder.open_to_mentor && <Badge variant="purple">Open to Mentor</Badge>}
                </div>
                <p className="text-slate-500 text-sm">{user.bio?.split('\n')[0]}</p>
                <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-slate-400">
                  {user.location && (
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />{user.location}
                    </span>
                  )}
                  <span className="flex items-center gap-1">
                    <Briefcase className="h-3 w-3" />{founder.years_experience}+ years exp
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />Joined {formatDate(user.created_at)}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 sm:pb-2">
                <Button variant="gradient" size="sm" className="gap-1.5">
                  <UserPlus className="h-4 w-4" /> Connect
                </Button>
                <Button variant="outline" size="sm" className="gap-1.5">
                  <MessageSquare className="h-4 w-4" /> Message
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Sidebar */}
            <div className="lg:order-2 space-y-4">
              {/* Bio Card */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">About</CardTitle>
                </CardHeader>
                <CardContent className="pt-0 space-y-3">
                  {user.bio?.split('\n\n').map((para, i) => (
                    <p key={i} className="text-sm text-slate-600 leading-relaxed">{para}</p>
                  ))}
                </CardContent>
              </Card>

              {/* Education */}
              {founder.education && (
                <Card>
                  <CardContent className="p-4 flex items-center gap-3">
                    <BookOpen className="h-5 w-5 text-primary shrink-0" />
                    <div>
                      <div className="text-xs text-muted-foreground">Education</div>
                      <div className="text-sm font-medium">{founder.education}</div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Expertise */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">Expertise</CardTitle>
                </CardHeader>
                <CardContent className="pt-0 flex flex-wrap gap-1.5">
                  {founder.expertise.map(skill => (
                    <Badge key={skill} variant="secondary" className="text-xs">{skill}</Badge>
                  ))}
                </CardContent>
              </Card>

              {/* Achievements */}
              {founder.achievements && founder.achievements.length > 0 && (
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm">Achievements</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0 space-y-2">
                    {founder.achievements.map((ach, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <Star className="h-3.5 w-3.5 text-yellow-500 mt-0.5 shrink-0 fill-current" />
                        <span className="text-xs text-slate-600">{ach}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}

              {/* Links */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">Links</CardTitle>
                </CardHeader>
                <CardContent className="pt-0 space-y-2">
                  {user.website && (
                    <a
                      href={user.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-slate-600 hover:text-primary transition-colors"
                    >
                      <Globe className="h-4 w-4" /> Website
                      <ExternalLink className="h-3 w-3 ml-auto opacity-50" />
                    </a>
                  )}
                  {user.twitter_url && (
                    <a
                      href={user.twitter_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-slate-600 hover:text-primary transition-colors"
                    >
                      <Link2 className="h-4 w-4" /> Twitter / X
                      <ExternalLink className="h-3 w-3 ml-auto opacity-50" />
                    </a>
                  )}
                  {user.linkedin_url && (
                    <a
                      href={user.linkedin_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-slate-600 hover:text-primary transition-colors"
                    >
                      <Link2 className="h-4 w-4" /> LinkedIn
                      <ExternalLink className="h-3 w-3 ml-auto opacity-50" />
                    </a>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2 lg:order-1">
              <Tabs defaultValue="startups">
                <TabsList className="mb-6">
                  <TabsTrigger value="startups" className="gap-1.5">
                    <Rocket className="h-3.5 w-3.5" /> Startups
                  </TabsTrigger>
                  <TabsTrigger value="posts" className="gap-1.5">
                    <Users className="h-3.5 w-3.5" /> Posts
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="startups">
                  <div className="space-y-4">
                    {MOCK_STARTUPS.map(startup => (
                      <StartupCard key={startup.id} startup={startup} />
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="posts">
                  <div className="space-y-4">
                    {MOCK_POSTS.map(post => (
                      <PostCard key={post.id} post={post} />
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
