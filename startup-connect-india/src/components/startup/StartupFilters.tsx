'use client'

import React from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { INDUSTRIES, INDIAN_STATES, STAGE_LABELS } from '@/lib/utils'
import type { SearchFilters } from '@/types'

interface StartupFiltersProps {
  filters: SearchFilters
  onChange: (filters: SearchFilters) => void
}

const stages = Object.entries(STAGE_LABELS)

export default function StartupFilters({ filters, onChange }: StartupFiltersProps) {
  const activeFiltersCount = [filters.industry, filters.region, filters.stage].filter(Boolean).length

  const clear = () => onChange({ query: filters.query, sort: filters.sort })

  return (
    <div className="space-y-4">
      {/* Search bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search startups, founders, industries..."
          className="pl-9 h-11"
          value={filters.query || ''}
          onChange={e => onChange({ ...filters, query: e.target.value })}
        />
      </div>

      {/* Filter row */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-1 text-sm font-medium text-slate-600">
          <SlidersHorizontal className="h-4 w-4" />
          Filters:
        </div>

        <Select value={filters.industry || ''} onValueChange={v => onChange({ ...filters, industry: v || undefined })}>
          <SelectTrigger className="w-[160px] h-8 text-xs">
            <SelectValue placeholder="Industry" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">All Industries</SelectItem>
            {INDUSTRIES.map(ind => (
              <SelectItem key={ind} value={ind}>{ind}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={filters.region || ''} onValueChange={v => onChange({ ...filters, region: v || undefined })}>
          <SelectTrigger className="w-[150px] h-8 text-xs">
            <SelectValue placeholder="Region" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">All Regions</SelectItem>
            {INDIAN_STATES.map(state => (
              <SelectItem key={state} value={state}>{state}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={filters.stage || ''} onValueChange={v => onChange({ ...filters, stage: v as SearchFilters['stage'] || undefined })}>
          <SelectTrigger className="w-[130px] h-8 text-xs">
            <SelectValue placeholder="Stage" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">All Stages</SelectItem>
            {stages.map(([value, label]) => (
              <SelectItem key={value} value={value}>{label}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={filters.sort || 'newest'} onValueChange={v => onChange({ ...filters, sort: v as SearchFilters['sort'] })}>
          <SelectTrigger className="w-[130px] h-8 text-xs">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Newest</SelectItem>
            <SelectItem value="popular">Most Popular</SelectItem>
            <SelectItem value="trending">Trending</SelectItem>
          </SelectContent>
        </Select>

        <Button
          variant="outline"
          size="sm"
          className="h-8 text-xs gap-1"
          onClick={() => onChange({ ...filters, is_hiring: !filters.is_hiring })}
        >
          {filters.is_hiring && <X className="h-3 w-3" />}
          Hiring
        </Button>

        {activeFiltersCount > 0 && (
          <Button variant="ghost" size="sm" className="h-8 text-xs text-muted-foreground" onClick={clear}>
            Clear ({activeFiltersCount})
          </Button>
        )}
      </div>

      {/* Active filter badges */}
      {activeFiltersCount > 0 && (
        <div className="flex flex-wrap gap-2">
          {filters.industry && (
            <Badge variant="secondary" className="gap-1 text-xs">
              {filters.industry}
              <X className="h-3 w-3 cursor-pointer" onClick={() => onChange({ ...filters, industry: undefined })} />
            </Badge>
          )}
          {filters.region && (
            <Badge variant="secondary" className="gap-1 text-xs">
              {filters.region}
              <X className="h-3 w-3 cursor-pointer" onClick={() => onChange({ ...filters, region: undefined })} />
            </Badge>
          )}
          {filters.stage && (
            <Badge variant="secondary" className="gap-1 text-xs">
              {STAGE_LABELS[filters.stage]}
              <X className="h-3 w-3 cursor-pointer" onClick={() => onChange({ ...filters, stage: undefined })} />
            </Badge>
          )}
        </div>
      )}
    </div>
  )
}
