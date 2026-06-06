// Complete TypeScript types for all entities in the app
export type UserRole = 'founder' | 'investor' | 'mentor' | 'student' | 'employee' | 'service_provider' | 'manufacturer' | 'admin';

export type StartupStage = 'idea' | 'pre_seed' | 'seed' | 'series_a' | 'series_b' | 'series_c' | 'growth' | 'ipo';

export type StartupStatus = 'pending' | 'approved' | 'rejected' | 'suspended';

export type PostType = 'update' | 'question' | 'announcement' | 'achievement' | 'job';

export interface User {
  id: string;
  email: string;
  full_name: string;
  username: string;
  avatar_url?: string;
  role: UserRole;
  bio?: string;
  location?: string;
  website?: string;
  linkedin_url?: string;
  twitter_url?: string;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
}

export interface Founder {
  id: string;
  user_id: string;
  user?: User;
  expertise: string[];
  years_experience: number;
  previous_startups?: string[];
  education?: string;
  achievements?: string[];
  open_to_mentor: boolean;
  open_to_invest: boolean;
  startups?: Startup[];
  created_at: string;
}

export interface Industry {
  id: string;
  name: string;
  slug: string;
  description?: string;
  icon?: string;
  startup_count?: number;
}

export interface Region {
  id: string;
  name: string;
  slug: string;
  state: string;
  city?: string;
  startup_count?: number;
  community_id?: string;
}

export interface Startup {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  logo_url?: string;
  cover_url?: string;
  website?: string;
  founding_year: number;
  stage: StartupStage;
  status: StartupStatus;
  industry_id: string;
  industry?: Industry;
  region_id: string;
  region?: Region;
  founder_id: string;
  founder?: Founder;
  team_size?: number;
  funding_amount?: number;
  funding_currency?: string;
  equity_split?: string;
  product_demo_url?: string;
  pitch_deck_url?: string;
  social_links?: Record<string, string>;
  tags?: string[];
  views_count: number;
  upvotes_count: number;
  is_hiring: boolean;
  created_at: string;
  updated_at: string;
}

export interface Community {
  id: string;
  name: string;
  slug: string;
  description: string;
  cover_url?: string;
  region_id?: string;
  region?: Region;
  industry_id?: string;
  industry?: Industry;
  member_count: number;
  post_count: number;
  is_active: boolean;
  moderator_id: string;
  created_at: string;
}

export interface Post {
  id: string;
  content: string;
  type: PostType;
  author_id: string;
  author?: User;
  community_id?: string;
  community?: Community;
  startup_id?: string;
  startup?: Startup;
  media_urls?: string[];
  tags?: string[];
  likes_count: number;
  comments_count: number;
  is_pinned: boolean;
  created_at: string;
  updated_at: string;
  user_liked?: boolean;
}

export interface Comment {
  id: string;
  content: string;
  post_id: string;
  author_id: string;
  author?: User;
  parent_id?: string;
  likes_count: number;
  created_at: string;
  replies?: Comment[];
}

export interface Message {
  id: string;
  content: string;
  sender_id: string;
  sender?: User;
  receiver_id: string;
  receiver?: User;
  conversation_id: string;
  is_read: boolean;
  created_at: string;
}

export interface Conversation {
  id: string;
  participant_ids: string[];
  participants?: User[];
  last_message?: Message;
  unread_count?: number;
  created_at: string;
  updated_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  type: 'like' | 'comment' | 'follow' | 'mention' | 'startup_approved' | 'startup_rejected' | 'message' | 'job';
  title: string;
  body: string;
  data?: Record<string, unknown>;
  is_read: boolean;
  created_at: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  event_date: string;
  location: string;
  is_online: boolean;
  event_url?: string;
  cover_url?: string;
  organizer_id: string;
  organizer?: User;
  community_id?: string;
  region_id?: string;
  attendees_count: number;
  max_attendees?: number;
  is_free: boolean;
  ticket_price?: number;
  created_at: string;
}

export interface Job {
  id: string;
  title: string;
  description: string;
  startup_id: string;
  startup?: Startup;
  location: string;
  is_remote: boolean;
  salary_range?: string;
  equity?: string;
  experience_level: 'intern' | 'junior' | 'mid' | 'senior' | 'lead';
  skills: string[];
  is_active: boolean;
  created_at: string;
}

export interface AdminAuditLog {
  id: string;
  admin_id: string;
  admin?: User;
  action: string;
  entity_type: string;
  entity_id: string;
  details?: Record<string, unknown>;
  created_at: string;
}

export interface Analytics {
  total_startups: number;
  total_founders: number;
  total_users: number;
  total_communities: number;
  new_signups_today: number;
  new_startups_this_week: number;
  pending_approvals: number;
  active_users_30d: number;
}

export interface SearchFilters {
  query?: string;
  industry?: string;
  region?: string;
  stage?: StartupStage;
  is_hiring?: boolean;
  sort?: 'newest' | 'oldest' | 'popular' | 'trending';
  page?: number;
  limit?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  count: number;
  page: number;
  limit: number;
  total_pages: number;
}
