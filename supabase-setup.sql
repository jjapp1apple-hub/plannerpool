-- Users profile (extends Supabase auth)
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  role text default 'teacher', -- teacher, school_admin, platform_admin
  school_id uuid,
  created_at timestamp with time zone default timezone('utc', now())
);

-- Schools
create table schools (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  admin_id uuid references profiles(id),
  seat_count int default 50,
  created_at timestamp with time zone default timezone('utc', now())
);

-- Subjects (e.g. Mathematics, English)
create table subjects (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  slug text unique not null
);

-- Resources (lessons, planners, units)
create table resources (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  description text,
  subject_id uuid references subjects(id),
  year_level int, -- e.g. 1-12
  topic text,
  curriculum_codes text[], -- array of curriculum codes
  resource_type text default 'lesson', -- lesson, planner, worksheet
  file_url_low text,
  file_url_mid text,
  file_url_high text,
  is_published boolean default false,
  created_by uuid references profiles(id),
  parent_resource_id uuid references resources(id), -- for community versions
  version_number int default 1,
  created_at timestamp with time zone default timezone('utc', now())
);

-- Reviews
create table reviews (
  id uuid default gen_random_uuid() primary key,
  resource_id uuid references resources(id) on delete cascade,
  user_id uuid references profiles(id),
  rating int check (rating >= 1 and rating <= 5),
  comment text,
  created_at timestamp with time zone default timezone('utc', now()),
  unique(resource_id, user_id)
);

-- Subscriptions
create table subscriptions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id),
  school_id uuid references schools(id),
  plan text not null, -- individual, school, enterprise
  status text default 'active', -- active, cancelled, expired
  stripe_customer_id text,
  stripe_subscription_id text,
  current_period_end timestamp with time zone,
  created_at timestamp with time zone default timezone('utc', now())
);

-- Seed some subjects
insert into subjects (name, slug) values
  ('Mathematics', 'mathematics'),
  ('English', 'english'),
  ('Science', 'science'),
  ('History', 'history'),
  ('Geography', 'geography'),
  ('Health & PE', 'health-pe'),
  ('Arts', 'arts'),
  ('Technologies', 'technologies');

-- Enable Row Level Security
alter table profiles enable row level security;
alter table resources enable row level security;
alter table reviews enable row level security;
alter table subscriptions enable row level security;
alter table schools enable row level security;

-- Basic RLS policies
create policy "Users can view their own profile" on profiles for select using (auth.uid() = id);
create policy "Users can update their own profile" on profiles for update using (auth.uid() = id);
create policy "Published resources are viewable by all" on resources for select using (is_published = true);
create policy "Users can submit resources" on resources for insert with check (auth.uid() = created_by);
create policy "Anyone can read reviews" on reviews for select using (true);
create policy "Authenticated users can write reviews" on reviews for insert with check (auth.uid() = user_id);
create policy "Users can view their own subscription" on subscriptions for select using (auth.uid() = user_id);
