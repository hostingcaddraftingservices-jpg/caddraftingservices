-- 1. In Supabase > Authentication > Users, click "Add user" and create your login.
-- 2. Put the same email below and run this in the SQL Editor.
insert into public.admins (user_id)
select id from auth.users where email = 'you@example.com'
on conflict do nothing;
