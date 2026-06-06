import React from 'react'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import StartupCard from '@/components/startup/StartupCard'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import {
  Rocket, Search, Users, MapPin, TrendingUp, Building2,
  ArrowRight, Star, CheckCircle, Globe, Zap, Shield,
  ChevronRight, Sparkles
} from 'lucide-react'
import type { Startup } from '@/types'

const FEATURED_STARTUPS: Startup[] = [
  {
    id: '1', name: 'AgroVeda AI', slug: 'agroveda-ai',
    tagline: 'AI-powered crop intelligence for Indian farmers to maximize yields and minimize losses',
    founding_year: 2022, stage: 'seed', status: 'approved',
    industry_id: 'agritech', industry: { id: '1', name: 'AgriTech', slug: 'agritech' },
    region_id: 'pune', region: { id: '1', name: 'Pune', slug: 'pune', state: 'Maharashtra', city: 'Pune' },
    founder_id: '1', team_size: 12, upvotes_count: 342, views_count: 4200,
    is_hiring: true, description: '', created_at: '2024-01-01', updated_at: '2024-01-01',
  },
  {
    id: '2', name: 'EduStack Pro', slug: 'edustack-pro',
    tagline: 'Personalized learning paths powered by AI for Tier 2 & 3 city students',
    founding_year: 2021, stage: 'series_a', status: 'approved',
    industry_id: 'edtech', industry: { id: '2', name: 'EdTech', slug: 'edtech' },
    region_id: 'bangalore', region: { id: '2', name: 'Bangalore', slug: 'bangalore', state: 'Karnataka', city: 'Bengaluru' },
    founder_id: '2', team_size: 45, upvotes_count: 891, views_count: 12000,
    is_hiring: false, description: '', created_at: '2024-01-01', updated_at: '2024-01-01',
  },
  {
    id: '3', name: 'HealthBridge', slug: 'healthbridge',
    tagline: 'Connecting rural India to specialist doctors via AI-assisted teleconsultation',
    founding_year: 2023, stage: 'pre_seed', status: 'approved',
    industry_id: 'healthtech', industry: { id: '3', name: 'HealthTech', slug: 'healthtech' },
    region_id: 'delhi', region: { id: '3', name: 'Delhi', slug: 'delhi', state: 'Delhi' },
    founder_id: '3', team_size: 8, upvotes_count: 127, views_count: 1800,
    is_hiring: true, description: '', created_at: '2024-01-01', updated_at: '2024-01-01',
  },
  {
    id: '4', name: 'CarbonLedger', slug: 'carbonledger',
    tagline: 'Blockchain-powered carbon credit tracking for Indian MSMEs and enterprises',
    founding_year: 2022, stage: 'seed', status: 'approved',
    industry_id: 'cleantech', industry: { id: '4', name: 'CleanTech', slug: 'cleantech' },
    region_id: 'mumbai', region: { id: '4', name: 'Mumbai', slug: 'mumbai', state: 'Maharashtra', city: 'Mumbai' },
    founder_id: '4', team_size: 20, upvotes_count: 456, views_count: 6700,
    is_hiring: true, description: '', created_at: '2024-01-01', updated_at: '2024-01-01',
  },
  {
    id: '5', name: 'LogiFlow', slug: 'logiflow',
    tagline: 'Last-mile delivery optimization for D2C brands across India using ML routing',
    founding_year: 2021, stage: 'series_a', status: 'approved',
    industry_id: 'logistics', industry: { id: '5', name: 'Logistics', slug: 'logistics' },
    region_id: 'chennai', region: { id: '5', name: 'Chennai', slug: 'chennai', state: 'Tamil Nadu', city: 'Chennai' },
    founder_id: '5', team_size: 60, upvotes_count: 723, views_count: 9400,
    is_hiring: false, description: '', created_at: '2024-01-01', updated_at: '2024-01-01',
  },
  {
    id: '6', name: 'FinSeva', slug: 'finseva',
    tagline: 'Micro-lending and financial inclusion platform for rural women entrepreneurs',
    founding_year: 2020, stage: 'series_b', status: 'approved',
    industry_id: 'fintech', industry: { id: '6', name: 'FinTech', slug: 'fintech' },
    region_id: 'hyderabad', region: { id: '6', name: 'Hyderabad', slug: 'hyderabad', state: 'Telangana', city: 'Hyderabad' },
    founder_id: '6', team_size: 120, upvotes_count: 1200, views_count: 18000,
    is_hiring: true, description: '', created_at: '2024-01-01', updated_at: '2024-01-01',
  },
]

const STATS = [
  { label: 'Startups Listed', value: '12,400+', icon: Rocket },
  { label: 'Active Founders', value: '28,000+', icon: Users },
  { label: 'Cities Covered', value: '350+', icon: MapPin },
  { label: 'Industries', value: '22+', icon: Building2 },
]

const HOW_IT_WORKS = [
  { step: '01', title: 'Create Your Profile', desc: 'Sign up as a founder, investor, or ecosystem player and build your presence on India\'s startup map.', icon: Users },
  { step: '02', title: 'List Your Startup', desc: 'Add your startup to the directory with industry, stage, region, and team details for full visibility.', icon: Rocket },
  { step: '03', title: 'Connect & Collaborate', desc: 'Discover co-founders, investors, mentors, and service providers in your region and industry.', icon: Zap },
  { step: '04', title: 'Grow Together', desc: 'Join community discussions, attend events, post opportunities, and build India\'s next unicorn.', icon: TrendingUp },
]

const INDUSTRIES = [
  { name: 'FinTech', count: 1240, color: 'bg-blue-50 text-blue-700 hover:bg-blue-100' },
  { name: 'EdTech', count: 980, color: 'bg-green-50 text-green-700 hover:bg-green-100' },
  { name: 'HealthTech', count: 870, color: 'bg-red-50 text-red-700 hover:bg-red-100' },
  { name: 'AgriTech', count: 640, color: 'bg-yellow-50 text-yellow-700 hover:bg-yellow-100' },
  { name: 'SaaS', count: 2100, color: 'bg-purple-50 text-purple-700 hover:bg-purple-100' },
  { name: 'AI/ML', count: 1560, color: 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100' },
  { name: 'CleanTech', count: 430, color: 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100' },
  { name: 'E-Commerce', count: 1890, color: 'bg-orange-50 text-orange-700 hover:bg-orange-100' },
  { name: 'DeepTech', count: 320, color: 'bg-cyan-50 text-cyan-700 hover:bg-cyan-100' },
  { name: 'Gaming', count: 290, color: 'bg-pink-50 text-pink-700 hover:bg-pink-100' },
  { name: 'Logistics', count: 750, color: 'bg-amber-50 text-amber-700 hover:bg-amber-100' },
  { name: 'Blockchain', count: 380, color: 'bg-violet-50 text-violet-700 hover:bg-violet-100' },
]

const REGIONS = [
  { name: 'Bengaluru', state: 'Karnataka', startups: 3200, badge: 'Silicon Valley of India' },
  { name: 'Mumbai', state: 'Maharashtra', startups: 2800, badge: 'FinTech Hub' },
  { name: 'Delhi NCR', state: 'Delhi', startups: 2400, badge: 'Government & D2C' },
  { name: 'Hyderabad', state: 'Telangana', startups: 1600, badge: 'DeepTech Capital' },
  { name: 'Pune', state: 'Maharashtra', startups: 1200, badge: 'SaaS & EV' },
  { name: 'Chennai', state: 'Tamil Nadu', startups: 980, badge: 'Manufacturing Tech' },
]

const TESTIMONIALS = [
  {
    name: 'Priya Sharma', role: 'Co-founder, AgroVeda AI', avatar: 'PS',
    quote: 'Startup Connect India helped us find our first 3 angel investors and 2 key team members within 2 months of listing.',
  },
  {
    name: 'Rahul Mehta', role: 'Partner, Bharat Ventures', avatar: 'RM',
    quote: 'The best deal flow source for early-stage Indian startups outside Tier 1 cities. We\'ve invested in 5 companies found here.',
  },
  {
    name: 'Anjali Nair', role: 'Founder, EduStack Pro', avatar: 'AN',
    quote: 'The regional community feature connected me with other EdTech founders in Kerala. We now co-host monthly meetups.',
  },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden gradient-hero pt-16 pb-24 px-4">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-primary/5 blur-3xl" />
            <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-purple-500/5 blur-3xl" />
          </div>

          <div className="container mx-auto text-center relative">
            <Badge variant="secondary" className="mb-6 gap-1.5 text-sm px-4 py-1.5">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              India&apos;s Largest Startup Directory
            </Badge>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 mb-6 max-w-4xl mx-auto leading-tight">
              Discover India&apos;s Next
              <span className="text-gradient"> Unicorns</span>
              <br />Before Everyone Else
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              Connect with 28,000+ founders, discover 12,400+ startups across every industry
              and region, and build the future of India together.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12">
              <Button variant="gradient" size="xl" asChild className="w-full sm:w-auto gap-2">
                <Link href="/directory">
                  <Search className="h-5 w-5" /> Explore Startups
                </Link>
              </Button>
              <Button variant="outline" size="xl" asChild className="w-full sm:w-auto gap-2">
                <Link href="/auth/register">
                  List Your Startup <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-3xl mx-auto">
              {STATS.map(stat => (
                <div key={stat.label} className="glass rounded-xl p-4 text-center">
                  <stat.icon className="h-5 w-5 text-primary mx-auto mb-1" />
                  <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                  <div className="text-xs text-slate-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Startups */}
        <section className="py-16 px-4 bg-white">
          <div className="container mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Trending Startups</h2>
                <p className="text-slate-500 mt-1">Discover the most exciting startups this week</p>
              </div>
              <Button variant="outline" asChild className="hidden sm:flex gap-1">
                <Link href="/directory">View all <ChevronRight className="h-4 w-4" /></Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {FEATURED_STARTUPS.map(startup => (
                <StartupCard key={startup.id} startup={startup} variant="featured" />
              ))}
            </div>

            <div className="text-center mt-8 sm:hidden">
              <Button variant="outline" asChild>
                <Link href="/directory">View all startups <ArrowRight className="h-4 w-4 ml-1" /></Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Industry Categories */}
        <section className="py-16 px-4 bg-slate-50">
          <div className="container mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">Browse by Industry</h2>
              <p className="text-slate-500">Explore startups across 22+ industry verticals</p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {INDUSTRIES.map(ind => (
                <Link key={ind.name} href={`/directory?industry=${encodeURIComponent(ind.name)}`}>
                  <Badge className={`${ind.color} cursor-pointer text-sm px-4 py-2 transition-colors border-0 font-medium`}>
                    {ind.name}
                    <span className="ml-2 opacity-60 text-xs">{ind.count.toLocaleString()}</span>
                  </Badge>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-16 px-4 bg-white">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">How It Works</h2>
              <p className="text-slate-500">Join India&apos;s most active startup community in 4 simple steps</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {HOW_IT_WORKS.map((step, i) => (
                <div key={i} className="text-center relative">
                  <div className="h-14 w-14 gradient-brand rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <step.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-xs font-bold text-primary/40 mb-1">{step.step}</div>
                  <h3 className="font-semibold text-slate-900 mb-2">{step.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{step.desc}</p>
                  {i < 3 && (
                    <div className="hidden lg:block absolute top-7 left-[calc(100%-24px)] w-12 text-slate-200">
                      <ArrowRight className="h-5 w-5" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Regional Hubs */}
        <section className="py-16 px-4 bg-slate-50">
          <div className="container mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Regional Hubs</h2>
                <p className="text-slate-500 mt-1">Explore startup ecosystems across India</p>
              </div>
              <Button variant="outline" asChild className="hidden sm:flex gap-1">
                <Link href="/regions">Explore all regions <ChevronRight className="h-4 w-4" /></Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {REGIONS.map(region => (
                <Link key={region.name} href={`/directory?region=${encodeURIComponent(region.state)}`}>
                  <Card className="card-hover cursor-pointer">
                    <CardContent className="p-5 flex items-center gap-4">
                      <div className="h-12 w-12 gradient-brand rounded-xl flex items-center justify-center shrink-0">
                        <MapPin className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-semibold text-slate-900">{region.name}</h3>
                          <Badge variant="secondary" className="text-xs">{region.badge}</Badge>
                        </div>
                        <p className="text-sm text-slate-500">{region.state} • {region.startups.toLocaleString()}+ startups</p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-slate-300 shrink-0" />
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 px-4 bg-white">
          <div className="container mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">Trusted by the Community</h2>
              <p className="text-slate-500">What founders, investors, and mentors say about us</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {TESTIMONIALS.map((t, i) => (
                <Card key={i} className="border-0 shadow-md bg-slate-50">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(5)].map((_, j) => <Star key={j} className="h-4 w-4 fill-yellow-400 text-yellow-400" />)}
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed mb-4 italic">&ldquo;{t.quote}&rdquo;</p>
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 gradient-brand rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0">
                        {t.avatar}
                      </div>
                      <div>
                        <div className="font-medium text-sm text-slate-900">{t.name}</div>
                        <div className="text-xs text-slate-500">{t.role}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 px-4 bg-slate-50">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <Badge variant="secondary" className="mb-4">Why Startup Connect India?</Badge>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6">
                  Everything Your Startup Ecosystem Needs
                </h2>
                <div className="space-y-4">
                  {[
                    { icon: Globe, title: 'Pan-India Coverage', desc: 'Startups from 350+ cities including Tier 2 & 3 cities, beyond just metro hubs.' },
                    { icon: Shield, title: 'Verified Profiles', desc: 'All startup and founder profiles go through our verification process for trust.' },
                    { icon: Zap, title: 'Real-time Connections', desc: 'Direct messaging, community posts, and live events to accelerate your growth.' },
                    { icon: TrendingUp, title: 'Analytics & Insights', desc: 'Track your profile views, startup visibility, and ecosystem trends.' },
                  ].map((f, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                        <f.icon className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium text-slate-900 mb-0.5">{f.title}</h4>
                        <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="gradient-brand rounded-2xl p-1 shadow-2xl">
                  <div className="bg-white rounded-xl p-6 space-y-3">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-slate-900">Startup Dashboard</h3>
                      <Badge variant="success">Live</Badge>
                    </div>
                    {[
                      { label: 'Profile Views', value: '4,230', trend: '+18%' },
                      { label: 'Connection Requests', value: '34', trend: '+5' },
                      { label: 'Community Reach', value: '12.4K', trend: '+8%' },
                    ].map((m, i) => (
                      <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                        <span className="text-sm text-slate-600">{m.label}</span>
                        <div className="text-right">
                          <span className="font-semibold text-slate-900">{m.value}</span>
                          <span className="text-xs text-green-600 ml-2">{m.trend}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 px-4 gradient-brand text-white">
          <div className="container mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Ready to Join India&apos;s Startup Revolution?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
              Join 28,000+ founders already building the future on Startup Connect India.
              It&apos;s free to get started.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button size="xl" className="bg-white text-primary hover:bg-white/90 w-full sm:w-auto gap-2" asChild>
                <Link href="/auth/register">
                  <Rocket className="h-5 w-5" /> Start for Free
                </Link>
              </Button>
              <Button size="xl" variant="outline" className="border-white text-white hover:bg-white/10 w-full sm:w-auto" asChild>
                <Link href="/directory">Browse Directory</Link>
              </Button>
            </div>
            <div className="flex items-center justify-center gap-4 mt-6 text-white/60 text-sm">
              {['No credit card required', 'Free forever plan', 'Indian ecosystem focused'].map((t, i) => (
                <span key={i} className="flex items-center gap-1">
                  <CheckCircle className="h-3.5 w-3.5 text-white/60" /> {t}
                </span>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
