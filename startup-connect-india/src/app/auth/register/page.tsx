'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  Rocket, Mail, Lock, User, ArrowLeft, ArrowRight,
  Building2, TrendingUp, GraduationCap, Briefcase, Wrench, Factory, Star, Check
} from 'lucide-react'
import { GoogleIcon } from '@/components/ui/social-icons'
import { cn } from '@/lib/utils'

const ROLES = [
  { id: 'founder', label: 'Founder / Co-founder', icon: Rocket, desc: 'I am building a startup', color: 'hover:border-blue-500 hover:bg-blue-50' },
  { id: 'investor', label: 'Investor / VC', icon: TrendingUp, desc: 'I invest in startups', color: 'hover:border-green-500 hover:bg-green-50' },
  { id: 'mentor', label: 'Mentor / Advisor', icon: Star, desc: 'I guide early-stage founders', color: 'hover:border-purple-500 hover:bg-purple-50' },
  { id: 'student', label: 'Student / Aspiring', icon: GraduationCap, desc: 'I am learning about startups', color: 'hover:border-yellow-500 hover:bg-yellow-50' },
  { id: 'employee', label: 'Startup Employee', icon: Briefcase, desc: 'I work at a startup', color: 'hover:border-orange-500 hover:bg-orange-50' },
  { id: 'service_provider', label: 'Service Provider', icon: Wrench, desc: 'I offer services to startups', color: 'hover:border-teal-500 hover:bg-teal-50' },
  { id: 'manufacturer', label: 'Manufacturer', icon: Factory, desc: 'I manufacture products', color: 'hover:border-red-500 hover:bg-red-50' },
  { id: 'entrepreneur', label: 'Entrepreneur', icon: Building2, desc: 'I run a business', color: 'hover:border-indigo-500 hover:bg-indigo-50' },
]

export default function RegisterPage() {
  const [step, setStep] = useState(1)
  const [selectedRole, setSelectedRole] = useState<string>('')
  const [formData, setFormData] = useState({ email: '', password: '', full_name: '', username: '' })

  const steps = [
    { n: 1, label: 'Account' },
    { n: 2, label: 'Role' },
    { n: 3, label: 'Profile' },
  ]

  return (
    <div className="min-h-screen gradient-hero flex flex-col items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-purple-500/5 blur-3xl" />
      </div>

      <div className="w-full max-w-lg relative">
        {/* Logo */}
        <Link href="/" className="flex items-center justify-center gap-2 mb-6">
          <div className="h-10 w-10 rounded-xl gradient-brand flex items-center justify-center shadow-lg">
            <Rocket className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold">
            <span className="text-gradient">Startup</span>
            <span className="text-slate-700"> Connect India</span>
          </span>
        </Link>

        {/* Progress */}
        <div className="flex items-center justify-center gap-2 mb-6">
          {steps.map((s, i) => (
            <React.Fragment key={s.n}>
              <div className="flex items-center gap-1.5">
                <div className={cn(
                  'h-7 w-7 rounded-full flex items-center justify-center text-xs font-semibold transition-colors',
                  step > s.n ? 'gradient-brand text-white' :
                  step === s.n ? 'bg-primary text-white' :
                  'bg-slate-200 text-slate-500'
                )}>
                  {step > s.n ? <Check className="h-3.5 w-3.5" /> : s.n}
                </div>
                <span className={cn('text-xs font-medium', step === s.n ? 'text-slate-900' : 'text-slate-400')}>
                  {s.label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className={cn('h-0.5 w-8 rounded', step > s.n ? 'bg-primary' : 'bg-slate-200')} />
              )}
            </React.Fragment>
          ))}
        </div>

        <Card className="shadow-xl border-0">
          {/* Step 1: Account */}
          {step === 1 && (
            <>
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-2xl">Create your account</CardTitle>
                <CardDescription>Join 28,000+ founders on Startup Connect India</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button variant="outline" className="w-full gap-2" size="lg">
                  <GoogleIcon className="h-4 w-4" />
                  Sign up with Google
                </Button>
                <div className="relative">
                  <Separator />
                  <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-2 text-xs text-muted-foreground">
                    or with email
                  </span>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email" type="email" placeholder="you@startup.com" className="pl-9"
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="password" type="password" placeholder="Min 8 characters" className="pl-9"
                      value={formData.password}
                      onChange={e => setFormData({ ...formData, password: e.target.value })}
                    />
                  </div>
                </div>
                <Button
                  variant="gradient" className="w-full" size="lg"
                  onClick={() => setStep(2)}
                  disabled={!formData.email || formData.password.length < 8}
                >
                  Continue <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
                <p className="text-center text-sm text-muted-foreground">
                  Already have an account?{' '}
                  <Link href="/auth/login" className="text-primary font-medium hover:underline">Sign in</Link>
                </p>
              </CardContent>
            </>
          )}

          {/* Step 2: Role Selection */}
          {step === 2 && (
            <>
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-xl">How do you describe yourself?</CardTitle>
                <CardDescription>This helps us personalize your experience</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {ROLES.map(role => (
                    <button
                      key={role.id}
                      onClick={() => setSelectedRole(role.id)}
                      className={cn(
                        'relative border-2 rounded-xl p-3 text-left transition-all',
                        selectedRole === role.id
                          ? 'border-primary bg-primary/5'
                          : 'border-slate-200 ' + role.color,
                      )}
                    >
                      {selectedRole === role.id && (
                        <div className="absolute top-2 right-2 h-5 w-5 gradient-brand rounded-full flex items-center justify-center">
                          <Check className="h-3 w-3 text-white" />
                        </div>
                      )}
                      <role.icon className={cn('h-5 w-5 mb-2', selectedRole === role.id ? 'text-primary' : 'text-slate-500')} />
                      <div className="font-medium text-sm text-slate-900 leading-tight">{role.label}</div>
                      <div className="text-xs text-slate-400 mt-0.5 leading-tight">{role.desc}</div>
                    </button>
                  ))}
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" className="flex-1" onClick={() => setStep(1)}>
                    <ArrowLeft className="h-4 w-4 mr-1" /> Back
                  </Button>
                  <Button
                    variant="gradient" className="flex-1"
                    onClick={() => setStep(3)}
                    disabled={!selectedRole}
                  >
                    Continue <ArrowRight className="h-4 w-4 ml-1" />
                  </Button>
                </div>
              </CardContent>
            </>
          )}

          {/* Step 3: Profile */}
          {step === 3 && (
            <>
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-xl">Set up your profile</CardTitle>
                <CardDescription>Tell the community who you are</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="full_name">Full Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="full_name" placeholder="Your full name" className="pl-9"
                      value={formData.full_name}
                      onChange={e => setFormData({ ...formData, full_name: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="username">Username</Label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">@</span>
                    <Input
                      id="username" placeholder="yourname" className="pl-7"
                      value={formData.username}
                      onChange={e => setFormData({ ...formData, username: e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, '') })}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">startupconnectindia.com/founder/{formData.username || 'yourname'}</p>
                </div>
                <div className="flex gap-3 pt-2">
                  <Button variant="outline" className="flex-1" onClick={() => setStep(2)}>
                    <ArrowLeft className="h-4 w-4 mr-1" /> Back
                  </Button>
                  <Button
                    variant="gradient" className="flex-1"
                    disabled={!formData.full_name || !formData.username}
                  >
                    Create Account <Rocket className="h-4 w-4 ml-1" />
                  </Button>
                </div>
                <p className="text-center text-xs text-muted-foreground">
                  By creating an account, you agree to our{' '}
                  <Link href="/terms" className="hover:underline text-primary">Terms</Link>
                  {' '}and{' '}
                  <Link href="/privacy" className="hover:underline text-primary">Privacy Policy</Link>
                </p>
              </CardContent>
            </>
          )}
        </Card>

        <div className="text-center mt-6">
          <Link href="/" className="text-sm text-muted-foreground hover:text-slate-700 flex items-center justify-center gap-1">
            <ArrowLeft className="h-3 w-3" /> Back to home
          </Link>
        </div>
      </div>
    </div>
  )
}
