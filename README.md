# Yoga classes website

A plain HTML, CSS and JavaScript site with a Supabase database (project `yoga-classes`). There is nothing to install.

- `index.html`: the website
- `admin.html`: sign in to see enquiries, add photos and videos, and edit contact details and social links
- `js/classes.js`: the class descriptions

## Set up the admin login (once)
1. In Supabase, open the `yoga-classes` project, then **Authentication > Users > Add user > Create new user**.
2. Enter your email and a strong password, and tick **Auto Confirm User**.
3. In **SQL Editor**, run this with your email:

```sql
insert into public.admins (user_id)
select id from auth.users where email = 'you@example.com';
```

Only people in the `admins` table can see enquiries or change the site.

## Limits
50 photos per category, 50 MB per uploaded video. For longer videos, use YouTube and add the link.
