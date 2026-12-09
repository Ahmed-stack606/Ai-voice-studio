-- VOXORA AI: private user-owned project history.
-- Apply only after the Supabase project has been activated.

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 160),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.generations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid references public.projects(id) on delete set null,
  input_text text not null check (char_length(input_text) between 1 and 4000),
  voice text not null,
  provider text not null default 'openai',
  status text not null default 'completed' check (status in ('queued', 'processing', 'completed', 'failed')),
  audio_path text,
  duration_ms integer check (duration_ms is null or duration_ms >= 0),
  created_at timestamptz not null default now()
);

create index if not exists projects_user_created_idx on public.projects(user_id, created_at desc);
create index if not exists generations_user_created_idx on public.generations(user_id, created_at desc);
create index if not exists generations_project_idx on public.generations(project_id);

alter table public.projects enable row level security;
alter table public.generations enable row level security;

drop policy if exists "Users can view their own projects" on public.projects;
create policy "Users can view their own projects" on public.projects
  for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "Users can create their own projects" on public.projects;
create policy "Users can create their own projects" on public.projects
  for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "Users can update their own projects" on public.projects;
create policy "Users can update their own projects" on public.projects
  for update to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
drop policy if exists "Users can delete their own projects" on public.projects;
create policy "Users can delete their own projects" on public.projects
  for delete to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "Users can view their own generations" on public.generations;
create policy "Users can view their own generations" on public.generations
  for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "Users can create their own generations" on public.generations;
create policy "Users can create their own generations" on public.generations
  for insert to authenticated with check (
    (select auth.uid()) = user_id
    and (
      project_id is null or exists (
        select 1 from public.projects p
        where p.id = project_id and p.user_id = (select auth.uid())
      )
    )
  );
drop policy if exists "Users can update their own generations" on public.generations;
create policy "Users can update their own generations" on public.generations
  for update to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
drop policy if exists "Users can delete their own generations" on public.generations;
create policy "Users can delete their own generations" on public.generations
  for delete to authenticated using ((select auth.uid()) = user_id);

-- Supabase projects created after the Data API exposure change may require
-- explicit grants in addition to RLS policies.
grant select, insert, update, delete on public.projects to authenticated;
grant select, insert, update, delete on public.generations to authenticated;
