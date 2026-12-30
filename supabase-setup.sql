-- ============================================================
--  إعداد Supabase لصفحة الهبوط
--  شغّل هذا الكود مرة واحدة في: Supabase ← SQL Editor ← New query ← Run
-- ============================================================

-- جدول الإعدادات (صف واحد يحمل كل إعدادات الصفحة بصيغة JSON)
create table if not exists public.settings (
  id         int primary key default 1,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- صفّ افتراضي فارغ (ستملؤه لوحة التحكم عند أول حفظ)
insert into public.settings (id, data)
values (1, '{}'::jsonb)
on conflict (id) do nothing;

-- تفعيل حماية الصفوف (RLS)
alter table public.settings enable row level security;

-- القراءة متاحة للجميع (الزائر يحتاج قراءة الإعدادات لعرض الصفحة)
drop policy if exists "settings public read" on public.settings;
create policy "settings public read"
  on public.settings for select
  to anon, authenticated
  using (true);

-- التعديل والإضافة للمستخدم المسجَّل دخوله فقط (المدير)
drop policy if exists "settings admin write" on public.settings;
create policy "settings admin write"
  on public.settings for update
  to authenticated
  using (true) with check (true);

drop policy if exists "settings admin insert" on public.settings;
create policy "settings admin insert"
  on public.settings for insert
  to authenticated
  with check (true);

-- ============================================================
--  بعد تشغيل هذا:
--  1) Authentication ← Users ← Add user  → أنشئ حساب المدير (بريد + كلمة مرور)
--  2) انسخ Project URL و anon public key من: Project Settings ← API
--  3) ضعهما في index.html و admin.html (SUPABASE_URL و SUPABASE_ANON_KEY)
-- ============================================================
