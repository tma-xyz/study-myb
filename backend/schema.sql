-- STPN · SMK to PTN — skema Supabase (Postgres) dengan Supabase Auth
-- Cara pakai: Supabase Dashboard → SQL Editor → New query → tempel SEMUA → Run.
--
-- Aman dijalankan berulang (idempotent) dan cocok untuk:
--   • database baru                       → tabel dibuat langsung berisi user_id
--   • database lama (tanpa user_id)       → kolom user_id ditambahkan, policy anon dihapus
--   • database lama yang sudah ada isinya → lihat "KLAIM DATA LAMA" di paling bawah

-- ============ 1. Tabel (dibuat hanya jika belum ada) ============
create table if not exists public.progress_materi (
  materi_id text not null,                      -- contoh: "11|Fungsi Komposisi & Invers"
  done_at   timestamptz not null default now(),
  user_id   uuid references auth.users(id) on delete cascade
);

create table if not exists public.notes (
  materi_id  text not null,
  content    text not null,
  updated_at timestamptz not null default now(),
  user_id    uuid references auth.users(id) on delete cascade
);

create table if not exists public.custom_questions (
  id            text not null,
  mapel         text not null,
  kelas         smallint not null check (kelas in (11,12)),
  bab           text not null,
  tipe          text not null default 'pg' check (tipe in ('pg','isian')),
  soal          text not null,
  opsi          jsonb,                          -- array 5 pilihan (pg)
  jawaban_idx   smallint not null default -1,   -- 0..4 untuk pg, -1 untuk isian
  jawaban_isian text,                           -- kunci isian, pisah ';'
  pembahasan    text,
  gambar        text,                           -- data URL base64
  created_at    timestamptz not null default now(),
  user_id       uuid references auth.users(id) on delete cascade
);

create table if not exists public.tryout_history (
  id           text not null,
  taken_at     bigint not null,                 -- epoch ms
  n_soal       smallint not null,
  benar        smallint not null,
  salah        smallint not null,
  kosong       smallint not null,
  skor         numeric(5,1) not null,
  durasi_menit smallint not null,
  detail       jsonb not null,                  -- {qs:[...], ans:[...]}
  user_id      uuid references auth.users(id) on delete cascade
);

create table if not exists public.study_sessions (
  id      text not null,
  tanggal date not null,
  detik   integer not null,
  materi  text not null,
  ts      bigint not null,
  user_id uuid references auth.users(id) on delete cascade
);

-- timer berjalan, tab terakhir, accordion terbuka, tryout yang sedang berlangsung
create table if not exists public.app_state (
  k       text not null,                        -- timer | ui | to
  v       jsonb,
  user_id uuid references auth.users(id) on delete cascade
);

-- ============ 2. user_id + primary key per-user + RLS ============
do $$
declare
  r        record;
  p        record;
  has_pk   boolean;
  has_null boolean;
begin
  for r in
    select * from (values
      ('progress_materi', 'materi_id'),
      ('notes',           'materi_id'),
      ('custom_questions','id'),
      ('tryout_history',  'id'),
      ('study_sessions',  'id'),
      ('app_state',       'k')
    ) as v(t, k)
  loop
    -- kolom user_id (untuk tabel lama) + isi otomatis dari user yang login
    execute format('alter table public.%I add column if not exists user_id uuid references auth.users(id) on delete cascade', r.t);
    execute format('alter table public.%I alter column user_id set default auth.uid()', r.t);

    -- primary key harus per-user: (user_id, kunci). Kunci lama (hanya "kunci") akan
    -- bentrok antar user, jadi diganti.
    select exists (
      select 1
      from pg_index i
      join pg_attribute a on a.attrelid = i.indrelid and a.attnum = any (i.indkey)
      where i.indrelid = format('public.%I', r.t)::regclass
        and i.indisprimary
        and a.attname = 'user_id'
    ) into has_pk;

    if not has_pk then
      execute format('alter table public.%I drop constraint if exists %I', r.t, r.t || '_pkey');
      execute format('select exists (select 1 from public.%I where user_id is null)', r.t) into has_null;

      if has_null then
        -- ada data lama tanpa pemilik: belum bisa jadi primary key.
        -- unique index ini cukup untuk upsert (onConflict: user_id,kunci) sementara waktu.
        execute format('create unique index if not exists %I on public.%I (user_id, %I)', r.t || '_user_key', r.t, r.k);
        raise notice 'Tabel % punya data lama tanpa user_id. Jalankan blok KLAIM DATA LAMA di bawah, lalu jalankan file ini sekali lagi.', r.t;
      else
        execute format('alter table public.%I alter column user_id set not null', r.t);
        execute format('alter table public.%I add primary key (user_id, %I)', r.t, r.k);
        execute format('drop index if exists public.%I', r.t || '_user_key');
      end if;
    end if;

    -- RLS: buang SEMUA policy lama (termasuk "stpn_all" untuk anon), pasang yang baru
    execute format('alter table public.%I enable row level security', r.t);
    for p in select policyname from pg_policies where schemaname = 'public' and tablename = r.t loop
      execute format('drop policy %I on public.%I', p.policyname, r.t);
    end loop;

    execute format($f$
      create policy "stpn_owner" on public.%I
        for all
        to authenticated
        using (auth.uid() = user_id)
        with check (auth.uid() = user_id)
    $f$, r.t);

    -- cabut hak anon sama sekali (pertahanan berlapis di atas RLS)
    execute format('revoke all on public.%I from anon', r.t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', r.t);
  end loop;
end $$;

create index if not exists idx_cq_filter   on public.custom_questions (user_id, mapel, kelas);
create index if not exists idx_to_taken    on public.tryout_history   (user_id, taken_at);
create index if not exists idx_ss_tanggal  on public.study_sessions   (user_id, tanggal);

-- ============================================================================
-- KLAIM DATA LAMA (OPSIONAL — hanya jika tabel lama sudah berisi data)
-- 1) Daftar dulu lewat halaman Register di aplikasi.
-- 2) Salin blok di bawah ke query baru, hapus awalan "--" di tiap barisnya, ganti emailnya, lalu Run:
--
--   do $$
--   declare v_uid uuid := (select id from auth.users where email = 'EMAIL_KAMU@contoh.com');
--   begin
--     if v_uid is null then raise exception 'Email belum terdaftar di Supabase Auth'; end if;
--     update public.progress_materi  set user_id = v_uid where user_id is null;
--     update public.notes            set user_id = v_uid where user_id is null;
--     update public.custom_questions set user_id = v_uid where user_id is null;
--     update public.tryout_history   set user_id = v_uid where user_id is null;
--     update public.study_sessions   set user_id = v_uid where user_id is null;
--     update public.app_state        set user_id = v_uid where user_id is null;
--   end $$;
--
-- 3) Jalankan file schema.sql ini SEKALI LAGI (seluruhnya) untuk memasang primary key final.
-- ============================================================================
