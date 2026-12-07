-- Somali Online Market: independent marketplace schema
create extension if not exists pgcrypto;

create type public.user_role as enum ('customer','seller','admin');
create type public.shop_status as enum ('pending_payment','pending_review','active','suspended','rejected');
create type public.subscription_status as enum ('pending','active','expired','rejected');
create type public.order_status as enum ('new','accepted','processing','ready','completed','cancelled');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  phone text,
  role public.user_role not null default 'customer',
  created_at timestamptz not null default now()
);

create table public.shops (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null unique references public.profiles(id) on delete cascade,
  name text not null,
  description text,
  phone text not null,
  city text,
  district text,
  category text,
  status public.shop_status not null default 'pending_payment',
  created_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  shop_id uuid not null references public.shops(id) on delete cascade,
  name text not null,
  description text,
  price numeric(12,2) not null check (price >= 0),
  currency text not null default 'USD',
  image_url text,
  category text,
  stock_quantity integer not null default 0 check (stock_quantity >= 0),
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  shop_id uuid not null references public.shops(id) on delete cascade,
  amount numeric(8,2) not null default 10 check (amount = 10),
  currency text not null default 'USD',
  status public.subscription_status not null default 'pending',
  starts_at timestamptz,
  ends_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.rent_payments (
  id uuid primary key default gen_random_uuid(),
  subscription_id uuid not null references public.subscriptions(id) on delete cascade,
  shop_id uuid not null references public.shops(id) on delete cascade,
  amount numeric(8,2) not null default 10 check (amount = 10),
  method text not null default 'EVC Plus',
  receiver_number text not null default '616440642',
  transaction_reference text not null,
  payer_phone text,
  proof_url text,
  status text not null default 'pending' check (status in ('pending','verified','rejected')),
  verified_by uuid references public.profiles(id),
  verified_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  shop_id uuid not null references public.shops(id),
  customer_id uuid references public.profiles(id),
  customer_name text not null,
  customer_phone text not null,
  delivery_address text,
  notes text,
  status public.order_status not null default 'new',
  total numeric(12,2) not null default 0,
  created_at timestamptz not null default now()
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid not null references public.products(id),
  quantity integer not null check (quantity > 0),
  unit_price numeric(12,2) not null check (unit_price >= 0)
);

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin') $$;

alter table public.profiles enable row level security;
alter table public.shops enable row level security;
alter table public.products enable row level security;
alter table public.subscriptions enable row level security;
alter table public.rent_payments enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

create policy "profiles read own or admin" on public.profiles for select to authenticated
using (id = auth.uid() or public.is_admin());
create policy "profiles update own basic" on public.profiles for update to authenticated
using (id = auth.uid() or public.is_admin()) with check (id = auth.uid() or public.is_admin());

create policy "public read active shops" on public.shops for select
using (status = 'active' or owner_id = auth.uid() or public.is_admin());
create policy "seller create own shop" on public.shops for insert to authenticated
with check (owner_id = auth.uid());
create policy "seller update own shop" on public.shops for update to authenticated
using (owner_id = auth.uid() or public.is_admin())
with check (owner_id = auth.uid() or public.is_admin());

create policy "public read published products from active shops" on public.products for select
using (is_published = true and exists (select 1 from public.shops s where s.id = shop_id and s.status = 'active')
or exists (select 1 from public.shops s where s.id = shop_id and s.owner_id = auth.uid())
or public.is_admin());
create policy "seller insert products in own shop" on public.products for insert to authenticated
with check (exists (select 1 from public.shops s where s.id = shop_id and s.owner_id = auth.uid()));
create policy "seller update products in own shop" on public.products for update to authenticated
using (exists (select 1 from public.shops s where s.id = shop_id and s.owner_id = auth.uid()) or public.is_admin())
with check (exists (select 1 from public.shops s where s.id = shop_id and s.owner_id = auth.uid()) or public.is_admin());
create policy "seller delete products in own shop" on public.products for delete to authenticated
using (exists (select 1 from public.shops s where s.id = shop_id and s.owner_id = auth.uid()) or public.is_admin());

create policy "seller read own subscriptions" on public.subscriptions for select to authenticated
using (exists (select 1 from public.shops s where s.id = shop_id and s.owner_id = auth.uid()) or public.is_admin());
create policy "seller create subscription for own shop" on public.subscriptions for insert to authenticated
with check (exists (select 1 from public.shops s where s.id = shop_id and s.owner_id = auth.uid()));
create policy "admin update subscriptions" on public.subscriptions for update to authenticated
using (public.is_admin()) with check (public.is_admin());

create policy "seller read own rent payments" on public.rent_payments for select to authenticated
using (exists (select 1 from public.shops s where s.id = shop_id and s.owner_id = auth.uid()) or public.is_admin());
create policy "seller submit rent payment" on public.rent_payments for insert to authenticated
with check (exists (select 1 from public.shops s where s.id = shop_id and s.owner_id = auth.uid()) and status = 'pending');
create policy "admin verify rent payment" on public.rent_payments for update to authenticated
using (public.is_admin()) with check (public.is_admin());

create policy "public create orders" on public.orders for insert
with check (true);
create policy "shop owner or admin read orders" on public.orders for select to authenticated
using (exists (select 1 from public.shops s where s.id = shop_id and s.owner_id = auth.uid()) or customer_id = auth.uid() or public.is_admin());
create policy "shop owner or admin update orders" on public.orders for update to authenticated
using (exists (select 1 from public.shops s where s.id = shop_id and s.owner_id = auth.uid()) or public.is_admin())
with check (exists (select 1 from public.shops s where s.id = shop_id and s.owner_id = auth.uid()) or public.is_admin());

create policy "order items visible with order" on public.order_items for select
using (exists (select 1 from public.orders o where o.id = order_id and
  (o.customer_id = auth.uid() or public.is_admin() or exists (select 1 from public.shops s where s.id = o.shop_id and s.owner_id = auth.uid()))));
create policy "create order items" on public.order_items for insert
with check (exists (select 1 from public.orders o where o.id = order_id));
