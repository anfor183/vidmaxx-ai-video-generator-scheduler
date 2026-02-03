-- Create a table for public profiles
create table users (
  id text primary key, -- Clerk User ID (Text, NOT UUID)
  name text,
  email text,
  image_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Set up Row Level Security (RLS)
alter table users enable row level security;

create policy "Public profiles are viewable by everyone." on users
  for select using (true);

-- Allow the Service Role (Webhook) to insert/update
create policy "Service role can do everything." on users
  using (true)
  with check (true);
