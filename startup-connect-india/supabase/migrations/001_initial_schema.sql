-- ============================================================
-- STARTUP CONNECT INDIA — Supabase Database Schema
-- ============================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";
CREATE EXTENSION IF NOT EXISTS "unaccent";

-- ============================================================
-- ENUMS
-- ============================================================
CREATE TYPE user_role AS ENUM (
  'founder', 'investor', 'mentor', 'student', 'employee',
  'service_provider', 'manufacturer', 'admin'
);

CREATE TYPE startup_stage AS ENUM (
  'idea', 'pre_seed', 'seed', 'series_a', 'series_b', 'series_c', 'growth', 'ipo'
);

CREATE TYPE startup_status AS ENUM ('pending', 'approved', 'rejected', 'suspended');

CREATE TYPE post_type AS ENUM ('update', 'question', 'announcement', 'achievement', 'job');

CREATE TYPE notification_type AS ENUM (
  'like', 'comment', 'follow', 'mention', 'startup_approved',
  'startup_rejected', 'message', 'job'
);

-- ============================================================
-- TABLES
-- ============================================================

-- Users (extends Supabase auth.users)
CREATE TABLE public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  username TEXT UNIQUE NOT NULL,
  avatar_url TEXT,
  role user_role NOT NULL DEFAULT 'founder',
  bio TEXT,
  location TEXT,
  website TEXT,
  linkedin_url TEXT,
  twitter_url TEXT,
  is_verified BOOLEAN NOT NULL DEFAULT false,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT username_format CHECK (username ~ '^[a-z0-9_]{3,30}$')
);

-- Industries
CREATE TABLE public.industries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT UNIQUE NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  icon TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Regions
CREATE TABLE public.regions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  state TEXT NOT NULL,
  city TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Founders (additional profile for founders)
CREATE TABLE public.founders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID UNIQUE NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  expertise TEXT[] NOT NULL DEFAULT '{}',
  years_experience INTEGER NOT NULL DEFAULT 0,
  previous_startups TEXT[] DEFAULT '{}',
  education TEXT,
  achievements TEXT[] DEFAULT '{}',
  open_to_mentor BOOLEAN NOT NULL DEFAULT false,
  open_to_invest BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Startups
CREATE TABLE public.startups (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  tagline TEXT NOT NULL,
  description TEXT NOT NULL,
  logo_url TEXT,
  cover_url TEXT,
  website TEXT,
  founding_year INTEGER NOT NULL,
  stage startup_stage NOT NULL DEFAULT 'idea',
  status startup_status NOT NULL DEFAULT 'pending',
  industry_id UUID REFERENCES public.industries(id) ON DELETE SET NULL,
  region_id UUID REFERENCES public.regions(id) ON DELETE SET NULL,
  founder_id UUID NOT NULL REFERENCES public.founders(id) ON DELETE CASCADE,
  team_size INTEGER,
  funding_amount BIGINT,
  funding_currency TEXT DEFAULT 'INR',
  equity_split TEXT,
  product_demo_url TEXT,
  pitch_deck_url TEXT,
  social_links JSONB DEFAULT '{}',
  tags TEXT[] DEFAULT '{}',
  views_count INTEGER NOT NULL DEFAULT 0,
  upvotes_count INTEGER NOT NULL DEFAULT 0,
  is_hiring BOOLEAN NOT NULL DEFAULT false,
  rejection_reason TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Communities
CREATE TABLE public.communities (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT NOT NULL,
  cover_url TEXT,
  region_id UUID REFERENCES public.regions(id) ON DELETE SET NULL,
  industry_id UUID REFERENCES public.industries(id) ON DELETE SET NULL,
  moderator_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  member_count INTEGER NOT NULL DEFAULT 0,
  post_count INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Community Members
CREATE TABLE public.community_members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  community_id UUID NOT NULL REFERENCES public.communities(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'member',
  joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(community_id, user_id)
);

-- Posts
CREATE TABLE public.posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  content TEXT NOT NULL,
  type post_type NOT NULL DEFAULT 'update',
  author_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  community_id UUID REFERENCES public.communities(id) ON DELETE CASCADE,
  startup_id UUID REFERENCES public.startups(id) ON DELETE CASCADE,
  media_urls TEXT[] DEFAULT '{}',
  tags TEXT[] DEFAULT '{}',
  likes_count INTEGER NOT NULL DEFAULT 0,
  comments_count INTEGER NOT NULL DEFAULT 0,
  is_pinned BOOLEAN NOT NULL DEFAULT false,
  is_deleted BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Comments
CREATE TABLE public.comments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  content TEXT NOT NULL,
  post_id UUID NOT NULL REFERENCES public.posts(id) ON DELETE CASCADE,
  author_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  parent_id UUID REFERENCES public.comments(id) ON DELETE CASCADE,
  likes_count INTEGER NOT NULL DEFAULT 0,
  is_deleted BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Likes
CREATE TABLE public.likes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  post_id UUID REFERENCES public.posts(id) ON DELETE CASCADE,
  comment_id UUID REFERENCES public.comments(id) ON DELETE CASCADE,
  startup_id UUID REFERENCES public.startups(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT likes_target CHECK (
    (post_id IS NOT NULL)::int + (comment_id IS NOT NULL)::int + (startup_id IS NOT NULL)::int = 1
  )
);

CREATE UNIQUE INDEX likes_post_user_unique ON public.likes(user_id, post_id) WHERE post_id IS NOT NULL;
CREATE UNIQUE INDEX likes_comment_user_unique ON public.likes(user_id, comment_id) WHERE comment_id IS NOT NULL;
CREATE UNIQUE INDEX likes_startup_user_unique ON public.likes(user_id, startup_id) WHERE startup_id IS NOT NULL;

-- Conversations
CREATE TABLE public.conversations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Conversation Participants
CREATE TABLE public.conversation_participants (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  conversation_id UUID NOT NULL REFERENCES public.conversations(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  UNIQUE(conversation_id, user_id)
);

-- Messages
CREATE TABLE public.messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  content TEXT NOT NULL,
  sender_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  conversation_id UUID NOT NULL REFERENCES public.conversations(id) ON DELETE CASCADE,
  is_read BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Notifications
CREATE TABLE public.notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  type notification_type NOT NULL,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  data JSONB DEFAULT '{}',
  is_read BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Events
CREATE TABLE public.events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  event_date TIMESTAMPTZ NOT NULL,
  location TEXT NOT NULL,
  is_online BOOLEAN NOT NULL DEFAULT false,
  event_url TEXT,
  cover_url TEXT,
  organizer_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  community_id UUID REFERENCES public.communities(id) ON DELETE SET NULL,
  region_id UUID REFERENCES public.regions(id) ON DELETE SET NULL,
  attendees_count INTEGER NOT NULL DEFAULT 0,
  max_attendees INTEGER,
  is_free BOOLEAN NOT NULL DEFAULT true,
  ticket_price INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Jobs
CREATE TABLE public.jobs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  startup_id UUID NOT NULL REFERENCES public.startups(id) ON DELETE CASCADE,
  location TEXT NOT NULL,
  is_remote BOOLEAN NOT NULL DEFAULT false,
  salary_range TEXT,
  equity TEXT,
  experience_level TEXT NOT NULL DEFAULT 'mid',
  skills TEXT[] NOT NULL DEFAULT '{}',
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Follows
CREATE TABLE public.follows (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  follower_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  following_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(follower_id, following_id),
  CONSTRAINT no_self_follow CHECK (follower_id != following_id)
);

-- Admin Audit Logs
CREATE TABLE public.admin_audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  admin_id UUID NOT NULL REFERENCES public.users(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id UUID NOT NULL,
  details JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- INDEXES
-- ============================================================
CREATE INDEX idx_users_username ON public.users(username);
CREATE INDEX idx_users_role ON public.users(role);
CREATE INDEX idx_startups_status ON public.startups(status);
CREATE INDEX idx_startups_stage ON public.startups(stage);
CREATE INDEX idx_startups_industry ON public.startups(industry_id);
CREATE INDEX idx_startups_region ON public.startups(region_id);
CREATE INDEX idx_startups_founder ON public.startups(founder_id);
CREATE INDEX idx_startups_created ON public.startups(created_at DESC);
CREATE INDEX idx_startups_upvotes ON public.startups(upvotes_count DESC);
CREATE INDEX idx_posts_author ON public.posts(author_id);
CREATE INDEX idx_posts_community ON public.posts(community_id);
CREATE INDEX idx_posts_created ON public.posts(created_at DESC);
CREATE INDEX idx_comments_post ON public.comments(post_id);
CREATE INDEX idx_notifications_user ON public.notifications(user_id, is_read);
CREATE INDEX idx_messages_conversation ON public.messages(conversation_id, created_at);
CREATE INDEX idx_follows_follower ON public.follows(follower_id);
CREATE INDEX idx_follows_following ON public.follows(following_id);

-- Full-text search indexes
CREATE INDEX idx_startups_name_fts ON public.startups USING gin(to_tsvector('english', name || ' ' || tagline || ' ' || description));
CREATE INDEX idx_users_name_fts ON public.users USING gin(to_tsvector('english', full_name || ' ' || COALESCE(bio, '')));

-- ============================================================
-- FUNCTIONS & TRIGGERS
-- ============================================================

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON public.users FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_founders_updated_at BEFORE UPDATE ON public.founders FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_startups_updated_at BEFORE UPDATE ON public.startups FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_communities_updated_at BEFORE UPDATE ON public.communities FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_posts_updated_at BEFORE UPDATE ON public.posts FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_conversations_updated_at BEFORE UPDATE ON public.conversations FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Handle new user registration (auth -> public.users)
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, email, full_name, username, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    COALESCE(
      NEW.raw_user_meta_data->>'username',
      lower(regexp_replace(split_part(NEW.email, '@', 1), '[^a-z0-9]', '_', 'g'))
    ),
    COALESCE((NEW.raw_user_meta_data->>'role')::user_role, 'founder')
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Increment/decrement counters
CREATE OR REPLACE FUNCTION increment_startup_upvotes()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.startup_id IS NOT NULL THEN
    UPDATE public.startups SET upvotes_count = upvotes_count + 1 WHERE id = NEW.startup_id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION decrement_startup_upvotes()
RETURNS TRIGGER AS $$
BEGIN
  IF OLD.startup_id IS NOT NULL THEN
    UPDATE public.startups SET upvotes_count = GREATEST(0, upvotes_count - 1) WHERE id = OLD.startup_id;
  END IF;
  RETURN OLD;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER on_startup_like_add AFTER INSERT ON public.likes FOR EACH ROW EXECUTE FUNCTION increment_startup_upvotes();
CREATE TRIGGER on_startup_like_remove AFTER DELETE ON public.likes FOR EACH ROW EXECUTE FUNCTION decrement_startup_upvotes();

-- Increment post likes counter
CREATE OR REPLACE FUNCTION update_post_likes_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' AND NEW.post_id IS NOT NULL THEN
    UPDATE public.posts SET likes_count = likes_count + 1 WHERE id = NEW.post_id;
  ELSIF TG_OP = 'DELETE' AND OLD.post_id IS NOT NULL THEN
    UPDATE public.posts SET likes_count = GREATEST(0, likes_count - 1) WHERE id = OLD.post_id;
  END IF;
  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER on_post_like_change AFTER INSERT OR DELETE ON public.likes FOR EACH ROW EXECUTE FUNCTION update_post_likes_count();

-- Increment community member count
CREATE OR REPLACE FUNCTION update_community_member_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE public.communities SET member_count = member_count + 1 WHERE id = NEW.community_id;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE public.communities SET member_count = GREATEST(0, member_count - 1) WHERE id = OLD.community_id;
  END IF;
  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER on_community_member_change AFTER INSERT OR DELETE ON public.community_members FOR EACH ROW EXECUTE FUNCTION update_community_member_count();

-- ============================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.founders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.startups ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.communities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.community_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.follows ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_audit_logs ENABLE ROW LEVEL SECURITY;

-- Users: public read, self write
CREATE POLICY "Users are publicly readable" ON public.users FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON public.users FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own record" ON public.users FOR INSERT WITH CHECK (auth.uid() = id);

-- Founders: public read, self write
CREATE POLICY "Founders are publicly readable" ON public.founders FOR SELECT USING (true);
CREATE POLICY "Founders can update own profile" ON public.founders FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Founders can insert own record" ON public.founders FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Startups: approved are public, own startups visible, admins see all
CREATE POLICY "Approved startups are publicly readable" ON public.startups
  FOR SELECT USING (status = 'approved' OR founder_id IN (
    SELECT id FROM public.founders WHERE user_id = auth.uid()
  ));
CREATE POLICY "Founders can create startups" ON public.startups FOR INSERT WITH CHECK (
  founder_id IN (SELECT id FROM public.founders WHERE user_id = auth.uid())
);
CREATE POLICY "Founders can update own startups" ON public.startups FOR UPDATE USING (
  founder_id IN (SELECT id FROM public.founders WHERE user_id = auth.uid())
);

-- Communities: public read, moderators write
CREATE POLICY "Communities are publicly readable" ON public.communities FOR SELECT USING (true);
CREATE POLICY "Authenticated users can create communities" ON public.communities
  FOR INSERT WITH CHECK (auth.uid() IS NOT NULL AND auth.uid() = moderator_id);

-- Posts: public read if not deleted, auth users create
CREATE POLICY "Non-deleted posts are publicly readable" ON public.posts FOR SELECT USING (NOT is_deleted);
CREATE POLICY "Authenticated users can create posts" ON public.posts FOR INSERT WITH CHECK (auth.uid() = author_id);
CREATE POLICY "Authors can update own posts" ON public.posts FOR UPDATE USING (auth.uid() = author_id);
CREATE POLICY "Authors can delete own posts" ON public.posts FOR DELETE USING (auth.uid() = author_id);

-- Comments: public read if not deleted, auth users create
CREATE POLICY "Non-deleted comments are publicly readable" ON public.comments FOR SELECT USING (NOT is_deleted);
CREATE POLICY "Authenticated users can create comments" ON public.comments FOR INSERT WITH CHECK (auth.uid() = author_id);

-- Likes: public read, own writes
CREATE POLICY "Likes are publicly readable" ON public.likes FOR SELECT USING (true);
CREATE POLICY "Authenticated users can like" ON public.likes FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can unlike" ON public.likes FOR DELETE USING (auth.uid() = user_id);

-- Messages: only conversation participants
CREATE POLICY "Users can read own messages" ON public.messages FOR SELECT USING (
  conversation_id IN (
    SELECT conversation_id FROM public.conversation_participants WHERE user_id = auth.uid()
  )
);
CREATE POLICY "Users can send messages" ON public.messages FOR INSERT WITH CHECK (auth.uid() = sender_id);

-- Notifications: users see only own
CREATE POLICY "Users can read own notifications" ON public.notifications FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "System can create notifications" ON public.notifications FOR INSERT WITH CHECK (true);
CREATE POLICY "Users can update own notifications" ON public.notifications FOR UPDATE USING (auth.uid() = user_id);

-- Jobs: public read, startup founders write
CREATE POLICY "Jobs are publicly readable" ON public.jobs FOR SELECT USING (is_active);
CREATE POLICY "Startup founders can manage jobs" ON public.jobs FOR ALL USING (
  startup_id IN (
    SELECT s.id FROM public.startups s
    JOIN public.founders f ON f.id = s.founder_id
    WHERE f.user_id = auth.uid()
  )
);

-- Events: public read
CREATE POLICY "Events are publicly readable" ON public.events FOR SELECT USING (true);
CREATE POLICY "Authenticated users can create events" ON public.events
  FOR INSERT WITH CHECK (auth.uid() = organizer_id);

-- Admin audit logs: only admins
CREATE POLICY "Only admins can read audit logs" ON public.admin_audit_logs FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'admin')
);
CREATE POLICY "Only admins can create audit logs" ON public.admin_audit_logs FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM public.users WHERE id = auth.uid() AND role = 'admin')
);

-- Follows: public read, self write
CREATE POLICY "Follows are publicly readable" ON public.follows FOR SELECT USING (true);
CREATE POLICY "Authenticated users can follow" ON public.follows FOR INSERT WITH CHECK (auth.uid() = follower_id);
CREATE POLICY "Users can unfollow" ON public.follows FOR DELETE USING (auth.uid() = follower_id);

-- ============================================================
-- STORAGE BUCKETS
-- ============================================================
INSERT INTO storage.buckets (id, name, public) VALUES ('avatars', 'avatars', true);
INSERT INTO storage.buckets (id, name, public) VALUES ('startup-logos', 'startup-logos', true);
INSERT INTO storage.buckets (id, name, public) VALUES ('startup-covers', 'startup-covers', true);
INSERT INTO storage.buckets (id, name, public) VALUES ('pitch-decks', 'pitch-decks', false);
INSERT INTO storage.buckets (id, name, public) VALUES ('post-media', 'post-media', true);
INSERT INTO storage.buckets (id, name, public) VALUES ('community-covers', 'community-covers', true);

-- Storage policies
CREATE POLICY "Avatars are publicly accessible" ON storage.objects FOR SELECT USING (bucket_id = 'avatars');
CREATE POLICY "Users can upload own avatar" ON storage.objects FOR INSERT WITH CHECK (
  bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]
);
CREATE POLICY "Startup logos are publicly accessible" ON storage.objects FOR SELECT USING (bucket_id = 'startup-logos');
CREATE POLICY "Post media is publicly accessible" ON storage.objects FOR SELECT USING (bucket_id = 'post-media');

-- ============================================================
-- SEED DATA — Industries
-- ============================================================
INSERT INTO public.industries (name, slug) VALUES
  ('FinTech', 'fintech'), ('EdTech', 'edtech'), ('HealthTech', 'healthtech'),
  ('AgriTech', 'agritech'), ('CleanTech', 'cleantech'), ('E-Commerce', 'ecommerce'),
  ('SaaS', 'saas'), ('AI/ML', 'ai-ml'), ('DeepTech', 'deeptech'), ('Gaming', 'gaming'),
  ('Media & Entertainment', 'media-entertainment'), ('Real Estate', 'real-estate'),
  ('Logistics', 'logistics'), ('Travel & Tourism', 'travel-tourism'),
  ('Food & Beverage', 'food-beverage'), ('Fashion & Lifestyle', 'fashion-lifestyle'),
  ('Cybersecurity', 'cybersecurity'), ('IoT', 'iot'), ('Blockchain/Web3', 'blockchain-web3'),
  ('Space Tech', 'space-tech'), ('Government & Civic', 'government-civic'),
  ('Social Impact', 'social-impact'), ('Manufacturing', 'manufacturing');

-- Seed Data — Regions
INSERT INTO public.regions (name, slug, state, city) VALUES
  ('Bengaluru', 'bengaluru', 'Karnataka', 'Bengaluru'),
  ('Mumbai', 'mumbai', 'Maharashtra', 'Mumbai'),
  ('Delhi NCR', 'delhi-ncr', 'Delhi', 'Delhi'),
  ('Hyderabad', 'hyderabad', 'Telangana', 'Hyderabad'),
  ('Pune', 'pune', 'Maharashtra', 'Pune'),
  ('Chennai', 'chennai', 'Tamil Nadu', 'Chennai'),
  ('Kolkata', 'kolkata', 'West Bengal', 'Kolkata'),
  ('Ahmedabad', 'ahmedabad', 'Gujarat', 'Ahmedabad'),
  ('Jaipur', 'jaipur', 'Rajasthan', 'Jaipur'),
  ('Kochi', 'kochi', 'Kerala', 'Kochi'),
  ('Coimbatore', 'coimbatore', 'Tamil Nadu', 'Coimbatore'),
  ('Noida', 'noida', 'Uttar Pradesh', 'Noida'),
  ('Gurgaon', 'gurgaon', 'Haryana', 'Gurgaon'),
  ('Chandigarh', 'chandigarh', 'Punjab', 'Chandigarh'),
  ('Bhopal', 'bhopal', 'Madhya Pradesh', 'Bhopal'),
  ('Indore', 'indore', 'Madhya Pradesh', 'Indore'),
  ('Nagpur', 'nagpur', 'Maharashtra', 'Nagpur'),
  ('Surat', 'surat', 'Gujarat', 'Surat'),
  ('Visakhapatnam', 'visakhapatnam', 'Andhra Pradesh', 'Visakhapatnam'),
  ('Lucknow', 'lucknow', 'Uttar Pradesh', 'Lucknow');
