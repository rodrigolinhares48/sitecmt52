-- Inicialização do CMS de notícias para o projeto Supabase postssitelii.
-- Criar primeiro o usuário administrador no Supabase Auth e seguir supabase/README.md.
begin;
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role text not null default 'author' check (role in ('admin','editor','author')),
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.news (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 5 and 180),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  summary text check (summary is null or char_length(summary) <= 500),
  content text not null,
  category text,
  cover_path text,
  featured boolean not null default false,
  status text not null default 'draft' check (status in ('draft','published','archived')),
  author_id uuid not null references auth.users(id),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);
create index if not exists news_public_listing_idx on public.news(status, published_at desc) where deleted_at is null;
create index if not exists news_author_listing_idx on public.news(author_id, created_at desc);

create table if not exists public.news_images (
  id uuid primary key default gen_random_uuid(),
  news_id uuid not null references public.news(id) on delete cascade,
  storage_path text not null unique,
  alt_text text,
  position integer not null default 1 check (position > 0),
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists news_images_news_position_idx on public.news_images(news_id, position, created_at);

create table if not exists public.news_videos (
  id uuid primary key default gen_random_uuid(),
  news_id uuid not null references public.news(id) on delete cascade,
  video_url text not null,
  caption text,
  position integer not null default 1 check (position > 0),
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  constraint news_videos_safe_embed_url check (
    video_url ~ '^https://www[.]youtube-nocookie[.]com/embed/[A-Za-z0-9_-]{11}$'
    or video_url ~ '^https://player[.]vimeo[.]com/video/[0-9]{6,15}$'
  )
);
create index if not exists news_videos_news_position_idx on public.news_videos(news_id, position, created_at);
create unique index if not exists news_videos_news_url_idx on public.news_videos(news_id, video_url);

create or replace function public.cmt_news_staff(_roles text[])
returns boolean language sql stable security definer set search_path = public, pg_temp as $$
  select exists (select 1 from public.profiles p where p.id = auth.uid() and p.active is true and p.role = any(_roles) and auth.jwt() ->> 'aal' = 'aal2');
$$;
create or replace function public.cmt_can_manage_news(_news_id uuid)
returns boolean language sql stable security definer set search_path = public, pg_temp as $$
  select exists (select 1 from public.news n where n.id = _news_id and (
    public.cmt_news_staff(array['admin','editor'])
    or (n.author_id = auth.uid() and n.status = 'draft' and public.cmt_news_staff(array['author']))
  ));
$$;
create or replace function public.cmt_can_read_news(_news_id uuid)
returns boolean language sql stable security definer set search_path = public, pg_temp as $$
  select exists (select 1 from public.news n where n.id = _news_id and (
    (n.status = 'published' and n.deleted_at is null and n.published_at <= now())
    or public.cmt_can_manage_news(n.id)
    or (n.author_id = auth.uid() and n.status = 'draft' and public.cmt_news_staff(array['author']))
  ));
$$;
revoke all on function public.cmt_news_staff(text[]) from public;
revoke all on function public.cmt_can_manage_news(uuid) from public;
revoke all on function public.cmt_can_read_news(uuid) from public;
grant execute on function public.cmt_news_staff(text[]) to anon, authenticated;
grant execute on function public.cmt_can_manage_news(uuid) to anon, authenticated;
grant execute on function public.cmt_can_read_news(uuid) to anon, authenticated;

alter table public.profiles enable row level security;
grant select on public.profiles to authenticated;
drop policy if exists cmt_profiles_read_self on public.profiles;
drop policy if exists cmt_profiles_read_self_guard on public.profiles;
create policy cmt_profiles_read_self on public.profiles for select to authenticated using (id = auth.uid());
create policy cmt_profiles_read_self_guard on public.profiles as restrictive for select to authenticated using (id = auth.uid());

alter table public.news enable row level security;
grant select on public.news to anon, authenticated;
grant insert, update, delete on public.news to authenticated;
drop policy if exists cmt_news_read on public.news;
drop policy if exists cmt_news_insert on public.news;
drop policy if exists cmt_news_update on public.news;
drop policy if exists cmt_news_delete on public.news;
drop policy if exists cmt_news_visibility_guard on public.news;
drop policy if exists cmt_news_insert_guard on public.news;
drop policy if exists cmt_news_update_guard on public.news;
drop policy if exists cmt_news_delete_guard on public.news;
create policy cmt_news_read on public.news for select to anon, authenticated using (public.cmt_can_read_news(id));
create policy cmt_news_insert on public.news for insert to authenticated with check (
  public.cmt_news_staff(array['admin','editor']) or (author_id = auth.uid() and status = 'draft' and public.cmt_news_staff(array['author']))
);
create policy cmt_news_update on public.news for update to authenticated using (public.cmt_can_manage_news(id)) with check (public.cmt_can_manage_news(id));
create policy cmt_news_delete on public.news for delete to authenticated using (public.cmt_news_staff(array['admin']));
create policy cmt_news_visibility_guard on public.news as restrictive for select to anon, authenticated using (public.cmt_can_read_news(id));
create policy cmt_news_insert_guard on public.news as restrictive for insert to authenticated with check (
  public.cmt_news_staff(array['admin','editor']) or (author_id = auth.uid() and status = 'draft' and public.cmt_news_staff(array['author']))
);
create policy cmt_news_update_guard on public.news as restrictive for update to authenticated using (public.cmt_can_manage_news(id)) with check (public.cmt_can_manage_news(id));
create policy cmt_news_delete_guard on public.news as restrictive for delete to authenticated using (public.cmt_news_staff(array['admin']));

alter table public.news_images enable row level security;
grant select on public.news_images to anon, authenticated;
grant insert, delete on public.news_images to authenticated;
drop policy if exists cmt_news_images_read on public.news_images;
drop policy if exists cmt_news_images_insert on public.news_images;
drop policy if exists cmt_news_images_delete on public.news_images;
drop policy if exists cmt_news_images_read_guard on public.news_images;
drop policy if exists cmt_news_images_insert_guard on public.news_images;
drop policy if exists cmt_news_images_delete_guard on public.news_images;
create policy cmt_news_images_read on public.news_images for select to anon, authenticated using (public.cmt_can_read_news(news_id));
create policy cmt_news_images_insert on public.news_images for insert to authenticated with check (public.cmt_can_manage_news(news_id));
create policy cmt_news_images_delete on public.news_images for delete to authenticated using (public.cmt_can_manage_news(news_id));
create policy cmt_news_images_read_guard on public.news_images as restrictive for select to anon, authenticated using (public.cmt_can_read_news(news_id));
create policy cmt_news_images_insert_guard on public.news_images as restrictive for insert to authenticated with check (public.cmt_can_manage_news(news_id));
create policy cmt_news_images_delete_guard on public.news_images as restrictive for delete to authenticated using (public.cmt_can_manage_news(news_id));

alter table public.news_videos enable row level security;
grant select on public.news_videos to anon, authenticated;
grant insert, delete on public.news_videos to authenticated;
drop policy if exists cmt_news_videos_read on public.news_videos;
drop policy if exists cmt_news_videos_insert on public.news_videos;
drop policy if exists cmt_news_videos_delete on public.news_videos;
create policy cmt_news_videos_read on public.news_videos for select to anon, authenticated using (public.cmt_can_read_news(news_id));
create policy cmt_news_videos_insert on public.news_videos for insert to authenticated with check (public.cmt_can_manage_news(news_id));
create policy cmt_news_videos_delete on public.news_videos for delete to authenticated using (public.cmt_can_manage_news(news_id));

insert into storage.buckets(id, name, public, file_size_limit, allowed_mime_types)
values ('news-media','news-media',true,8388608,array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = true, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists cmt_news_storage_insert on storage.objects;
drop policy if exists cmt_news_storage_update on storage.objects;
drop policy if exists cmt_news_storage_delete on storage.objects;
drop policy if exists cmt_news_storage_insert_guard on storage.objects;
drop policy if exists cmt_news_storage_update_guard on storage.objects;
drop policy if exists cmt_news_storage_delete_guard on storage.objects;
create policy cmt_news_storage_insert on storage.objects for insert to authenticated with check (
  bucket_id = 'news-media' and split_part(name,'/',1) = auth.uid()::text and exists (
    select 1 from public.news n where n.id::text = split_part(name,'/',2) and public.cmt_can_manage_news(n.id)
  )
);
create policy cmt_news_storage_update on storage.objects for update to authenticated using (
  bucket_id = 'news-media' and exists (select 1 from public.news n where n.id::text = split_part(name,'/',2) and public.cmt_can_manage_news(n.id))
) with check (
  bucket_id = 'news-media' and split_part(name,'/',1) = auth.uid()::text and exists (
    select 1 from public.news n where n.id::text = split_part(name,'/',2) and public.cmt_can_manage_news(n.id)
  )
);
create policy cmt_news_storage_delete on storage.objects for delete to authenticated using (
  bucket_id = 'news-media' and exists (select 1 from public.news n where n.id::text = split_part(name,'/',2) and public.cmt_can_manage_news(n.id))
);
create policy cmt_news_storage_insert_guard on storage.objects as restrictive for insert to authenticated with check (
  bucket_id <> 'news-media' or (split_part(name,'/',1) = auth.uid()::text and exists (
    select 1 from public.news n where n.id::text = split_part(name,'/',2) and public.cmt_can_manage_news(n.id)
  ))
);
create policy cmt_news_storage_update_guard on storage.objects as restrictive for update to authenticated using (
  bucket_id <> 'news-media' or exists (select 1 from public.news n where n.id::text = split_part(name,'/',2) and public.cmt_can_manage_news(n.id))
) with check (
  bucket_id <> 'news-media' or (split_part(name,'/',1) = auth.uid()::text and exists (
    select 1 from public.news n where n.id::text = split_part(name,'/',2) and public.cmt_can_manage_news(n.id)
  ))
);
create policy cmt_news_storage_delete_guard on storage.objects as restrictive for delete to authenticated using (
  bucket_id <> 'news-media' or exists (select 1 from public.news n where n.id::text = split_part(name,'/',2) and public.cmt_can_manage_news(n.id))
);
commit;
