create extension if not exists pgcrypto;

create table if not exists public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  company_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  category text not null check (category in ('spices','garments','handicrafts','food_processing')),
  description text not null default '',
  image_path text,
  extracted_attributes jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.analyses (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  overall_score integer not null check (overall_score between 0 and 100),
  status text not null check (status in ('export_ready','needs_revision','non_compliant')),
  report jsonb not null,
  ruleset_version text not null default 'draft-2026-08',
  created_at timestamptz not null default now()
);

create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  analysis_id uuid not null references public.analyses(id) on delete cascade,
  document_type text not null check (document_type in ('specSheet','checklist','invoice','all')),
  storage_path text not null,
  created_at timestamptz not null default now(),
  unique (analysis_id, document_type)
);

create index if not exists products_owner_created_idx on public.products(owner_id, created_at desc);
create index if not exists analyses_owner_created_idx on public.analyses(owner_id, created_at desc);
create index if not exists documents_owner_analysis_idx on public.documents(owner_id, analysis_id);

alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.analyses enable row level security;
alter table public.documents enable row level security;

create policy "profiles own rows" on public.profiles for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "products own rows" on public.products for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
create policy "analyses own rows" on public.analyses for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
create policy "documents own rows" on public.documents for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('product-images', 'product-images', false, 10485760, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('generated-documents', 'generated-documents', false, 15728640, array['application/pdf'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

create policy "users read own product images" on storage.objects for select using (bucket_id = 'product-images' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "users upload own product images" on storage.objects for insert with check (bucket_id = 'product-images' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "users delete own product images" on storage.objects for delete using (bucket_id = 'product-images' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "users read own generated documents" on storage.objects for select using (bucket_id = 'generated-documents' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "users upload own generated documents" on storage.objects for insert with check (bucket_id = 'generated-documents' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "users update own generated documents" on storage.objects for update using (bucket_id = 'generated-documents' and (storage.foldername(name))[1] = auth.uid()::text) with check (bucket_id = 'generated-documents' and (storage.foldername(name))[1] = auth.uid()::text);

create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (user_id, full_name, company_name)
  values (new.id, new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'company_name')
  on conflict (user_id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();
