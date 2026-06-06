import React from 'react'
import Link from 'next/link'
import { Users, MessageSquare, ArrowUpRight } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatNumber, cn } from '@/lib/utils'
import type { Community } from '@/types'

interface CommunityCardProps {
  community: Community
  className?: string
}

export default function CommunityCard({ community, className }: CommunityCardProps) {
  return (
    <Card className={cn('card-hover group overflow-hidden', className)}>
      {/* Cover */}
      <div className="h-24 gradient-brand opacity-20 relative">
        {community.cover_url && (
          <img src={community.cover_url} alt="" className="w-full h-full object-cover absolute inset-0 opacity-100" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
      </div>

      <CardContent className="p-4 -mt-6 relative">
        <div className="h-12 w-12 rounded-xl border-2 border-white shadow-md gradient-brand flex items-center justify-center mb-2">
          <span className="text-white font-bold text-lg">{community.name[0]}</span>
        </div>

        <Link href={`/community/${community.slug}`}>
          <h3 className="font-semibold text-slate-900 hover:text-primary transition-colors line-clamp-1">
            {community.name}
          </h3>
        </Link>

        {community.region && (
          <Badge variant="outline" className="text-xs mt-1">{community.region.state}</Badge>
        )}
        {community.industry && (
          <Badge variant="secondary" className="text-xs mt-1 ml-1">{community.industry.name}</Badge>
        )}

        <p className="text-sm text-slate-500 mt-2 line-clamp-2 leading-relaxed">
          {community.description}
        </p>

        <div className="flex items-center justify-between mt-4 pt-3 border-t">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Users className="h-3 w-3" />
              {formatNumber(community.member_count)} members
            </span>
            <span className="flex items-center gap-1">
              <MessageSquare className="h-3 w-3" />
              {formatNumber(community.post_count)} posts
            </span>
          </div>
          <Link href={`/community/${community.slug}`}>
            <Button variant="outline" size="sm" className="h-7 text-xs gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              Join <ArrowUpRight className="h-3 w-3" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
