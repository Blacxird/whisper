import React from 'react'
import Link from 'next/link'
import { MapPin, Briefcase, Users, Star, ArrowUpRight } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { cn, ROLE_LABELS, truncate } from '@/lib/utils'
import type { Founder } from '@/types'

interface FounderCardProps {
  founder: Founder
  className?: string
}

export default function FounderCard({ founder, className }: FounderCardProps) {
  const user = founder.user
  if (!user) return null

  return (
    <Card className={cn('card-hover group', className)}>
      <CardContent className="p-5">
        <div className="flex items-start gap-4 mb-4">
          <Link href={`/founder/${user.username}`}>
            <Avatar className="h-14 w-14 border-2 border-white shadow-sm shrink-0">
              <AvatarImage src={user.avatar_url} />
              <AvatarFallback className="gradient-brand text-white font-bold text-lg">
                {user.full_name.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
          </Link>
          <div className="flex-1 min-w-0">
            <Link href={`/founder/${user.username}`}>
              <h3 className="font-semibold text-slate-900 hover:text-primary transition-colors">
                {user.full_name}
              </h3>
            </Link>
            <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
              <Badge variant="info" className="text-xs">
                {ROLE_LABELS[user.role]}
              </Badge>
              {user.is_verified && (
                <Badge variant="success" className="text-xs gap-0.5">
                  <Star className="h-2.5 w-2.5 fill-current" /> Verified
                </Badge>
              )}
            </div>
          </div>
        </div>

        {user.bio && (
          <p className="text-sm text-slate-600 leading-relaxed mb-3">
            {truncate(user.bio, 100)}
          </p>
        )}

        <div className="space-y-1.5 mb-4">
          {user.location && (
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <MapPin className="h-3 w-3" /> {user.location}
            </div>
          )}
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Briefcase className="h-3 w-3" /> {founder.years_experience}+ years experience
          </div>
          {founder.startups && founder.startups.length > 0 && (
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Users className="h-3 w-3" /> {founder.startups.length} startup{founder.startups.length > 1 ? 's' : ''}
            </div>
          )}
        </div>

        {founder.expertise && founder.expertise.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {founder.expertise.slice(0, 3).map(skill => (
              <Badge key={skill} variant="outline" className="text-xs">
                {skill}
              </Badge>
            ))}
          </div>
        )}

        <div className="flex items-center gap-2 pt-3 border-t">
          {founder.open_to_mentor && (
            <Badge variant="purple" className="text-xs">Open to Mentor</Badge>
          )}
          {founder.open_to_invest && (
            <Badge variant="warning" className="text-xs">Open to Invest</Badge>
          )}
          <Link href={`/founder/${user.username}`} className="ml-auto">
            <Button variant="outline" size="sm" className="gap-1 h-7 text-xs opacity-0 group-hover:opacity-100 transition-opacity">
              View <ArrowUpRight className="h-3 w-3" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
