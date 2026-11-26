-- Bússola: cole tudo isto no Supabase → SQL Editor → New query → Run.
create table if not exists public.items (
  user_id    uuid        not null default auth.uid() references auth.users on delete cascade,
  id         text        not null,
  kind       text        not null,
  data       jsonb       not null default '{}'::jsonb,
  deleted    boolean     not null default false,
  updated_at timestamptz not null default now(),
  synced_at  timestamptz not null default now(),
  primary key (user_id, id)
);
create index if not exists items_user_synced on public.items (user_id, synced_at);

-- Cada pessoa só enxerga e altera os próprios dados
alter table public.items enable row level security;
drop policy if exists "dono le e escreve" on public.items;
create policy "dono le e escreve" on public.items
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Marca a hora do servidor em cada gravação (usado para sincronizar)
create or replace function public.items_touch() returns trigger language plpgsql as $$
begin new.synced_at := now(); return new; end $$;
drop trigger if exists items_touch on public.items;
create trigger items_touch before insert or update on public.items
  for each row execute function public.items_touch();
