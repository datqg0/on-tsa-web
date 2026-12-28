-- Migration: Tạo bảng lưu tiến độ học tập ÔnTSA.vn trên Supabase Postgres (kèm RLS chặt chẽ)
-- Project: on-tsa-web (pftyxqfwknyqaraxrcol)

create table if not exists public.user_progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text,
  display_name text,
  progress jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

comment on table public.user_progress is 'Tiến độ học tập ÔnTSA.vn theo từng tài khoản (không lưu API key AI).';

create or replace function public.set_user_progress_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists trg_user_progress_updated_at on public.user_progress;
create trigger trg_user_progress_updated_at
  before update on public.user_progress
  for each row
  execute function public.set_user_progress_updated_at();

alter table public.user_progress enable row level security;

revoke all on table public.user_progress from anon;
revoke all on table public.user_progress from public;
grant select, insert, update, delete on table public.user_progress to authenticated;

drop policy if exists "Users read own progress" on public.user_progress;
create policy "Users read own progress"
  on public.user_progress
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users insert own progress" on public.user_progress;
create policy "Users insert own progress"
  on public.user_progress
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users update own progress" on public.user_progress;
create policy "Users update own progress"
  on public.user_progress
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users delete own progress" on public.user_progress;
create policy "Users delete own progress"
  on public.user_progress
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);
