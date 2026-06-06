import React from 'react'
import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import StartupCard from '@/components/startup/StartupCard'
import { Badge } from '@/components/ui/badge'
import { Rocket } from 'lucide-react'
import type { Startup } from '@/types'

export const metadata: Metadata = {
  title: 'Startup Directory — Browse 12,400+ Indian Startups',
  description: 'Discover and explore Indian startups by industry, region, funding stage, and more. Your complete guide to the Indian startup ecosystem.',
}

// Mock data - in production this comes from Supabase
const MOCK_STARTUPS: Startup[] = [
  {
    id: '1', name: 'AgroVeda AI', slug: 'agroveda-ai',
    tagline: 'AI-powered crop intelligence for Indian farmers to maximize yields and minimize losses',
    founding_year: 2022, stage: 'seed', status: 'approved',
    industry_id: '1', industry: { id: '1', name: 'AgriTech', slug: 'agritech' },
    region_id: '1', region: { id: '1', name: 'Pune', slug: 'pune', state: 'Maharashtra', city: 'Pune' },
    founder_id: '1', team_size: 12, upvotes_count: 342, views_count: 4200,
    is_hiring: true, description: 'AgroVeda uses computer vision and satellite data to give farmers actionable insights.', created_at: '2024-01-01', updated_at: '2024-01-01',
  },
  {
    id: '2', name: 'EduStack Pro', slug: 'edustack-pro',
    tagline: 'Personalized learning paths powered by AI for Tier 2 & 3 city students',
    founding_year: 2021, stage: 'series_a', status: 'approved',
    industry_id: '2', industry: { id: '2', name: 'EdTech', slug: 'edtech' },
    region_id: '2', region: { id: '2', name: 'Bangalore', slug: 'bangalore', state: 'Karnataka', city: 'Bengaluru' },
    founder_id: '2', team_size: 45, upvotes_count: 891, views_count: 12000,
    is_hiring: false, description: 'EduStack uses AI to personalize learning for every student.', created_at: '2024-01-01', updated_at: '2024-01-01',
  },
  {
    id: '3', name: 'HealthBridge', slug: 'healthbridge',
    tagline: 'Connecting rural India to specialist doctors via AI-assisted teleconsultation',
    founding_year: 2023, stage: 'pre_seed', status: 'approved',
    industry_id: '3', industry: { id: '3', name: 'HealthTech', slug: 'healthtech' },
    region_id: '3', region: { id: '3', name: 'Delhi', slug: 'delhi', state: 'Delhi' },
    founder_id: '3', team_size: 8, upvotes_count: 127, views_count: 1800,
    is_hiring: true, description: 'HealthBridge connects rural patients to specialist doctors.', created_at: '2024-01-01', updated_at: '2024-01-01',
  },
  {
    id: '4', name: 'CarbonLedger', slug: 'carbonledger',
    tagline: 'Blockchain-powered carbon credit tracking for Indian MSMEs and enterprises',
    founding_year: 2022, stage: 'seed', status: 'approved',
    industry_id: '4', industry: { id: '4', name: 'CleanTech', slug: 'cleantech' },
    region_id: '4', region: { id: '4', name: 'Mumbai', slug: 'mumbai', state: 'Maharashtra', city: 'Mumbai' },
    founder_id: '4', team_size: 20, upvotes_count: 456, views_count: 6700,
    is_hiring: true, description: 'CarbonLedger helps enterprises track and offset their carbon footprint.', created_at: '2024-01-01', updated_at: '2024-01-01',
  },
  {
    id: '5', name: 'LogiFlow', slug: 'logiflow',
    tagline: 'Last-mile delivery optimization for D2C brands across India using ML routing',
    founding_year: 2021, stage: 'series_a', status: 'approved',
    industry_id: '5', industry: { id: '5', name: 'Logistics', slug: 'logistics' },
    region_id: '5', region: { id: '5', name: 'Chennai', slug: 'chennai', state: 'Tamil Nadu', city: 'Chennai' },
    founder_id: '5', team_size: 60, upvotes_count: 723, views_count: 9400,
    is_hiring: false, description: 'LogiFlow optimizes last-mile delivery for D2C brands.', created_at: '2024-01-01', updated_at: '2024-01-01',
  },
  {
    id: '6', name: 'FinSeva', slug: 'finseva',
    tagline: 'Micro-lending and financial inclusion platform for rural women entrepreneurs',
    founding_year: 2020, stage: 'series_b', status: 'approved',
    industry_id: '6', industry: { id: '6', name: 'FinTech', slug: 'fintech' },
    region_id: '6', region: { id: '6', name: 'Hyderabad', slug: 'hyderabad', state: 'Telangana', city: 'Hyderabad' },
    founder_id: '6', team_size: 120, upvotes_count: 1200, views_count: 18000,
    is_hiring: true, description: 'FinSeva brings financial inclusion to rural women entrepreneurs.', created_at: '2024-01-01', updated_at: '2024-01-01',
  },
  {
    id: '7', name: 'SpaceVenture', slug: 'spaceventure',
    tagline: 'Building India\'s first commercial micro-satellite constellation for IoT connectivity',
    founding_year: 2023, stage: 'pre_seed', status: 'approved',
    industry_id: '7', industry: { id: '7', name: 'Space Tech', slug: 'space-tech' },
    region_id: '7', region: { id: '7', name: 'Bangalore', slug: 'bangalore', state: 'Karnataka', city: 'Bengaluru' },
    founder_id: '7', team_size: 15, upvotes_count: 234, views_count: 3400,
    is_hiring: true, description: 'SpaceVenture is building micro-satellites for IoT connectivity.', created_at: '2024-01-01', updated_at: '2024-01-01',
  },
  {
    id: '8', name: 'CyberShield India', slug: 'cybershield-india',
    tagline: 'AI-powered cybersecurity platform protecting Indian SMEs from ransomware attacks',
    founding_year: 2022, stage: 'seed', status: 'approved',
    industry_id: '8', industry: { id: '8', name: 'Cybersecurity', slug: 'cybersecurity' },
    region_id: '8', region: { id: '8', name: 'Noida', slug: 'noida', state: 'Uttar Pradesh', city: 'Noida' },
    founder_id: '8', team_size: 25, upvotes_count: 189, views_count: 2900,
    is_hiring: false, description: 'CyberShield protects Indian SMEs from cyberthreats.', created_at: '2024-01-01', updated_at: '2024-01-01',
  },
  {
    id: '9', name: 'GreenHarvest', slug: 'greenharvest',
    tagline: 'Vertical farming technology enabling year-round fresh produce in urban India',
    founding_year: 2021, stage: 'series_a', status: 'approved',
    industry_id: '9', industry: { id: '9', name: 'AgriTech', slug: 'agritech' },
    region_id: '9', region: { id: '9', name: 'Pune', slug: 'pune', state: 'Maharashtra', city: 'Pune' },
    founder_id: '9', team_size: 38, upvotes_count: 567, views_count: 7800,
    is_hiring: true, description: 'GreenHarvest enables vertical farming for urban India.', created_at: '2024-01-01', updated_at: '2024-01-01',
  },
]

export default function DirectoryPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 bg-slate-50">
        {/* Header */}
        <div className="bg-white border-b">
          <div className="container mx-auto px-4 py-8">
            <div className="flex items-center gap-2 mb-2">
              <Rocket className="h-5 w-5 text-primary" />
              <h1 className="text-2xl font-bold text-slate-900">Startup Directory</h1>
            </div>
            <p className="text-slate-500 mb-4">
              Discover and connect with 12,400+ startups across India
            </p>
            <div className="flex flex-wrap gap-2">
              {['All Stages', 'Seed', 'Series A', 'Series B+', 'Currently Hiring'].map(f => (
                <Badge key={f} variant="secondary" className="cursor-pointer hover:bg-primary/10 hover:text-primary transition-colors px-3 py-1 text-xs">
                  {f}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Directory Grid */}
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-slate-500">
              Showing <strong>9</strong> of <strong>12,400+</strong> startups
            </p>
            <Badge variant="outline">Updated daily</Badge>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {MOCK_STARTUPS.map(startup => (
              <StartupCard key={startup.id} startup={startup} />
            ))}
          </div>

          {/* Load more */}
          <div className="text-center mt-10">
            <button className="px-8 py-3 border rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors">
              Load More Startups
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
