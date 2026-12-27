-- Simple setup for Supabase SQL Editor (safe to run more than once)

create table if not exists public.gallery_images (
  id uuid primary key default gen_random_uuid(),
  url text not null,
  "order" integer not null default 0,
  note text
);

-- Public storage bucket for photos
insert into storage.buckets (id, name, public)
values ('birthday-gallery', 'birthday-gallery', true)
on conflict (id) do update set public = true;

-- Open storage access for this bucket (no login required)
drop policy if exists "Public gallery upload" on storage.objects;
create policy "Public gallery upload" on storage.objects
  for all to anon, authenticated
  using (bucket_id = 'birthday-gallery')
  with check (bucket_id = 'birthday-gallery');
