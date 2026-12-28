-- Stores website enquiries. Visitors can add one but cannot read any.
create table public.enquiries (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 100),
  phone text not null check (char_length(phone) between 6 and 30),
  class text not null check (char_length(class) <= 100),
  format text not null check (char_length(format) <= 50),
  message text check (char_length(message) <= 1000)
);
alter table public.enquiries enable row level security;
revoke all on public.enquiries from anon, authenticated;
grant insert (name, phone, class, format, message) on public.enquiries to anon;
create policy "Visitors can send an enquiry" on public.enquiries for insert to anon with check (true);
