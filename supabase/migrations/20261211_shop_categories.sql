-- Shop categories: admins create as many as they like; each product belongs to one.
create table public.shop_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) between 2 and 60),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  description text not null default '' check (length(description) <= 500),
  image_url text check (image_url is null or length(image_url) <= 500),
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index shop_categories_name_ci on public.shop_categories (lower(trim(name)));
create trigger shop_categories_updated before update on public.shop_categories for each row execute function public.set_updated_at();
alter table public.shop_categories enable row level security;
create policy shop_categories_select on public.shop_categories for select using (is_active or (select public.is_admin()));
create policy shop_categories_insert on public.shop_categories for insert with check ((select public.is_admin()));
create policy shop_categories_update on public.shop_categories for update using ((select public.is_admin())) with check ((select public.is_admin()));
create policy shop_categories_delete on public.shop_categories for delete using ((select public.is_admin()));

-- A category with products in it cannot be deleted (products must be moved first).
alter table public.shop_products add column category_id uuid references public.shop_categories(id) on delete restrict;
create index shop_products_category_idx on public.shop_products(category_id, sort_order);
