# CAD Drafting Services: website and admin panel

Next.js 16, Tailwind CSS 4, and Supabase. Needs Node.js 20.9 or newer.

## 1. Try it on your computer

```bash
npm install
npm run dev
```

- Website: http://localhost:3000
- Admin panel: http://localhost:3000/admin

Without Supabase the admin panel runs in **test mode**: no login, and changes are saved only on this computer (in the `.data` folder). It works only with `npm run dev`.

## 2. Connect Supabase

1. Create a project at supabase.com.
2. Open **SQL Editor**, paste all of `supabase/schema.sql`, and run it.
3. Open **Authentication > Users > Add user** and create your login. Choose a strong password.
4. Put the same email in `supabase/make-admin.sql` and run it in the SQL Editor.
5. Open **Authentication > Sign In / Providers** and turn off new sign-ups.
6. Copy `.env.example` to `.env.local` and fill in the project URL and the anon (or publishable) key from **Project Settings > API**. Never use the service_role or secret key here.
7. Restart `npm run dev`, open `/admin`, sign in, and click **Import starter content**. It copies all services, posts, and settings into Supabase.

Changes from test mode are not copied. Connect Supabase before you start writing real content.

## 3. Go live

Add the three values from `.env.local` to your hosting, with `NEXT_PUBLIC_SITE_URL` set to your real address. Then run `npm run build` and `npm start`, or deploy to Vercel. On Vercel, uploads through the admin panel are limited to about 4.5 MB per image.

## Admin panel

| Menu | What you can do |
| --- | --- |
| Services | Text, images, questions, SEO, and **one of 4 page designs** per service |
| Blog posts | Full editor, drafts, scheduling, cover image, featured post, SEO score |
| Home page | One of 4 home designs, slides, numbers, reviews, industries, and more |
| Mega menu | Columns, links, the box on the right, and the other header links |
| Page SEO, Redirects | Titles, descriptions, Google codes, old addresses |
| Images | Upload, copy address, delete |
| Enquiries | Messages from the contact forms |
| Company details | Logo, phone, email, footer, social links |

The website updates right after you save. A scheduled post appears within 5 minutes of its time.

## Code

- `app/(site)`: public pages. `app/admin`: admin panel. `app/api`: API routes.
- `components/service/Design1.tsx` to `Design4.tsx`: the four service designs
- `components/homes`: the four home designs
- `components/site/Header.tsx`: header and mega menu
- `app/globals.css`: colors, taken from the logo
- `lib/cms`: content types, starter content, validation, and database access

## Security

- Every admin page and API route checks the login, and the database rules check it again.
- Visitors can read only published content and can only send enquiries.
- Text from the editor is cleaned before it is saved. Uploads are re-encoded, so only real images are stored.
