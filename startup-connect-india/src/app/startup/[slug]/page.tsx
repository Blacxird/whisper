import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import {
  Globe, MapPin, Calendar, Users, Heart,
  Share2, BookmarkPlus, MessageSquare, ExternalLink,
  Building2, Briefcase, CheckCircle, ArrowUpRight
} from 'lucide-react'
import { TwitterIcon, LinkedinIcon } from '@/components/ui/social-icons'
import { STAGE_LABELS, STAGE_COLORS, cn, formatDate } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Startup Profile',
  description: 'Startup profile on Startup Connect India',
}

// Mock startup data — in production, fetch from Supabase based on slug
const MOCK_STARTUP = {
  id: '1',
  name: 'AgroVeda AI',
  slug: 'agroveda-ai',
  tagline: 'AI-powered crop intelligence for Indian farmers to maximize yields and minimize losses',
  description: `AgroVeda AI is revolutionizing Indian agriculture by combining satellite imagery, computer vision, and machine learning to give farmers actionable insights about their crops.

Our platform analyzes soil health, crop disease patterns, weather data, and market prices to provide hyper-local recommendations to farmers in their native language via a simple WhatsApp interface.

We serve over 45,000 farmers across Maharashtra, Karnataka, and Andhra Pradesh, helping them increase yields by an average of 23% while reducing pesticide use by 35%.`,
  logo_url: null as string | null,
  cover_url: null as string | null,
  website: 'https://agroveda.ai',
  founding_year: 2022,
  stage: 'seed' as const,
  status: 'approved' as const,
  industry: { id: '1', name: 'AgriTech', slug: 'agritech' },
  region: { id: '1', name: 'Pune', slug: 'pune', state: 'Maharashtra', city: 'Pune' },
  team_size: 12,
  funding_amount: 15000000,
  funding_currency: 'INR',
  upvotes_count: 342,
  views_count: 4200,
  is_hiring: true,
  tags: ['AI', 'Agriculture', 'Machine Learning', 'B2B', 'Rural India'],
  social_links: {
    twitter: 'https://twitter.com/agrovedaai',
    linkedin: 'https://linkedin.com/company/agroveda-ai',
    github: 'https://github.com/agroveda',
  },
  created_at: '2022-06-15',
  updated_at: '2024-01-10',
  founder: {
    user: {
      id: '1',
      full_name: 'Kiran Desai',
      username: 'kirandesai',
      avatar_url: null as string | null,
      role: 'founder' as const,
      bio: 'Ex-IIT Bombay, ex-Google. 2nd time founder. Passionate about AgriTech and rural India.',
      location: 'Pune, Maharashtra',
      is_verified: true,
    },
    years_experience: 8,
    expertise: ['AI/ML', 'Product', 'Fundraising'],
  },
}

const TEAM_MEMBERS = [
  { name: 'Kiran Desai', role: 'CEO & Co-founder', avatar: 'KD', bg: 'from-blue-500 to-indigo-600' },
  { name: 'Meera Joshi', role: 'CTO & Co-founder', avatar: 'MJ', bg: 'from-purple-500 to-pink-600' },
  { name: 'Arjun Patel', role: 'Head of Sales', avatar: 'AP', bg: 'from-green-500 to-teal-600' },
  { name: 'Sneha Kulkarni', role: 'Lead ML Engineer', avatar: 'SK', bg: 'from-orange-500 to-red-600' },
]

const UPDATES = [
  {
    date: '2024-01-08',
    title: 'Crossed 45,000 Farmers Milestone',
    content: 'Thrilled to announce that AgroVeda AI now serves over 45,000 farmers across 3 states. Our WhatsApp-first approach is proving highly effective in rural adoption.',
    type: 'achievement',
  },
  {
    date: '2023-11-20',
    title: 'Raised Rs 1.5 Cr Pre-Seed Round',
    content: 'We have closed our Rs 1.5 Cr pre-seed round led by Bharat Ventures with participation from 3 angel investors. The funds will be used to expand to Karnataka and Andhra Pradesh.',
    type: 'announcement',
  },
  {
    date: '2023-09-05',
    title: 'Launched Disease Detection Feature',
    content: 'Our new AI-powered crop disease detection feature achieves 94% accuracy using just a smartphone photo. Available in Hindi, Marathi, Kannada, and Telugu.',
    type: 'update',
  },
]

const JOBS = [
  { title: 'Senior ML Engineer', type: 'Full-time', location: 'Pune / Remote', skills: ['Python', 'TensorFlow', 'Computer Vision'] },
  { title: 'Agricultural Domain Expert', type: 'Full-time', location: 'Pune', skills: ['Agronomy', 'Field Research', 'Hindi/Marathi'] },
  { title: 'Sales Executive (Rural)', type: 'Full-time', location: 'Maharashtra', skills: ['B2B Sales', 'Marathi', 'Agriculture Background'] },
]

export default async function StartupProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  // In production, fetch startup data from Supabase using `slug`
  void slug
  const startup = MOCK_STARTUP
  const founder = startup.founder

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-1">
        {/* Cover & Header */}
        <div className="bg-white border-b">
          {/* Cover */}
          <div className="h-40 sm:h-56 gradient-brand opacity-20 relative overflow-hidden">
            <div className="absolute inset-0 gradient-brand opacity-50" />
          </div>

          <div className="container mx-auto px-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4 -mt-8 sm:-mt-12 pb-6">
              {/* Logo */}
              <div className="relative">
                <Avatar className="h-20 w-20 sm:h-24 sm:w-24 rounded-2xl border-4 border-white shadow-lg">
                  <AvatarImage src={startup.logo_url ?? undefined} />
                  <AvatarFallback className="rounded-2xl gradient-brand text-white text-2xl font-bold">
                    {startup.name.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                {startup.status === 'approved' && (
                  <div className="absolute -bottom-1 -right-1 h-6 w-6 bg-green-500 rounded-full flex items-center justify-center border-2 border-white">
                    <CheckCircle className="h-3 w-3 text-white" />
                  </div>
                )}
              </div>

              <div className="flex-1 sm:pb-2">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{startup.name}</h1>
                  <Badge className={cn('text-xs', STAGE_COLORS[startup.stage])}>
                    {STAGE_LABELS[startup.stage]}
                  </Badge>
                  {startup.is_hiring && <Badge variant="success">Hiring</Badge>}
                </div>
                <p className="text-slate-500 text-sm sm:text-base max-w-2xl">{startup.tagline}</p>
                <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-slate-400">
                  <span className="flex items-center gap-1"><Building2 className="h-3 w-3" />{startup.industry.name}</span>
                  <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{startup.region.city}, {startup.region.state}</span>
                  <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />Founded {startup.founding_year}</span>
                  <span className="flex items-center gap-1"><Users className="h-3 w-3" />{startup.team_size} team members</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 sm:pb-2">
                <Button variant="gradient" size="sm" className="gap-1.5">
                  <Heart className="h-4 w-4" /> {startup.upvotes_count} Upvote
                </Button>
                <Button variant="outline" size="sm">
                  <BookmarkPlus className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm">
                  <Share2 className="h-4 w-4" />
                </Button>
                {startup.website && (
                  <Button variant="outline" size="sm" asChild>
                    <a href={startup.website} target="_blank" rel="noopener noreferrer">
                      <Globe className="h-4 w-4" />
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main */}
            <div className="lg:col-span-2">
              <Tabs defaultValue="overview">
                <TabsList className="mb-6">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="team">Team ({TEAM_MEMBERS.length})</TabsTrigger>
                  <TabsTrigger value="updates">Updates ({UPDATES.length})</TabsTrigger>
                  <TabsTrigger value="jobs">Jobs ({JOBS.length})</TabsTrigger>
                </TabsList>

                <TabsContent value="overview">
                  <Card>
                    <CardContent className="p-6">
                      <h3 className="font-semibold text-slate-900 mb-3">About {startup.name}</h3>
                      <div className="prose prose-sm max-w-none text-slate-600">
                        {startup.description.split('\n\n').map((para, i) => (
                          <p key={i} className="mb-3 leading-relaxed">{para}</p>
                        ))}
                      </div>
                      <Separator className="my-4" />
                      <div className="flex flex-wrap gap-2">
                        {startup.tags.map(tag => (
                          <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="team">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {TEAM_MEMBERS.map(member => (
                      <Card key={member.name}>
                        <CardContent className="p-4 flex items-center gap-3">
                          <div className={`h-11 w-11 rounded-xl bg-gradient-to-br ${member.bg} flex items-center justify-center text-white font-bold shrink-0`}>
                            {member.avatar}
                          </div>
                          <div>
                            <div className="font-medium text-sm">{member.name}</div>
                            <div className="text-xs text-muted-foreground">{member.role}</div>
                          </div>
                          <Button variant="ghost" size="icon" className="ml-auto h-7 w-7">
                            <MessageSquare className="h-3.5 w-3.5" />
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="updates">
                  <div className="space-y-4">
                    {UPDATES.map((update, i) => (
                      <Card key={i}>
                        <CardContent className="p-5">
                          <div className="flex items-start justify-between gap-3 mb-2">
                            <h4 className="font-semibold text-slate-900">{update.title}</h4>
                            <span className="text-xs text-muted-foreground shrink-0">{formatDate(update.date)}</span>
                          </div>
                          <p className="text-sm text-slate-600 leading-relaxed">{update.content}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="jobs">
                  <div className="space-y-4">
                    {JOBS.map((job, i) => (
                      <Card key={i} className="card-hover">
                        <CardContent className="p-5">
                          <div className="flex items-start justify-between gap-3 mb-2">
                            <div>
                              <h4 className="font-semibold text-slate-900">{job.title}</h4>
                              <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                                <span className="flex items-center gap-1"><Briefcase className="h-3 w-3" />{job.type}</span>
                                <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{job.location}</span>
                              </div>
                            </div>
                            <Button variant="gradient" size="sm" className="shrink-0">Apply</Button>
                          </div>
                          <div className="flex flex-wrap gap-1 mt-3">
                            {job.skills.map(skill => (
                              <Badge key={skill} variant="secondary" className="text-xs">{skill}</Badge>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              {/* Stats */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">Quick Stats</CardTitle>
                </CardHeader>
                <CardContent className="pt-0 space-y-3">
                  {[
                    { label: 'Profile Views', value: startup.views_count.toLocaleString() },
                    { label: 'Upvotes', value: startup.upvotes_count.toLocaleString() },
                    { label: 'Founded', value: startup.founding_year.toString() },
                    { label: 'Team Size', value: `${startup.team_size} people` },
                    { label: 'Funding', value: 'Rs 1.5 Cr (Pre-Seed)' },
                  ].map(stat => (
                    <div key={stat.label} className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{stat.label}</span>
                      <span className="font-medium">{stat.value}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Founder */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">Founder</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <Link href={`/founder/${founder.user.username}`}>
                    <div className="flex items-center gap-3 hover:bg-slate-50 -mx-2 px-2 py-1.5 rounded-lg transition-colors">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="gradient-brand text-white font-semibold">
                          {founder.user.full_name.slice(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-sm">{founder.user.full_name}</div>
                        <div className="text-xs text-muted-foreground truncate">{founder.user.bio}</div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-slate-300 shrink-0" />
                    </div>
                  </Link>
                  <Separator className="my-3" />
                  <Button variant="outline" size="sm" className="w-full gap-1.5">
                    <MessageSquare className="h-4 w-4" /> Send Message
                  </Button>
                </CardContent>
              </Card>

              {/* Social Links */}
              {startup.social_links && (
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm">Links</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0 space-y-2">
                    {startup.website && (
                      <a href={startup.website} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-slate-600 hover:text-primary transition-colors">
                        <Globe className="h-4 w-4" /> Website <ExternalLink className="h-3 w-3 ml-auto opacity-50" />
                      </a>
                    )}
                    {startup.social_links.twitter && (
                      <a href={startup.social_links.twitter} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-slate-600 hover:text-primary transition-colors">
                        <TwitterIcon className="h-4 w-4" /> Twitter <ExternalLink className="h-3 w-3 ml-auto opacity-50" />
                      </a>
                    )}
                    {startup.social_links.linkedin && (
                      <a href={startup.social_links.linkedin} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-slate-600 hover:text-primary transition-colors">
                        <LinkedinIcon className="h-4 w-4" /> LinkedIn <ExternalLink className="h-3 w-3 ml-auto opacity-50" />
                      </a>
                    )}
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
