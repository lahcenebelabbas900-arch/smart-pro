-- ============================================================
--  إعداد Supabase (نسخة متعددة المنتجات)
--  شغّله مرة واحدة: Supabase ← SQL Editor ← New query ← Run
-- ============================================================

-- امتداد توليد المعرّفات
create extension if not exists "pgcrypto";

-- ── جدول إعدادات المتجر (صف واحد) ──
create table if not exists public.settings (
  id int primary key default 1,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
insert into public.settings (id, data) values (1, '{}'::jsonb) on conflict (id) do nothing;

-- ── جدول المنتجات ──
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  sort int not null default 0,
  active boolean not null default true,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- ── جدول الحماية من الطلبات المكرّرة (يخزّن تجزئة فقط) ──
create table if not exists public.order_guard (
  id uuid primary key default gen_random_uuid(),
  phone_hash text,
  ip_hash text,
  created_at timestamptz not null default now()
);
create index if not exists order_guard_created_idx on public.order_guard(created_at);

-- ── الصلاحيات (مهمّة) ──
grant usage on schema public to anon, authenticated;
grant select on public.settings to anon, authenticated;
grant insert, update on public.settings to authenticated;
grant select on public.products to anon, authenticated;
grant insert, update, delete on public.products to authenticated;
grant select, insert on public.order_guard to anon, authenticated;

-- ── حماية الصفوف (RLS) ──
alter table public.settings enable row level security;
alter table public.products enable row level security;
alter table public.order_guard enable row level security;

drop policy if exists "guard read" on public.order_guard;
create policy "guard read" on public.order_guard for select to anon, authenticated using (true);
drop policy if exists "guard insert" on public.order_guard;
create policy "guard insert" on public.order_guard for insert to anon, authenticated with check (true);

-- القراءة متاحة للجميع (الزوار يحتاجونها لعرض المتجر)
drop policy if exists "settings read" on public.settings;
create policy "settings read" on public.settings for select to anon, authenticated using (true);
drop policy if exists "products read" on public.products;
create policy "products read" on public.products for select to anon, authenticated using (true);

-- الكتابة للمدير المسجَّل دخوله فقط
drop policy if exists "settings write" on public.settings;
create policy "settings write" on public.settings for all to authenticated using (true) with check (true);
drop policy if exists "products write" on public.products;
create policy "products write" on public.products for all to authenticated using (true) with check (true);

-- ============================================================
--  بعده:
--  1) Authentication ← Users ← Add user  → حساب المدير (بريد + كلمة مرور)
--  2) افتح admin.html وسجّل الدخول، ثم أضف منتجاتك من تبويب «المنتجات».
-- ============================================================
