-- Run with: npm run db:migrate   (idempotent, safe to re-run)

create table if not exists admin_users (
  id            bigint generated always as identity primary key,
  username      text not null unique,
  password_hash text not null,
  created_at    timestamptz not null default now()
);

create table if not exists pages (
  id         bigint generated always as identity primary key,
  slug       text not null unique,
  title      text not null,
  summary    text not null default '',
  body       text not null default '',
  published  boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists site_settings (
  id           int primary key default 1 check (id = 1),
  company_name text not null default 'My Company',
  tagline      text not null default 'Welcome to our website',
  updated_at   timestamptz not null default now()
);

insert into site_settings (id) values (1) on conflict (id) do nothing;
