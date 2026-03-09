-- Run this AFTER you have signed up via the website.
-- Replace the email below with the email you used to sign up.

update profiles
set role = 'platform_admin'
where id = (
  select id from auth.users where email = 'YOUR_EMAIL_HERE'
);
