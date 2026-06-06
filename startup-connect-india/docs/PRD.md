# Product Requirements Document (PRD)
## Startup Connect India

**Version:** 1.0  
**Date:** June 2026  
**Status:** Active Development  
**Stack:** Next.js 16 (App Router) · TypeScript · Supabase · Tailwind CSS v4 · Radix UI · Zustand

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Problem Statement](#2-problem-statement)
3. [Target Users](#3-target-users)
4. [User Stories](#4-user-stories)
5. [Feature Breakdown](#5-feature-breakdown)
6. [Success Metrics / KPIs](#6-success-metrics--kpis)
7. [Technical Constraints](#7-technical-constraints)
8. [Sitemap](#8-sitemap)
9. [User Flow Diagrams](#9-user-flow-diagrams)
10. [Role Structure & Permissions Matrix](#10-role-structure--permissions-matrix)
11. [API Architecture](#11-api-architecture)
12. [Admin CMS Architecture](#12-admin-cms-architecture)

---

## 1. Executive Summary

Startup Connect India is a pan-India startup discovery and networking platform that connects founders, investors, mentors, students, employees, service providers, and manufacturers across India's 350+ city startup ecosystem. The platform solves the critical fragmentation of India's startup community beyond the Bengaluru–Mumbai–Delhi NCR triangle, bringing structured visibility, community, and collaboration tools to Tier 2 and Tier 3 city startups.

**Core Value Propositions:**
- India's most comprehensive searchable startup directory (12,400+ startups across 22+ industries and 20+ regions)
- Verified founder profiles and startup listings with a structured approval workflow
- Regional community hubs that create geographic cohesion within the ecosystem
- Direct messaging and community engagement tools purpose-built for early-stage startups
- Admin CMS with full moderation and analytics capabilities

**Business Model:** Freemium. Basic profiles and discovery are free. Premium features (featured listings, advanced analytics, unlimited messaging, verified badge, job posts) are paid.

---

## 2. Problem Statement

### The Core Problem
India produces 1,000+ new startups per month, yet 70% of them operate in near-total obscurity outside their immediate geography. The current landscape suffers from:

1. **Discovery Fragmentation** — No single source of truth exists for the Indian startup ecosystem. YourStory, Crunchbase, and Tracxn cover only funded, Tier 1 startups. Pre-seed and idea-stage startups in Jaipur, Kochi, Visakhapatnam, or Bhopal have no structured visibility.

2. **Network Inaccessibility** — Angel investors, domain mentors, and co-founder seekers have no reliable channel to discover Tier 2/3 startups. Geographic isolation perpetuates the funding and mentorship gap.

3. **Community Isolation** — Regional startup communities (Kochi, Chandigarh, Coimbatore) lack a digital home. Events, announcements, and opportunities are scattered across WhatsApp groups, LinkedIn posts, and local meetups with no persistent record.

4. **Signal Noise** — LinkedIn and Twitter are not startup-specific. Discovering AgriTech founders in Pune who are open to mentoring requires manual, high-effort searches.

5. **No Structured Workflow** — For founders, there is no consolidated place to manage their public profile, startup listing, job posts, and investor outreach in a single dashboard.

### Why Now
India's startup ecosystem is at an inflection point: 110 unicorns, $140B+ cumulative funding, DPIIT-recognized startup count crossing 1.2 lakh. The moment is right for a India-first, vernacular-ecosystem-aware platform that serves the full pyramid — not just the funded top.

---

## 3. Target Users

### Persona 1: The Early-Stage Founder
**Name:** Arjun Menon, 27  
**Location:** Kochi, Kerala  
**Context:** Co-founder of a B2B SaaS startup in the logistics space, pre-seed, 4-person team. Has a working MVP but no investors or advisors. Struggles to get visibility outside local networks.  
**Goals:** List startup publicly, find angel investors who understand logistics in South India, recruit 2 engineers.  
**Pains:** Invisible on Crunchbase; LinkedIn DMs go unanswered; no structured way to show traction to investors.  
**Key Features Used:** Startup profile creation, directory listing, job posts, direct messaging, community feed.

---

### Persona 2: The Angel Investor / Syndicate Member
**Name:** Kavita Iyer, 44  
**Location:** Mumbai, Maharashtra  
**Context:** Ex-founder turned angel investor with 12 portfolio companies. Focuses on FinTech and SaaS, writes $25K–$150K checks. Wants structured deal flow from Tier 2 cities.  
**Goals:** Discover 10–15 promising pre-seed startups per month outside Bengaluru and Mumbai. Evaluate founder quality, traction, and team.  
**Pains:** Existing platforms only show funded startups. No way to filter by region + stage + industry simultaneously.  
**Key Features Used:** Advanced directory search/filters, startup profile deep-dives, founder profiles, direct messaging, saved bookmarks.

---

### Persona 3: The Domain Mentor
**Name:** Dr. Rajiv Sharma, 52  
**Location:** Delhi NCR  
**Context:** IIT alumnus, 25 years in pharma/biotech, retired CTO. Wants to give back to the ecosystem by mentoring 3–4 health-tech startups per year. Available 4–6 hours/week.  
**Goals:** Be discoverable by founders seeking pharma/biotech expertise. Receive structured mentorship requests.  
**Pains:** LinkedIn is too noisy; no verification that startup founders are serious. Wants to vet founders before engaging.  
**Key Features Used:** Founder profile (open_to_mentor flag), community posts, direct messaging, startup browsing by industry.

---

### Persona 4: The Job-Seeker / Startup Employee
**Name:** Sneha Patel, 24  
**Location:** Ahmedabad, Gujarat  
**Context:** Engineering graduate, 1 year experience, passionate about climate tech and EdTech startups. Wants equity-bearing early-stage roles. Prefers startups where she can wear multiple hats.  
**Goals:** Find early-stage startup jobs offering equity, ideally in Gujarat or remote. Learn about the founding team before applying.  
**Pains:** Naukri and LinkedIn show only corporate jobs. Early-stage startup openings are mostly word-of-mouth.  
**Key Features Used:** Community feed (job post type), startup profiles (is_hiring), job listings, founder profiles.

---

### Persona 5: The Student / Aspiring Entrepreneur
**Name:** Mohammed Faizal, 21  
**Location:** Coimbatore, Tamil Nadu  
**Context:** Final-year engineering student interested in DeepTech. Wants to intern at a startup, understand the ecosystem, and eventually start his own company.  
**Goals:** Learn by observing how startups are built. Find internship opportunities. Connect with founders as informal mentors.  
**Pains:** No visibility into what startups exist in his city. Intimidated by big-city startup events.  
**Key Features Used:** Regional community pages, community feed, startup directory filtered by city, events section.

---

### Persona 6: The Service Provider
**Name:** Priya Bhatia, 35  
**Location:** Pune, Maharashtra  
**Context:** Founder of a legal/compliance firm specializing in startup incorporation, ESOP structuring, and fundraising documentation.  
**Goals:** Build visibility as a trusted service provider in the startup ecosystem. Generate qualified B2B leads from early-stage founders.  
**Pains:** Client acquisition is entirely referral-based. No structured channel to reach new founders who need legal services.  
**Key Features Used:** User profile (service_provider role), community posts, event sponsorship, direct messages from founders.

---

### Persona 7: The Corporate Innovation / CVC Scout
**Name:** Aditya Rao, 39  
**Location:** Hyderabad, Telangana  
**Context:** Works at the innovation arm of a large manufacturing conglomerate. Scouting for DeepTech, IoT, and Manufacturing startups for potential partnership or strategic investment.  
**Goals:** Systematic discovery of B2B-focused early-stage startups in deep-tech sectors. Wants to filter by technology stack, region, and funding stage.  
**Pains:** No dedicated B2B-to-startup discovery tool that covers India's full geographic spread.  
**Key Features Used:** Advanced filters (industry=DeepTech/IoT/Manufacturing, stage=seed/series_a), startup profiles, pitch deck requests, messaging.

---

### Persona 8: The Platform Admin / Community Moderator
**Name:** Shreya Kapoor, 29  
**Location:** Bengaluru, Karnataka  
**Context:** Full-time team member managing the Startup Connect India platform. Responsible for startup approvals, community moderation, user management, and platform health.  
**Goals:** Review and approve/reject startup submissions efficiently. Moderate community content. Monitor platform analytics. Manage regional communities.  
**Pains:** Without a CMS, moderation requires direct DB access. Needs a clean workflow to manage the approval queue.  
**Key Features Used:** Admin dashboard, startup approval screen, user management, analytics dashboard, audit logs.

---

## 4. User Stories

### Authentication & Onboarding
1. **US-001** — As a new visitor, I want to register with email/password and choose my role (founder, investor, mentor, student, etc.) so that my experience is personalized from the start.
2. **US-002** — As a registered user, I want to complete a multi-step profile wizard (basic info → role-specific details → social links) so that my profile is complete before I engage with the platform.
3. **US-003** — As a returning user, I want to log in with Google OAuth or email/password so that I can access my account quickly.
4. **US-004** — As a founder, I want to be prompted to create my startup listing immediately after completing my profile so that I reduce time-to-visibility.

### Startup Discovery
5. **US-005** — As an investor, I want to filter the startup directory by industry, region, stage, and hiring status simultaneously so that I can find relevant deal flow in under 30 seconds.
6. **US-006** — As any user, I want to full-text search startup names, taglines, and descriptions so that I can find specific startups I've heard about.
7. **US-007** — As an investor, I want to sort startups by "Most Upvoted", "Trending this week", or "Newest" so that I can see what the community is excited about.
8. **US-008** — As a job seeker, I want to see a "Hiring" badge on startup cards in the directory so that I can immediately identify active opportunities.

### Startup Profiles
9. **US-009** — As a founder, I want to create a rich startup profile with logo, cover image, description, founding year, stage, team size, funding details, social links, tags, and pitch deck so that investors and partners can evaluate us properly.
10. **US-010** — As a founder, I want my startup to enter a "pending" state after submission and receive email notification when it is approved or rejected by admin so that I know the status.
11. **US-011** — As any user, I want to upvote a startup so that I can signal quality to the community and help others discover it.
12. **US-012** — As a founder, I want to see view counts and upvotes on my startup profile so that I can measure organic reach.

### Founder Profiles
13. **US-013** — As a founder, I want a public profile page at `/founder/[username]` showing my expertise, experience, achievements, and linked startups so that investors and collaborators can find and evaluate me.
14. **US-014** — As a mentor, I want to toggle "Open to Mentor" on my profile so that founders can identify me as accessible for mentorship conversations.

### Community
15. **US-015** — As any authenticated user, I want to post updates, questions, announcements, achievements, or job openings in the community feed so that I can engage with the ecosystem.
16. **US-016** — As a community member, I want to like, comment, and reply to posts so that conversations can happen in context.
17. **US-017** — As a regional user, I want to join and post in my city's regional community (e.g., "Kochi Startup Community") so that I can engage with geographically relevant peers.
18. **US-018** — As a community moderator, I want to pin important posts and delete violating content so that the community stays relevant and safe.

### Messaging
19. **US-019** — As any user, I want to send direct messages to other users so that I can have private conversations without leaving the platform.
20. **US-020** — As a message recipient, I want to receive in-app and email notifications for new messages so that I never miss an important outreach.

### Dashboard & Profile Management
21. **US-021** — As a founder, I want a personal dashboard showing my startup's analytics (views, upvotes, connection requests), recent activity, and pending actions so that I can manage my presence in one place.
22. **US-022** — As any user, I want to edit my profile (avatar, bio, location, links, role-specific fields) without going through onboarding again so that keeping my profile current is frictionless.

### Notifications
23. **US-023** — As any user, I want to receive notifications for likes, comments, follows, mentions, startup approval/rejection, and new messages so that I stay informed about activity on my content.
24. **US-024** — As a user, I want to mark notifications as read individually or all-at-once so that I can manage my notification inbox efficiently.

### Admin / CMS
25. **US-025** — As an admin, I want a queue of pending startup submissions with the ability to approve or reject with a reason so that the directory maintains quality.
26. **US-026** — As an admin, I want to view platform-wide analytics (total users, startups, communities, daily signups, weekly startup submissions) so that I can monitor platform health.

---

## 5. Feature Breakdown

### MVP Features (v1.0)

#### Auth & User Management
- Email/password registration and login via Supabase Auth
- Google OAuth social login
- Multi-step registration wizard (3 steps)
- Role selection at signup (8 roles)
- Public user profile at `/founder/[username]`
- Profile editing (avatar, bio, social links)
- Row Level Security enforced at DB layer

#### Startup Directory
- Paginated startup grid with card view
- Full-text search (PostgreSQL GIN index on name, tagline, description)
- Filter by industry, region, stage, hiring status
- Sort by newest, most upvoted, trending
- Startup creation form (full field set matching DB schema)
- Startup profile page at `/startup/[slug]`
- Upvoting (toggle like) with counter update via DB trigger
- View count increment on profile page visit
- Startup status workflow: pending → approved / rejected / suspended

#### Community
- Global community feed with post types: update, question, announcement, achievement, job
- Like and comment on posts
- Nested comment replies (1 level)
- Regional community pages (city-based)
- Community join/leave
- Post pinning (moderator/admin)

#### Messaging
- 1:1 direct messaging
- Conversation list sidebar
- Real-time message delivery (Supabase Realtime)
- Unread message count badge in navbar

#### Notifications
- In-app notification bell with unread count
- Notification types: like, comment, follow, mention, startup_approved, startup_rejected, message, job
- Mark as read / mark all as read
- Notification persistence (DB-backed)

#### Dashboard
- Personal stats (startup views, upvotes, connection count)
- Startup status indicator
- Recent notifications panel
- Quick links to edit profile / manage startup

#### Admin CMS
- Protected `/admin/*` route group (role='admin' required)
- Startup approval queue (pending startups list)
- Approve / Reject with reason
- User management table
- Basic platform analytics dashboard
- Admin audit log

#### Infrastructure
- Supabase PostgreSQL with RLS
- Supabase Storage (avatars, logos, covers, pitch-decks, post-media, community-covers)
- Next.js App Router with server components
- Middleware-based route protection
- Tailwind CSS v4 + Radix UI component primitives
- Zustand for client-side state

---

### Post-MVP Features (v1.1 – v2.0)

#### v1.1 — Engagement & Discovery
- Saved/bookmarked startups list
- Follow users (follower/following graph already in DB)
- "For You" personalized feed based on role and industry
- Startup comparison tool (side-by-side 2-3 startups)
- Trending tags cloud on community feed
- @mention support in posts and comments
- Email digest (daily/weekly activity summary)
- Push notifications (Web Push API)

#### v1.2 — Events & Jobs
- Full events module (create, RSVP, attendee management)
- Events calendar view
- Job board with detailed job listings at `/jobs/[id]`
- Job application tracking for founders
- "Jobs at Startups I Follow" filter

#### v1.3 — Premium / Monetization
- Featured startup placement in directory (paid boost)
- Verified badge purchase flow
- Premium profile analytics (demographic breakdown of profile visitors)
- Investor dashboard with portfolio tracking
- Startup pitch request workflow (structured intro + NDA)

#### v2.0 — Ecosystem Intelligence
- Funding round announcements and tracker
- Co-founder matching algorithm
- Mentor matching (expertise ↔ founder needs)
- Startup cohorts / accelerator program management
- API access tier (for ecosystem partners, accelerators)
- Multilingual support (Hindi, Tamil, Telugu, Kannada, Malayalam)
- Mobile apps (React Native)

---

## 6. Success Metrics / KPIs

### Acquisition
| Metric | 3-Month Target | 6-Month Target | 12-Month Target |
|---|---|---|---|
| Registered Users | 5,000 | 20,000 | 80,000 |
| Startups Listed | 1,500 | 5,000 | 15,000 |
| Approval Rate (startups) | >80% | >80% | >80% |
| Signup → Profile Complete Rate | >60% | >65% | >70% |

### Engagement
| Metric | Target |
|---|---|
| DAU/MAU Ratio | >20% (healthy community benchmark) |
| Avg. sessions per user per week | >3 |
| Community posts per day (at 20K users) | >500 |
| Messages sent per day (at 20K users) | >2,000 |
| Upvotes per startup per week (median) | >5 |

### Quality
| Metric | Target |
|---|---|
| Startup approval queue SLA | <48 hours |
| Reported posts resolved within | <24 hours |
| Profile completeness score (avg.) | >75% |
| Founder verification rate | >40% |

### Business
| Metric | 12-Month Target |
|---|---|
| Premium conversion rate | >3% of active users |
| Featured listing revenue | ₹5L MRR |
| Churn (monthly, premium) | <5% |
| NPS score | >40 |

---

## 7. Technical Constraints

### Stack Constraints
- **Next.js 16 App Router** — Server Components are the default. Client Components are opt-in via `'use client'`. All data fetching that touches Supabase from a server context must use the server-side Supabase client (`@/lib/supabase/server`).
- **Supabase** — All auth, database, storage, and realtime runs through Supabase. No custom backend server is in scope for MVP.
- **TypeScript strict mode** — All code is fully typed. No `any` unless explicitly justified.
- **Tailwind CSS v4** — Uses `@import "tailwindcss"` syntax (NOT `@tailwind` directives). Config tokens via CSS variables. Breaking changes from v3 are in effect.
- **Radix UI primitives** — All interactive components (Dialog, DropdownMenu, Tabs, Select, etc.) must be built on Radix primitives for accessibility compliance.

### Performance Constraints
- Core Web Vitals targets: LCP < 2.5s, CLS < 0.1, INP < 200ms on 4G mobile
- Initial bundle < 200KB gzipped for above-the-fold
- Startup directory page must support 50+ items without layout shift (skeleton loaders required during SSR hydration)
- Images must use Next.js `<Image>` with proper `sizes` and WebP format via Supabase Storage CDN

### Database Constraints
- All tables have RLS enabled. No query should bypass RLS without explicit SECURITY DEFINER function justification.
- Full-text search uses PostgreSQL GIN indexes (`pg_trgm`, `unaccent`). No external search engine (Algolia, Typesense) in MVP.
- UUID primary keys throughout. No integer PKs.
- `updated_at` auto-managed by DB trigger on all mutable tables.

### Security Constraints
- No secrets in client bundle. All Supabase service role key usage is server-only.
- Auth session managed via `@supabase/ssr` cookie-based sessions (no localStorage JWT).
- Admin routes protected at middleware level + RLS double-protection.
- File uploads restricted by MIME type and size at Supabase Storage policy level.
- Rate limiting on auth endpoints enforced by Supabase.

### Accessibility Constraints
- WCAG 2.1 AA minimum compliance required for all public-facing pages.
- All interactive elements must have keyboard navigation support (Radix UI provides this).
- Color contrast ratio minimum 4.5:1 for normal text, 3:1 for large text.
- All images require descriptive `alt` text.

---

## 8. Sitemap

```
/ (Landing Page)
├── /directory (Startup Directory)
│   └── /startup/[slug] (Startup Profile)
├── /founder/[username] (Founder Profile)
├── /community (Global Community Feed)
│   └── /community/[slug] (Regional Community)
├── /regions (Regions Overview)
│   └── /regions/[slug] (Region Page)
├── /events (Events List) [Post-MVP]
│   └── /events/[id] (Event Detail) [Post-MVP]
├── /jobs (Jobs Board) [Post-MVP]
│   └── /jobs/[id] (Job Detail) [Post-MVP]
│
├── /auth
│   ├── /auth/login (Login)
│   ├── /auth/register (Registration Wizard)
│   └── /auth/callback (OAuth Callback)
│
├── /dashboard (User Dashboard) [Protected]
│   └── /dashboard/startup/new (Create Startup) [Protected]
├── /notifications (Notifications) [Protected]
├── /messages (Messaging) [Protected]
│   └── /messages/[conversationId] (Conversation View) [Protected]
├── /profile/edit (Edit Profile) [Protected]
│
└── /admin [Protected — admin role only]
    ├── /admin (Admin Overview)
    ├── /admin/startups (Startup Approval Queue)
    │   └── /admin/startups/[id] (Startup Review Detail)
    ├── /admin/users (User Management)
    │   └── /admin/users/[id] (User Detail)
    ├── /admin/communities (Community Management)
    └── /admin/analytics (Analytics Dashboard)
```

---

## 9. User Flow Diagrams

### Flow 1: New Founder Registration to Startup Listed

```
[Visit Landing Page]
      |
      v
[Click "List Your Startup" CTA]
      |
      v
[/auth/register — Step 1: Basic Info]
  Name, Email, Password, Username
      |
      v
[Step 2: Role & Location]
  Role = Founder
  City/Region selection
      |
      v
[Step 3: Founder Details]
  Expertise tags, Years of experience
  Open to mentor / invest toggles
      |
      v
[Email verification sent]
      |
      v
[Dashboard — "Complete your startup listing" prompt]
      |
      v
[/dashboard/startup/new — Startup Creation Form]
  Step 1: Core Info (name, tagline, description, industry, region)
  Step 2: Stage & Team (stage, founding year, team size, funding)
  Step 3: Media & Links (logo, cover, website, pitch deck, social links)
      |
      v
[Startup submitted with status = 'pending']
      |
      v
[Email: "Your startup is under review"]
      |
   [Admin reviews in /admin/startups]
      |
  [Approve]          [Reject with reason]
      |                     |
      v                     v
[Email: Approved]    [Email: Rejected + reason]
[Startup visible     [Founder can edit & resubmit]
 in directory]
```

---

### Flow 2: Investor Discovery to Connection

```
[Visit /directory]
      |
      v
[Apply filters: Industry=FinTech, Region=Pune, Stage=Pre-Seed]
      |
      v
[Browse paginated results — StartupCard grid]
      |
      v
[Click StartupCard → /startup/[slug]]
      |
      v
[Read full profile: description, team, funding, pitch deck]
      |
      v
[Click founder name → /founder/[username]]
      |
      v
[Review founder expertise, achievements, previous startups]
      |
      v
[Click "Message" CTA]
      |
  [Authenticated?]
  No  |        Yes
      v         v
[/auth/login]  [/messages — New conversation created]
      |              |
      v              v
[Return to    [Type and send message]
 profile]           |
                    v
             [Founder receives notification]
             [Founder replies]
```

---

### Flow 3: Community Post to Notification

```
[Authenticated user visits /community]
      |
      v
[Click "Create Post" button]
      |
      v
[Select post type: Update / Question / Announcement / Achievement / Job]
      |
      v
[Write content, optionally attach media, add tags, select community]
      |
      v
[Submit post → inserted into DB with author_id, type, community_id]
      |
      v
[Post appears in feed (optimistic update)]
      |
      v
[Other users see post in their feed]
      |
      v
[User B likes the post → likes_count incremented by DB trigger]
[User B comments on post → comments_count incremented]
      |
      v
[Post author (User A) receives notifications:
  - type='like': "User B liked your post"
  - type='comment': "User B commented on your post"]
      |
      v
[Bell icon in Navbar shows unread count badge]
      |
      v
[User A visits /notifications → sees notification list]
      |
      v
[Click notification → navigates to post with comment highlighted]
```

---

### Flow 4: Admin Startup Moderation

```
[Admin logs in → role='admin']
      |
      v
[Redirected to /admin or sees Admin link in nav]
      |
      v
[/admin/startups — Approval Queue]
  Shows table of status='pending' startups
      |
      v
[Click startup row → /admin/startups/[id]]
      |
      v
[Full startup profile preview with:
  - All fields visible
  - Founder profile link
  - Website and social links
  - Pitch deck preview]
      |
      v
  [Approve]            [Reject]
      |                   |
      v                   v
[startup.status       [Modal: Enter rejection reason]
 = 'approved']              |
      |                     v
      |              [startup.status = 'rejected'
      |               startup.rejection_reason = text]
      |                     |
      v                     v
[Notification sent    [Notification sent to founder]
 to founder]
[audit_log entry      [audit_log entry created]
 created]
```

---

## 10. Role Structure & Permissions Matrix

### Role Definitions

| Role | Description |
|---|---|
| `founder` | Creates and manages startup listings. Primary platform user. |
| `investor` | Browses startups, messages founders. No startup creation. |
| `mentor` | Sets open_to_mentor flag. Discoverable by founders. |
| `student` | Read-heavy. Community engagement. Job discovery. |
| `employee` | Job discovery, community engagement. Can link to employers. |
| `service_provider` | Promotes services via profile. Community posts as lead-gen. |
| `manufacturer` | Focused on B2B startup partnerships. |
| `admin` | Full platform access. CMS, moderation, user management. |

### Permissions Matrix

| Action | founder | investor | mentor | student | employee | service_provider | manufacturer | admin |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| View approved startups | Y | Y | Y | Y | Y | Y | Y | Y |
| View own pending startup | Y | - | - | - | - | - | - | Y |
| Create startup listing | Y | - | - | - | - | - | - | Y |
| Edit own startup | Y | - | - | - | - | - | - | Y |
| Upvote startup | Y | Y | Y | Y | Y | Y | Y | Y |
| Create community post | Y | Y | Y | Y | Y | Y | Y | Y |
| Delete own post | Y | Y | Y | Y | Y | Y | Y | Y |
| Pin post in community | - | - | - | - | - | - | - | Y |
| Delete any post | - | - | - | - | - | - | - | Y |
| Send direct messages | Y | Y | Y | Y | Y | Y | Y | Y |
| View own notifications | Y | Y | Y | Y | Y | Y | Y | Y |
| View own profile | Y | Y | Y | Y | Y | Y | Y | Y |
| Edit own profile | Y | Y | Y | Y | Y | Y | Y | Y |
| View any user profile | Y | Y | Y | Y | Y | Y | Y | Y |
| Follow users | Y | Y | Y | Y | Y | Y | Y | Y |
| Create events | Y | Y | Y | - | - | Y | Y | Y |
| Post jobs | Y | - | - | - | - | - | - | Y |
| Access /admin/* | - | - | - | - | - | - | - | Y |
| Approve/reject startups | - | - | - | - | - | - | - | Y |
| Manage users | - | - | - | - | - | - | - | Y |
| View audit logs | - | - | - | - | - | - | - | Y |
| View platform analytics | - | - | - | - | - | - | - | Y |

### Row Level Security Summary (Supabase)

All permission enforcement is replicated at the database level via PostgreSQL RLS policies. The application layer permission checks are a UX convenience only — all data access restrictions are enforced by Supabase RLS regardless of how a request reaches the DB.

Key RLS rules:
- `startups`: Public SELECT only for `status = 'approved'` OR `founder_id` matches current user's founder record.
- `messages`: Users can only SELECT messages in conversations they participate in.
- `notifications`: Users see only their own notifications.
- `admin_audit_logs`: Only accessible to users with `role = 'admin'`.

---

## 11. API Architecture

The platform uses Supabase as the sole backend. There is no separate REST API server. All data access patterns follow one of three approaches:

### Approach 1: Server Component Data Fetching (Primary)
Next.js Server Components fetch data directly from Supabase using the server client. This is used for all pages that benefit from SSR (SEO-critical pages: directory, startup profiles, founder profiles, landing page).

```
Server Component
  → import { createServerClient } from '@/lib/supabase/server'
  → const supabase = await createServerClient()
  → const { data } = await supabase.from('startups').select('...')
  → Render with data
```

### Approach 2: Client-Side Data Fetching (Interactive)
Client Components use the Supabase browser client for interactive operations (real-time updates, user actions, form submissions).

```
Client Component
  → import { createBrowserClient } from '@/lib/supabase/client'
  → const supabase = createBrowserClient()
  → Used for: messaging (realtime), post likes, comment submission, notification reads
```

### Approach 3: Next.js Route Handlers (Server Actions / API Routes)
Used for operations that require server-side logic not expressible in a single Supabase query (complex mutations, webhook handling, admin operations).

Route: `/app/api/...`

### Core Data Access Patterns

#### Startup Directory
```
GET /directory (Server Component)
  supabase
    .from('startups')
    .select(`
      id, name, slug, tagline, stage, founding_year,
      views_count, upvotes_count, is_hiring, tags,
      industry:industries(name, slug),
      region:regions(name, slug, state),
      founder:founders(user:users(full_name, avatar_url))
    `)
    .eq('status', 'approved')
    .ilike('name', `%${query}%`)          // full-text search
    .eq('industry_id', industryId)         // filter
    .eq('region_id', regionId)             // filter
    .eq('stage', stage)                    // filter
    .eq('is_hiring', true)                 // filter
    .order('upvotes_count', { ascending: false })   // sort
    .range(offset, offset + limit - 1)    // pagination
```

#### Community Feed
```
GET /community (Server Component + Client polling)
  supabase
    .from('posts')
    .select(`
      id, content, type, likes_count, comments_count,
      is_pinned, created_at, tags, media_urls,
      author:users(id, full_name, username, avatar_url, role),
      startup:startups(name, slug, logo_url),
      community:communities(name, slug)
    `)
    .eq('is_deleted', false)
    .eq('community_id', communityId)       // optional
    .order('is_pinned', { ascending: false })
    .order('created_at', { ascending: false })
    .range(0, 19)
```

#### Realtime Messaging
```
Client Component subscribes to Supabase Realtime channel:
  supabase
    .channel(`conversation:${conversationId}`)
    .on('postgres_changes', {
      event: 'INSERT',
      schema: 'public',
      table: 'messages',
      filter: `conversation_id=eq.${conversationId}`
    }, handleNewMessage)
    .subscribe()
```

#### Admin Startup Approval (Server Action)
```
POST /api/admin/startups/[id]/approve
  → Verify session user has role='admin'
  → UPDATE startups SET status='approved' WHERE id=[id]
  → INSERT INTO admin_audit_logs (admin_id, action, entity_type, entity_id)
  → INSERT INTO notifications (user_id=founder.user_id, type='startup_approved', ...)
  → Return { success: true }
```

### Storage API Patterns

All file uploads go through Supabase Storage. Client-side upload flow:

```
1. User selects file
2. Client validates: MIME type ∈ allowed_types, size < max_size
3. supabase.storage.from('startup-logos').upload(`${startupId}/logo.webp`, file)
4. Get public URL: supabase.storage.from('startup-logos').getPublicUrl(path)
5. Update startup record: UPDATE startups SET logo_url = publicUrl
```

Storage buckets and their access:
| Bucket | Public | Max Size | Allowed MIME |
|---|:---:|---|---|
| `avatars` | Yes | 2MB | image/jpeg, image/png, image/webp |
| `startup-logos` | Yes | 2MB | image/jpeg, image/png, image/webp, image/svg+xml |
| `startup-covers` | Yes | 5MB | image/jpeg, image/png, image/webp |
| `pitch-decks` | No (signed URL) | 25MB | application/pdf |
| `post-media` | Yes | 10MB | image/*, video/mp4 |
| `community-covers` | Yes | 5MB | image/jpeg, image/png, image/webp |

---

## 12. Admin CMS Architecture

### Overview
The Admin CMS lives under the `/admin` route group in Next.js App Router. Access is protected at two levels:
1. **Middleware** (`src/middleware.ts`): Redirects to `/auth/login` if no session.
2. **Layout** (`src/app/admin/layout.tsx`): Checks `user.role === 'admin'` via server-side Supabase call; redirects to `/` if unauthorized.

### CMS Modules

#### Module 1: Startup Approval Queue (`/admin/startups`)
- **Table View**: Shows all `status='pending'` startups sorted by submission date (oldest first = FIFO queue)
- **Columns**: Startup name, Founder, Industry, Region, Stage, Submitted date, Actions (Approve / Reject)
- **Bulk Actions**: Approve all selected, Reject all selected (with shared reason modal)
- **Detail View** (`/admin/startups/[id]`): Full startup preview with all fields, founder profile link, website preview, pitch deck iframe

#### Module 2: User Management (`/admin/users`)
- **Table View**: All users with columns: Name, Email, Role, Verified, Active, Joined date, Actions
- **Filters**: Filter by role, verified status, active status
- **Actions**: Toggle `is_verified`, Toggle `is_active` (soft ban), Change role, View profile
- **User Detail**: Full profile view with linked startups, community posts, audit history

#### Module 3: Community Management (`/admin/communities`)
- Create new regional/industry communities
- Edit community metadata (name, description, moderator)
- Toggle community active status
- View member count and recent post activity

#### Module 4: Analytics Dashboard (`/admin/analytics`)
Data sourced from Supabase aggregate queries:
- **Platform Summary**: Total users by role, total startups by status, total communities
- **Growth Charts**: New signups per day (last 30 days), new startup submissions per week
- **Engagement Metrics**: Posts per day, messages per day, upvotes per day
- **Funnel**: Registrations → Profile complete → Startup submitted → Startup approved
- **Geographic Heatmap** (text table): Startups by region ranked

#### Module 5: Audit Log (`/admin/analytics`)
- All admin actions logged in `admin_audit_logs` table
- Filterable by admin user, action type, entity type, date range
- Non-deletable (append-only at RLS level)

### CMS Data Access
All admin queries bypass standard RLS filters by using the Supabase service role client on the server. The service role key is NEVER exposed to the client bundle. Admin server components and API routes import a separate `createAdminClient()` utility that uses `SUPABASE_SERVICE_ROLE_KEY` from environment variables.

```typescript
// src/lib/supabase/admin.ts (server-only)
import { createClient } from '@supabase/supabase-js'

export function createAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!, // server only
    { auth: { autoRefreshToken: false, persistSession: false } }
  )
}
```
