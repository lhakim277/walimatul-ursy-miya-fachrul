-- =============================================================
-- Skema Database Supabase: Undangan Walimatul Ursy Mia & Fachrul
-- Jalankan langsung di Supabase Dashboard -> SQL Editor -> New Query
-- =============================================================

-- Pastikan fungsi UUID tersedia
create extension if not exists pgcrypto;

-- -------------------------------------------------------------
-- 1. Tabel Utama: Doa, Ucapan & Konfirmasi Kehadiran (RSVP)
-- Terhubung langsung ke src/components/RSVP.tsx
-- -------------------------------------------------------------
create table if not exists public.wishes (
  id uuid primary key default gen_random_uuid(),
  name text not null
    check (char_length(btrim(name)) between 1 and 60),
  attendance text not null
    check (attendance in ('Hadir', 'Belum pasti', 'Tidak dapat hadir')),
  message text not null
    check (char_length(btrim(message)) between 1 and 400),
  is_approved boolean not null default true,
  created_at timestamptz not null default now()
);

-- Indeks untuk pembacaan daftar ucapan yang disetujui secara cepat
create index if not exists idx_wishes_approved_created_at
  on public.wishes (created_at asc)
  where is_approved = true;

create index if not exists idx_wishes_attendance
  on public.wishes (attendance)
  where is_approved = true;

-- Aktifkan Row Level Security (RLS)
alter table public.wishes enable row level security;

-- Batasi hak akses tabel: publik hanya boleh SELECT & INSERT (tidak bisa UPDATE/DELETE)
revoke all on table public.wishes from anon, authenticated;
grant select, insert on table public.wishes to anon, authenticated;

-- Policy SELECT: publik hanya melihat ucapan dengan is_approved = true
drop policy if exists "Public can view approved wishes" on public.wishes;
create policy "Public can view approved wishes"
  on public.wishes
  for select
  to anon, authenticated
  using (is_approved = true);

-- Policy INSERT: publik bisa mengirim ucapan baru yang valid
drop policy if exists "Public can insert wishes" on public.wishes;
create policy "Public can insert wishes"
  on public.wishes
  for insert
  to anon, authenticated
  with check (
    is_approved = true
    and char_length(btrim(name)) between 1 and 60
    and attendance in ('Hadir', 'Belum pasti', 'Tidak dapat hadir')
    and char_length(btrim(message)) between 1 and 400
  );

-- -------------------------------------------------------------
-- 2. View Ringkasan Kehadiran (untuk dipantau di Dashboard)
-- -------------------------------------------------------------
create or replace view public.rsvp_summary
with (security_invoker = true) as
select
  count(*)::int as total_ucapan,
  count(*) filter (where attendance = 'Hadir')::int as total_hadir,
  count(*) filter (where attendance = 'Belum pasti')::int as total_belum_pasti,
  count(*) filter (where attendance = 'Tidak dapat hadir')::int as total_berhalangan
from public.wishes
where is_approved = true;

grant select on public.rsvp_summary to anon, authenticated;

-- -------------------------------------------------------------
-- 3. Tabel Opsional: Daftar Tamu Undangan (Privat / Admin Only)
-- Berguna untuk mencatat daftar tamu, grup, & status kirim WA (?to=...)
-- -------------------------------------------------------------
create table if not exists public.guests (
  id uuid primary key default gen_random_uuid(),
  name text not null
    check (char_length(btrim(name)) between 1 and 60),
  phone text,
  group_name text,
  invited_count smallint not null default 1
    check (invited_count between 1 and 10),
  is_sent boolean not null default false,
  sent_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists idx_guests_group_name
  on public.guests (group_name);

-- Aktifkan RLS tanpa policy publik agar kontak tamu tetap privat (hanya lewat Dashboard / service_role)
alter table public.guests enable row level security;
revoke all on table public.guests from anon, authenticated;
