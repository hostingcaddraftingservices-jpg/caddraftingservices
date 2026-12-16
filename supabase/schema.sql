-- CAD Drafting Services: run this once in Supabase > SQL Editor.
-- Safe to run again: it does not delete data.

-- 1. Who may use the admin panel --------------------------------------------
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- 2. Content tables ---------------------------------------------------------
create table if not exists public.posts (
  id text primary key default gen_random_uuid()::text,
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null,
  excerpt text not null default '',
  content text not null default '',
  takeaways jsonb not null default '[]',
  category text not null default '',
  topic text not null default 'BIM',
  cover text not null default '',
  cover_alt text not null default '',
  status text not null default 'draft' check (status in ('draft', 'published')),
  featured boolean not null default false,
  published_at timestamptz,
  minutes int not null default 1,
  seo_title text not null default '',
  seo_description text not null default '',
  focus_keyword text not null default '',
  updated_at timestamptz not null default now()
);
create index if not exists posts_public_idx on public.posts (status, published_at desc);

create table if not exists public.services (
  id text primary key default gen_random_uuid()::text,
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null,
  excerpt text not null default '',
  category text not null default '',
  parent text not null default '',
  image text not null default '',
  design int not null default 1 check (design between 1 and 9),
  sort int not null default 0,
  status text not null default 'draft' check (status in ('draft', 'published')),
  content jsonb not null default '{}',
  seo_title text not null default '',
  seo_description text not null default '',
  focus_keyword text not null default '',
  updated_at timestamptz not null default now()
);

-- Databases made before designs 5 to 9 existed only allowed 1 to 4
alter table public.services drop constraint if exists services_design_check;
alter table public.services add constraint services_design_check check (design between 1 and 9);

-- Menu, home page, settings, SEO, redirects, pricing, news, privacy
create table if not exists public.site_content (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.enquiries (
  id text primary key default gen_random_uuid()::text,
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 200),
  phone text not null default '' check (char_length(phone) <= 40),
  company text not null default '' check (char_length(company) <= 160),
  service text not null default '' check (char_length(service) <= 160),
  message text not null check (char_length(message) between 1 and 5000),
  page text not null default '' check (char_length(page) <= 300),
  status text not null default 'new' check (status in ('new', 'read', 'done')),
  created_at timestamptz not null default now()
);

create or replace function public.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end $$;
create or replace trigger posts_touch before update on public.posts for each row execute function public.touch_updated_at();
create or replace trigger services_touch before update on public.services for each row execute function public.touch_updated_at();
create or replace trigger content_touch before update on public.site_content for each row execute function public.touch_updated_at();

-- 3. Security: visitors read published content, only admins write -----------
alter table public.posts enable row level security;
alter table public.services enable row level security;
alter table public.site_content enable row level security;
alter table public.enquiries enable row level security;

drop policy if exists "read posts" on public.posts;
create policy "read posts" on public.posts for select
  using ((status = 'published' and published_at <= now()) or (select public.is_admin()));
drop policy if exists "admins write posts" on public.posts;
create policy "admins write posts" on public.posts for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

drop policy if exists "read services" on public.services;
create policy "read services" on public.services for select
  using (status = 'published' or (select public.is_admin()));
drop policy if exists "admins write services" on public.services;
create policy "admins write services" on public.services for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

drop policy if exists "read content" on public.site_content;
create policy "read content" on public.site_content for select using (true);
drop policy if exists "admins write content" on public.site_content;
create policy "admins write content" on public.site_content for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

drop policy if exists "anyone sends enquiry" on public.enquiries;
create policy "anyone sends enquiry" on public.enquiries for insert to anon, authenticated
  with check (status = 'new');
drop policy if exists "admins manage enquiries" on public.enquiries;
create policy "admins manage enquiries" on public.enquiries for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

revoke all on public.admins, public.posts, public.services, public.site_content, public.enquiries from anon, authenticated;
grant select on public.posts, public.services, public.site_content to anon;
grant insert on public.enquiries to anon;
grant select, insert, update, delete on public.posts, public.services, public.site_content, public.enquiries to authenticated;

-- 4. Image storage ----------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 10485760, array['image/webp'])
on conflict (id) do nothing;

drop policy if exists "admins manage media" on storage.objects;
create policy "admins manage media" on storage.objects for all to authenticated
  using (bucket_id = 'media' and (select public.is_admin()))
  with check (bucket_id = 'media' and (select public.is_admin()));
