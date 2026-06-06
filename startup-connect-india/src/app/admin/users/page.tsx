'use client'

import React, { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Search, MoreHorizontal, Shield, UserX, Eye,
  CheckCircle, Clock, MapPin, Briefcase
} from 'lucide-react'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { formatDate, ROLE_LABELS, cn } from '@/lib/utils'

const MOCK_USERS = [
  { id: '1', full_name: 'Kiran Desai', username: 'kirandesai', email: 'kiran@agroveda.ai', role: 'founder', location: 'Pune', is_verified: true, is_active: true, joined: '2022-05-10', startups: 1 },
  { id: '2', full_name: 'Priya Sharma', username: 'priyasharma', email: 'priya@example.com', role: 'investor', location: 'Mumbai', is_verified: true, is_active: true, joined: '2022-08-15', startups: 0 },
  { id: '3', full_name: 'Rahul Mehta', username: 'rahulmehta', email: 'rahul@example.com', role: 'founder', location: 'Delhi', is_verified: false, is_active: true, joined: '2023-01-20', startups: 2 },
  { id: '4', full_name: 'Anjali Nair', username: 'anjalinair', email: 'anjali@example.com', role: 'mentor', location: 'Bengaluru', is_verified: true, is_active: true, joined: '2023-03-12', startups: 0 },
  { id: '5', full_name: 'Spam Account', username: 'spam123', email: 'spam@fake.com', role: 'founder', location: 'Unknown', is_verified: false, is_active: false, joined: '2024-01-01', startups: 0 },
  { id: '6', full_name: 'Deepak Mishra', username: 'deepakmishra', email: 'deepak@example.com', role: 'employee', location: 'Hyderabad', is_verified: false, is_active: true, joined: '2023-06-08', startups: 0 },
]

export default function AdminUsersPage() {
  const [query, setQuery] = useState('')
  const [users, setUsers] = useState(MOCK_USERS)

  const filtered = users.filter(u =>
    u.full_name.toLowerCase().includes(query.toLowerCase()) ||
    u.username.toLowerCase().includes(query.toLowerCase()) ||
    u.email.toLowerCase().includes(query.toLowerCase())
  )

  const suspend = (id: string) => setUsers(prev => prev.map(u => u.id === id ? { ...u, is_active: false } : u))
  const activate = (id: string) => setUsers(prev => prev.map(u => u.id === id ? { ...u, is_active: true } : u))
  const verify = (id: string) => setUsers(prev => prev.map(u => u.id === id ? { ...u, is_verified: true } : u))

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">User Management</h1>
          <p className="text-slate-500 text-sm mt-1">Manage all registered users on the platform</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <span>{users.filter(u => u.is_active).length} active</span>
          <span>•</span>
          <span>{users.filter(u => !u.is_active).length} suspended</span>
        </div>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search users..."
          className="pl-9"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="grid grid-cols-12 gap-3 px-4 py-2.5 border-b bg-slate-50 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            <div className="col-span-4">User</div>
            <div className="col-span-2">Role</div>
            <div className="col-span-2">Location</div>
            <div className="col-span-2">Joined</div>
            <div className="col-span-1">Status</div>
            <div className="col-span-1"></div>
          </div>

          {filtered.map((user, i) => (
            <div key={user.id} className={cn(
              'grid grid-cols-12 gap-3 px-4 py-3 items-center hover:bg-slate-50 transition-colors',
              i < filtered.length - 1 && 'border-b'
            )}>
              <div className="col-span-4 flex items-center gap-2.5 min-w-0">
                <Avatar className="h-8 w-8 shrink-0">
                  <AvatarFallback className="text-xs gradient-brand text-white font-bold">
                    {user.full_name.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-medium truncate">{user.full_name}</span>
                    {user.is_verified && <CheckCircle className="h-3.5 w-3.5 text-blue-500 shrink-0" />}
                  </div>
                  <div className="text-xs text-muted-foreground truncate">@{user.username}</div>
                </div>
              </div>

              <div className="col-span-2">
                <Badge variant="secondary" className="text-xs capitalize">
                  {ROLE_LABELS[user.role] || user.role}
                </Badge>
              </div>

              <div className="col-span-2 text-xs text-muted-foreground flex items-center gap-1">
                <MapPin className="h-3 w-3 shrink-0" />
                <span className="truncate">{user.location}</span>
              </div>

              <div className="col-span-2 text-xs text-muted-foreground flex items-center gap-1">
                <Clock className="h-3 w-3 shrink-0" />
                {formatDate(user.joined)}
              </div>

              <div className="col-span-1">
                <Badge variant={user.is_active ? 'success' : 'destructive'} className="text-xs">
                  {user.is_active ? 'Active' : 'Suspended'}
                </Badge>
              </div>

              <div className="col-span-1 flex justify-end">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-7 w-7">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel className="text-xs">Actions</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-xs gap-2">
                      <Eye className="h-3.5 w-3.5" /> View Profile
                    </DropdownMenuItem>
                    {!user.is_verified && (
                      <DropdownMenuItem className="text-xs gap-2" onClick={() => verify(user.id)}>
                        <Shield className="h-3.5 w-3.5" /> Verify User
                      </DropdownMenuItem>
                    )}
                    {user.is_active ? (
                      <DropdownMenuItem className="text-xs gap-2 text-red-600" onClick={() => suspend(user.id)}>
                        <UserX className="h-3.5 w-3.5" /> Suspend User
                      </DropdownMenuItem>
                    ) : (
                      <DropdownMenuItem className="text-xs gap-2 text-green-600" onClick={() => activate(user.id)}>
                        <CheckCircle className="h-3.5 w-3.5" /> Reactivate
                      </DropdownMenuItem>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
