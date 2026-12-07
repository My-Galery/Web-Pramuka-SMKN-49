-- Jalankan seluruh isi file ini di Supabase: SQL Editor > New query > Run.
create table if not exists admins (
  id uuid primary key default gen_random_uuid(),
  username text unique not null,
  password_hash text not null,
  email text unique not null,
  phone text,                                  -- nomor kontak sekunder (opsional)
  role text not null default 'admin',          -- 'owner' boleh mengelola admin lain
  failed_attempts int not null default 0,
  locked_until timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists otp_challenges (
  id uuid primary key,
  admin_id uuid not null references admins(id) on delete cascade,
  code_hash text not null,
  expires_at timestamptz not null,
  attempts int not null default 0,
  used boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists berita (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  excerpt text not null,
  category text not null,
  date date not null,
  author text not null,
  tags text[] not null default '{}',
  content jsonb not null,
  created_at timestamptz not null default now()
);

create table if not exists hacks (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text not null,
  summary text not null,
  keywords text[] not null default '{}',
  steps text[] not null,
  quick text not null,
  created_at timestamptz not null default now()
);

create table if not exists galeri (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  type text not null,                          -- 'foto' atau 'video'
  url text not null,
  storage_path text,
  created_at timestamptz not null default now()
);

-- Semua tabel hanya diakses lewat server (service role). Tanpa policy = tertutup untuk publik.
alter table admins enable row level security;
alter table otp_challenges enable row level security;
alter table berita enable row level security;
alter table hacks enable row level security;
alter table galeri enable row level security;

-- Bucket foto galeri (publik untuk dibaca, unggah hanya lewat server).
insert into storage.buckets (id, name, public) values ('galeri', 'galeri', true)
on conflict (id) do nothing;
