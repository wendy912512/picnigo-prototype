-- PicniGo 資料庫結構（Supabase / PostgreSQL）
-- 初始資料見 seed.sql

-- 方案
create table public.packs (
  id text primary key,
  name text not null,
  tag text,
  price integer not null check (price >= 0),
  min_people integer not null,
  max_people integer not null,
  description text,
  items text[] not null default '{}',
  food text[] not null default '{}',
  color text,
  sort integer not null default 0
);

-- 野餐地點
create table public.places (
  id text primary key,
  name text not null,
  pet_rule text
);

-- 取件櫃
create table public.lockers (
  id text primary key,
  place_id text not null references public.places(id),
  name text not null,
  dist text
);
create index lockers_place_id_idx on public.lockers(place_id);

-- 每個地點、每個日期的剩餘組數（initial = 示範用的起始組數，可重設）
create table public.availability (
  place_id text not null references public.places(id),
  date_id text not null,
  pick_date date not null,
  remaining integer not null check (remaining >= 0),
  initial integer not null check (initial >= 0),
  primary key (place_id, date_id)
);

-- 訂單（不存姓名、電話、地址等個人資料）
create table public.orders (
  id bigint generated always as identity primary key,
  order_no text not null unique,
  pack_id text not null references public.packs(id),
  people integer not null check (people between 1 and 10),
  date_id text not null,
  start_time text not null,
  place_id text not null references public.places(id),
  method text not null check (method in ('locker', 'store', 'delivery')),
  locker_id text references public.lockers(id),
  duration text not null default '4h',
  addons jsonb not null default '{}'::jsonb,
  total integer not null check (total between 0 and 20000),
  version text not null default 'V1',
  participant text,
  created_at timestamptz not null default now()
);
create index orders_pack_id_idx on public.orders(pack_id);
create index orders_place_id_idx on public.orders(place_id);
create index orders_locker_id_idx on public.orders(locker_id);

-- 使用者測試紀錄（研究者用，只能新增）
create table public.test_sessions (
  id bigint generated always as identity primary key,
  participant text not null,
  version text not null default 'V1',
  completed boolean not null default false,
  duration_s numeric,
  path text,
  pack_id text,
  method text,
  total integer,
  events jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

-- 列層級安全
alter table public.packs enable row level security;
alter table public.places enable row level security;
alter table public.lockers enable row level security;
alter table public.availability enable row level security;
alter table public.orders enable row level security;
alter table public.test_sessions enable row level security;

create policy "公開讀取方案" on public.packs for select to anon, authenticated using (true);
create policy "公開讀取地點" on public.places for select to anon, authenticated using (true);
create policy "公開讀取取件櫃" on public.lockers for select to anon, authenticated using (true);
create policy "公開讀取剩餘組數" on public.availability for select to anon, authenticated using (true);
create policy "公開讀取訂單" on public.orders for select to anon, authenticated using (true);
create policy "可新增測試紀錄" on public.test_sessions for insert to anon, authenticated
  with check (char_length(participant) between 1 and 20 and jsonb_array_length(events) <= 2000);

-- 預約：同一筆交易內扣 1 組並建立訂單；額滿時丟出 sold_out
create or replace function public.book_order(
  p_pack text, p_people integer, p_date text, p_time text, p_place text,
  p_method text, p_locker text, p_duration text, p_addons jsonb, p_total integer,
  p_version text default 'V1', p_participant text default null
) returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_no text;
begin
  update public.availability
     set remaining = remaining - 1
   where place_id = p_place and date_id = p_date and remaining > 0;
  if not found then
    raise exception 'sold_out' using errcode = 'P0001';
  end if;

  loop
    v_no := 'PG' || p_date || '-' || lpad((floor(random() * 9000) + 1000)::int::text, 4, '0');
    exit when not exists (select 1 from public.orders where order_no = v_no);
  end loop;

  insert into public.orders (order_no, pack_id, people, date_id, start_time, place_id, method,
                             locker_id, duration, addons, total, version, participant)
  values (v_no, p_pack, p_people, p_date, p_time, p_place, p_method,
          nullif(p_locker, ''), coalesce(p_duration, '4h'), coalesce(p_addons, '{}'::jsonb),
          p_total, coalesce(p_version, 'V1'), nullif(left(p_participant, 20), ''));
  return v_no;
end;
$$;

-- 測試用：把剩餘組數恢復成起始值（測試面板按「重設」時呼叫）
create or replace function public.reset_demo_availability()
returns void
language sql
security definer
set search_path = ''
as $$
  update public.availability set remaining = initial where remaining <> initial;
$$;

revoke all on function public.book_order(text, integer, text, text, text, text, text, text, jsonb, integer, text, text) from public;
revoke all on function public.reset_demo_availability() from public;
grant execute on function public.book_order(text, integer, text, text, text, text, text, text, jsonb, integer, text, text) to anon, authenticated;
grant execute on function public.reset_demo_availability() to anon, authenticated;
