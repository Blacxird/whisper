import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(date))
}

export function formatRelativeTime(date: string | Date): string {
  const now = new Date()
  const then = new Date(date)
  const diff = now.getTime() - then.getTime()
  const seconds = Math.floor(diff / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)

  if (seconds < 60) return 'just now'
  if (minutes < 60) return `${minutes}m ago`
  if (hours < 24) return `${hours}h ago`
  if (days < 7) return `${days}d ago`
  return formatDate(date)
}

export function formatNumber(num: number): string {
  if (num >= 1_00_00_000) return `${(num / 1_00_00_000).toFixed(1)}Cr`
  if (num >= 1_00_000) return `${(num / 1_00_000).toFixed(1)}L`
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`
  return num.toString()
}

export function formatCurrency(amount: number, currency = 'INR'): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount)
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength) + '...'
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export const STAGE_LABELS: Record<string, string> = {
  idea: 'Idea',
  pre_seed: 'Pre-Seed',
  seed: 'Seed',
  series_a: 'Series A',
  series_b: 'Series B',
  series_c: 'Series C',
  growth: 'Growth',
  ipo: 'IPO',
}

export const STAGE_COLORS: Record<string, string> = {
  idea: 'bg-slate-100 text-slate-700',
  pre_seed: 'bg-purple-100 text-purple-700',
  seed: 'bg-blue-100 text-blue-700',
  series_a: 'bg-green-100 text-green-700',
  series_b: 'bg-yellow-100 text-yellow-700',
  series_c: 'bg-orange-100 text-orange-700',
  growth: 'bg-red-100 text-red-700',
  ipo: 'bg-pink-100 text-pink-700',
}

export const ROLE_LABELS: Record<string, string> = {
  founder: 'Founder',
  investor: 'Investor',
  mentor: 'Mentor',
  student: 'Student',
  employee: 'Employee',
  service_provider: 'Service Provider',
  manufacturer: 'Manufacturer',
  admin: 'Admin',
}

export const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Delhi', 'Chandigarh', 'Jammu & Kashmir', 'Ladakh', 'Puducherry',
]

export const INDUSTRIES = [
  'FinTech', 'EdTech', 'HealthTech', 'AgriTech', 'CleanTech', 'E-Commerce',
  'SaaS', 'AI/ML', 'DeepTech', 'Gaming', 'Media & Entertainment',
  'Real Estate', 'Logistics', 'Travel & Tourism', 'Food & Beverage',
  'Fashion & Lifestyle', 'Cybersecurity', 'IoT', 'Blockchain/Web3',
  'Space Tech', 'Government & Civic', 'Social Impact', 'Manufacturing',
]
