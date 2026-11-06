-- Jalankan di Supabase SQL Editor (sekali saja), setelah schema.sql.
create table if not exists site_settings (
  key text primary key,
  value text not null
);
alter table site_settings enable row level security;
