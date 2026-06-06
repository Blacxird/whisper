'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Heart, MessageSquare, Share2, MoreHorizontal, Bookmark } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { cn, formatRelativeTime } from '@/lib/utils'
import type { Post } from '@/types'

const POST_TYPE_STYLES: Record<string, string> = {
  update: 'bg-blue-50 text-blue-700',
  question: 'bg-yellow-50 text-yellow-700',
  announcement: 'bg-green-50 text-green-700',
  achievement: 'bg-purple-50 text-purple-700',
  job: 'bg-orange-50 text-orange-700',
}

interface PostCardProps {
  post: Post
  onLike?: (postId: string) => void
  className?: string
}

export default function PostCard({ post, onLike, className }: PostCardProps) {
  const [liked, setLiked] = useState(post.user_liked || false)
  const [likesCount, setLikesCount] = useState(post.likes_count)

  const handleLike = () => {
    setLiked(!liked)
    setLikesCount(liked ? likesCount - 1 : likesCount + 1)
    onLike?.(post.id)
  }

  return (
    <Card className={cn('', className)}>
      <CardContent className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <Link href={`/founder/${post.author?.username}`}>
              <Avatar className="h-9 w-9">
                <AvatarImage src={post.author?.avatar_url} />
                <AvatarFallback className="gradient-brand text-white text-sm font-semibold">
                  {post.author?.full_name.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
            </Link>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <Link href={`/founder/${post.author?.username}`}>
                  <span className="font-medium text-sm hover:text-primary transition-colors">
                    {post.author?.full_name}
                  </span>
                </Link>
                <Badge className={cn('text-xs capitalize', POST_TYPE_STYLES[post.type])}>
                  {post.type}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">
                {formatRelativeTime(post.created_at)}
                {post.community && (
                  <> in <Link href={`/community/${post.community.slug}`} className="hover:text-primary">{post.community.name}</Link></>
                )}
              </p>
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-7 w-7">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Copy link</DropdownMenuItem>
              <DropdownMenuItem>Report</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Content */}
        <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap mb-3">
          {post.content}
        </p>

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {post.tags.map(tag => (
              <span key={tag} className="text-xs text-primary hover:underline cursor-pointer">
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center gap-1 pt-3 border-t">
          <Button
            variant="ghost"
            size="sm"
            className={cn('gap-1.5 h-8 text-xs', liked && 'text-red-500')}
            onClick={handleLike}
          >
            <Heart className={cn('h-3.5 w-3.5', liked && 'fill-current')} />
            {likesCount > 0 && likesCount}
            {likesCount === 0 ? 'Like' : ''}
          </Button>
          <Button variant="ghost" size="sm" className="gap-1.5 h-8 text-xs">
            <MessageSquare className="h-3.5 w-3.5" />
            {post.comments_count > 0 ? post.comments_count : ''} Comment
          </Button>
          <Button variant="ghost" size="sm" className="gap-1.5 h-8 text-xs">
            <Share2 className="h-3.5 w-3.5" /> Share
          </Button>
          <Button variant="ghost" size="sm" className="gap-1.5 h-8 text-xs ml-auto">
            <Bookmark className="h-3.5 w-3.5" /> Save
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
