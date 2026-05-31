-- Run this in your Supabase SQL Editor

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Profiles table (auto-created on signup)
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text,
  name text,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Routine schedules table
create table public.schedules (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  day text not null, -- MON, TUE, WED, THU, FRI
  events jsonb not null default '[]',
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- Notes table
create table public.notes (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  note_key text not null, -- e.g. "MON-3"
  content text,
  updated_at timestamp with time zone default timezone('utc'::text, now()),
  unique(user_id, note_key)
);

-- Completed items table (resets daily)
create table public.completed (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  item_key text not null, -- e.g. "MON-3"
  date_key text not null, -- e.g. "2026-05-26"
  unique(user_id, item_key, date_key)
);

-- Row Level Security (each user only sees their own data)
alter table public.profiles enable row level security;
alter table public.schedules enable row level security;
alter table public.notes enable row level security;
alter table public.completed enable row level security;

create policy "Users can manage their own profile" on public.profiles for all using (auth.uid() = id);
create policy "Users can manage their own schedules" on public.schedules for all using (auth.uid() = user_id);
create policy "Users can manage their own notes" on public.notes for all using (auth.uid() = user_id);
create policy "Users can manage their own completed" on public.completed for all using (auth.uid() = user_id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email);
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
