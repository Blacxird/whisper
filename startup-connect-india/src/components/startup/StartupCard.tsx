import React from 'react'
import Link from 'next/link'
import { Building2, MapPin, TrendingUp, Users, ArrowUpRight, Bookmark } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { cn, formatNumber, STAGE_LABELS, STAGE_COLORS, truncate } from '@/lib/utils'
import type { Startup } from '@/types'

interface StartupCardProps {
  startup: Startup
  variant?: 'default' | 'compact' | 'featured'
  className?: string
}

export default function StartupCard({ startup, variant = 'default', className }: StartupCardProps) {
  if (variant === 'compact') {
    return (
      <Link href={`/startup/${startup.slug}`}>
        <Card className={cn('card-hover cursor-pointer', className)}>
          <CardContent className="p-4 flex items-center gap-3">
            <Avatar className="h-10 w-10 rounded-lg shrink-0">
              <AvatarImage src={startup.logo_url} />
              <AvatarFallback className="rounded-lg bg-primary/10 text-primary font-semibold text-sm">
                {startup.name.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-medium text-sm truncate">{startup.name}</span>
                <Badge variant="outline" className={cn('text-xs shrink-0', STAGE_COLORS[startup.stage])}>
                  {STAGE_LABELS[startup.stage]}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground truncate">{startup.tagline}</p>
            </div>
          </CardContent>
        </Card>
      </Link>
    )
  }

  return (
    <Card className={cn('card-hover overflow-hidden group', className)}>
      {/* Cover */}
      {variant === 'featured' && startup.cover_url && (
        <div className="h-32 bg-gradient-to-br from-primary/20 to-purple-100 overflow-hidden">
          <img src={startup.cover_url} alt="" className="w-full h-full object-cover" />
        </div>
      )}
      {variant === 'featured' && !startup.cover_url && (
        <div className="h-32 gradient-brand opacity-10" />
      )}

      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12 rounded-xl border-2 border-white shadow-sm shrink-0">
              <AvatarImage src={startup.logo_url} />
              <AvatarFallback className="rounded-xl gradient-brand text-white font-bold">
                {startup.name.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <Link href={`/startup/${startup.slug}`}>
                <h3 className="font-semibold text-slate-900 hover:text-primary transition-colors truncate">
                  {startup.name}
                </h3>
              </Link>
              <Badge variant="outline" className={cn('text-xs mt-0.5', STAGE_COLORS[startup.stage])}>
                {STAGE_LABELS[startup.stage]}
              </Badge>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
            <Bookmark className="h-4 w-4" />
          </Button>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed mb-4">
          {truncate(startup.tagline, 100)}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {startup.industry && (
            <Badge variant="secondary" className="text-xs gap-1">
              <Building2 className="h-3 w-3" />
              {startup.industry.name}
            </Badge>
          )}
          {startup.region && (
            <Badge variant="outline" className="text-xs gap-1">
              <MapPin className="h-3 w-3" />
              {startup.region.city || startup.region.state}
            </Badge>
          )}
          {startup.is_hiring && (
            <Badge variant="success" className="text-xs">
              Hiring
            </Badge>
          )}
        </div>

        <div className="flex items-center justify-between pt-3 border-t">
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              {formatNumber(startup.upvotes_count)} upvotes
            </span>
            {startup.team_size && (
              <span className="flex items-center gap-1">
                <Users className="h-3 w-3" />
                {startup.team_size} team
              </span>
            )}
          </div>
          <Link href={`/startup/${startup.slug}`}>
            <Button variant="outline" size="sm" className="gap-1 h-7 text-xs">
              View <ArrowUpRight className="h-3 w-3" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
