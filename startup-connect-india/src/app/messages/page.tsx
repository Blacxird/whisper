'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { Search, Send, MoreHorizontal, ArrowLeft } from 'lucide-react'
import { cn, formatRelativeTime } from '@/lib/utils'

const MOCK_USER = { full_name: 'Kiran Desai', username: 'kirandesai', avatar_url: null, role: 'founder' }

const CONVERSATIONS = [
  {
    id: '1', name: 'Priya Sharma', username: 'priyasharma', avatar: 'PS', role: 'Investor',
    lastMessage: 'Interested in AgroVeda AI. Can we schedule a call?',
    time: new Date(Date.now() - 30 * 60 * 1000).toISOString(), unread: 2,
  },
  {
    id: '2', name: 'Rahul Verma', username: 'rahulverma', avatar: 'RV', role: 'Mentor',
    lastMessage: 'Great progress! Here are some thoughts on your pitch deck.',
    time: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(), unread: 0,
  },
  {
    id: '3', name: 'Anjali Nair', username: 'anjalinair', avatar: 'AN', role: 'Founder',
    lastMessage: 'Would love to collaborate on the AgriTech summit.',
    time: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), unread: 1,
  },
  {
    id: '4', name: 'Bharat Ventures', username: 'bharatventures', avatar: 'BV', role: 'VC Fund',
    lastMessage: 'We have reviewed your profile and are interested.',
    time: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), unread: 0,
  },
  {
    id: '5', name: 'Deepak Mishra', username: 'deepakmishra', avatar: 'DM', role: 'Service Provider',
    lastMessage: 'Here is our proposal for your legal needs.',
    time: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), unread: 0,
  },
]

const MOCK_MESSAGES: Record<string, Array<{ id: string; content: string; fromMe: boolean; time: string }>> = {
  '1': [
    { id: '1', content: 'Hi Kiran! I came across AgroVeda AI on Startup Connect India. Very impressed with your growth metrics!', fromMe: false, time: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString() },
    { id: '2', content: 'Thank you Priya! We\'ve been working hard. What caught your attention specifically?', fromMe: true, time: new Date(Date.now() - 1.5 * 60 * 60 * 1000).toISOString() },
    { id: '3', content: 'The rural distribution model is fascinating. 45K farmers in 18 months is exceptional. Interested in AgroVeda AI. Can we schedule a call?', fromMe: false, time: new Date(Date.now() - 30 * 60 * 1000).toISOString() },
    { id: '4', content: 'Interested in AgroVeda AI. Can we schedule a call?', fromMe: false, time: new Date(Date.now() - 28 * 60 * 1000).toISOString() },
  ],
}

export default function MessagesPage() {
  const [activeConv, setActiveConv] = useState<string | null>('1')
  const [message, setMessage] = useState('')

  const activeConversation = CONVERSATIONS.find(c => c.id === activeConv)
  const messages = activeConv ? MOCK_MESSAGES[activeConv] || [] : []

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar user={MOCK_USER as any} />

      <div className="flex-1 container mx-auto px-4 py-4 max-w-6xl">
        <div className="bg-white rounded-xl border shadow-sm overflow-hidden" style={{ height: 'calc(100vh - 120px)' }}>
          <div className="flex h-full">
            {/* Conversations list */}
            <div className={cn(
              'w-full sm:w-80 border-r flex flex-col',
              activeConv && 'hidden sm:flex'
            )}>
              <div className="p-4 border-b">
                <h2 className="font-semibold text-slate-900 mb-3">Messages</h2>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search conversations..." className="pl-9 h-9" />
                </div>
              </div>
              <div className="flex-1 overflow-y-auto">
                {CONVERSATIONS.map(conv => (
                  <button
                    key={conv.id}
                    onClick={() => setActiveConv(conv.id)}
                    className={cn(
                      'w-full flex items-center gap-3 p-4 hover:bg-slate-50 transition-colors text-left border-b',
                      activeConv === conv.id && 'bg-primary/5 hover:bg-primary/5'
                    )}
                  >
                    <div className="relative shrink-0">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="gradient-brand text-white text-sm font-bold">
                          {conv.avatar}
                        </AvatarFallback>
                      </Avatar>
                      {conv.unread > 0 && (
                        <div className="absolute -top-0.5 -right-0.5 h-4 w-4 gradient-brand rounded-full flex items-center justify-center text-white text-xs font-bold">
                          {conv.unread}
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className={cn('text-sm font-medium', conv.unread > 0 ? 'text-slate-900' : 'text-slate-700')}>
                          {conv.name}
                        </span>
                        <span className="text-xs text-muted-foreground shrink-0">{formatRelativeTime(conv.time)}</span>
                      </div>
                      <div className="text-xs text-muted-foreground truncate">{conv.role}</div>
                      <div className={cn('text-xs truncate mt-0.5', conv.unread > 0 ? 'font-medium text-slate-700' : 'text-muted-foreground')}>
                        {conv.lastMessage}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Chat area */}
            {activeConv && activeConversation ? (
              <div className={cn('flex-1 flex flex-col', !activeConv && 'hidden sm:flex')}>
                {/* Chat header */}
                <div className="p-4 border-b flex items-center gap-3">
                  <Button variant="ghost" size="icon" className="sm:hidden h-8 w-8" onClick={() => setActiveConv(null)}>
                    <ArrowLeft className="h-4 w-4" />
                  </Button>
                  <Avatar className="h-9 w-9">
                    <AvatarFallback className="gradient-brand text-white text-sm font-bold">
                      {activeConversation.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="font-medium text-sm">{activeConversation.name}</div>
                    <div className="text-xs text-muted-foreground">{activeConversation.role}</div>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {messages.map(msg => (
                    <div key={msg.id} className={cn('flex', msg.fromMe ? 'justify-end' : 'justify-start')}>
                      {!msg.fromMe && (
                        <Avatar className="h-7 w-7 mr-2 shrink-0 mt-0.5">
                          <AvatarFallback className="gradient-brand text-white text-xs font-bold">
                            {activeConversation.avatar}
                          </AvatarFallback>
                        </Avatar>
                      )}
                      <div className={cn(
                        'max-w-xs sm:max-w-md rounded-xl px-4 py-2.5 text-sm',
                        msg.fromMe
                          ? 'gradient-brand text-white rounded-tr-sm'
                          : 'bg-slate-100 text-slate-900 rounded-tl-sm'
                      )}>
                        {msg.content}
                        <div className={cn('text-xs mt-1 opacity-60', msg.fromMe ? 'text-right' : '')}>
                          {formatRelativeTime(msg.time)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Input */}
                <div className="p-4 border-t">
                  <div className="flex items-center gap-2">
                    <Input
                      placeholder="Type a message..."
                      value={message}
                      onChange={e => setMessage(e.target.value)}
                      className="flex-1"
                      onKeyDown={e => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault()
                          setMessage('')
                        }
                      }}
                    />
                    <Button variant="gradient" size="icon" disabled={!message.trim()}>
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="hidden sm:flex flex-1 items-center justify-center text-center">
                <div>
                  <div className="h-16 w-16 rounded-full gradient-brand flex items-center justify-center mx-auto mb-4">
                    <Send className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-1">Your Messages</h3>
                  <p className="text-sm text-muted-foreground max-w-xs">
                    Select a conversation to start messaging with founders, investors, and mentors.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
