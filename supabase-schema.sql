create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null,
  domicile_city text not null,
  province text not null,
  role text not null default 'member'
    check (role in ('member', 'mentor', 'admin')),
  skills text[] not null default '{}',
  bio text,
  portfolio_url text,
  is_available_for_mentoring boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  level text not null,
  description text not null,
  duration_minutes integer not null check (duration_minutes > 0),
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.discussions (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.profiles (id) on delete cascade,
  topic_tag text not null,
  title text not null,
  content text not null,
  is_resolved boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists profiles_province_idx on public.profiles (province);
create index if not exists courses_published_idx on public.courses (is_published);
create index if not exists discussions_created_at_idx on public.discussions (created_at desc);
create index if not exists discussions_author_id_idx on public.discussions (author_id);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = (select auth.uid())
      and role = 'admin'
  );
$$;

create or replace function public.prevent_profile_role_escalation()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if auth.uid() is not null and new.role is distinct from old.role then
    raise exception 'Profile roles can only be changed by a trusted administrator';
  end if;
  return new;
end;
$$;

drop trigger if exists prevent_profile_role_escalation on public.profiles;
create trigger prevent_profile_role_escalation
  before update on public.profiles
  for each row execute function public.prevent_profile_role_escalation();

alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.discussions enable row level security;

drop policy if exists "Profiles are viewable by everyone" on public.profiles;
create policy "Profiles are viewable by everyone"
  on public.profiles for select
  using (true);

drop policy if exists "Users can create their own profile" on public.profiles;
create policy "Users can create their own profile"
  on public.profiles for insert to authenticated
  with check (id = (select auth.uid()) and role = 'member');

drop policy if exists "Users can update their own profile" on public.profiles;
create policy "Users can update their own profile"
  on public.profiles for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

drop policy if exists "Published courses are viewable by everyone" on public.courses;
create policy "Published courses are viewable by everyone"
  on public.courses for select
  using (is_published or (select public.is_admin()));

drop policy if exists "Admins can manage courses" on public.courses;
create policy "Admins can manage courses"
  on public.courses for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

drop policy if exists "Discussions are viewable by everyone" on public.discussions;
create policy "Discussions are viewable by everyone"
  on public.discussions for select
  using (true);

drop policy if exists "Authenticated users can create discussions" on public.discussions;
create policy "Authenticated users can create discussions"
  on public.discussions for insert to authenticated
  with check (author_id = (select auth.uid()));

drop policy if exists "Authors and admins can update discussions" on public.discussions;
create policy "Authors and admins can update discussions"
  on public.discussions for update to authenticated
  using (author_id = (select auth.uid()) or (select public.is_admin()))
  with check (author_id = (select auth.uid()) or (select public.is_admin()));

drop policy if exists "Authors and admins can delete discussions" on public.discussions;
create policy "Authors and admins can delete discussions"
  on public.discussions for delete to authenticated
  using (author_id = (select auth.uid()) or (select public.is_admin()));
