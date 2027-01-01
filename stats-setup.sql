-- ============================================================
--  جدول الإحصائيات (الزيارات والمبيعات)
--  شغّله مرّة واحدة في Supabase ← SQL Editor ثم اضغط RUN.
-- ============================================================

create table if not exists public.events (
  id          bigserial primary key,
  type        text not null,          -- 'visit' أو 'sale'
  product_id  text,                   -- معرّف المنتج (فارغ لزيارة الموقع)
  created_at  timestamptz not null default now()
);

create index if not exists events_type_idx on public.events(type);
create index if not exists events_prod_idx on public.events(product_id);

-- الصلاحيات
grant usage on schema public to anon, authenticated;
grant select, insert on public.events to anon, authenticated;
grant usage, select on sequence public.events_id_seq to anon, authenticated;

-- حماية الصفوف (RLS): الزوّار يضيفون أحداثاً، والقراءة للإحصائيات
alter table public.events enable row level security;

drop policy if exists "events insert" on public.events;
create policy "events insert" on public.events for insert to anon, authenticated with check (true);

drop policy if exists "events read" on public.events;
create policy "events read" on public.events for select to anon, authenticated using (true);
