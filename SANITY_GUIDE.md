# Sanity guide (plain English)

## What Sanity is, in one paragraph
Sanity is the **content panel** for the Ecolara website. Think of it as a control room that lives at
`yoursite.com/studio`. Your team logs in, types text, uploads photos and presses Publish. The website then
shows that content automatically, usually within a minute. Nobody has to touch code to add a blog post,
change the student count or add a new school's photos.

The code only decides **how** things look. Sanity holds **what** they say.

## What is connected to what

| In the panel (/studio) | Where it shows on the website |
|---|---|
| **Site settings** | Student count, schools, partners and year (home hero + impact section + our-story text), email, phone, location and social icons (footer) |
| **Outreach reports** | The Impact page, each school's own page, and the three photo-slideshow cards under "Stories from the field" on the home page |
| **Insights > Blog posts** | Insights > Blog, plus the "latest" strip on the home page |
| **Insights > Research and papers** | Insights > Research, plus the home strip |
| **Insights > Comics** | Insights > Comics, plus the home strip |
| **Insights > Books** | Insights > Books |
| **Insights > New releases** | Insights > New releases |
| **Labs: Games** | Labs > Games |

Every field in the panel has grey help text saying where it appears.

## The three things you will do most

### 1. Change the student number (or any headline number)
Panel > **Site settings** > "Total students reached" > type `500+` > **Publish**.
It updates the home hero, the impact section and the Our Story text together. It is never hard-coded.

### 2. Add a school's photos
Panel > **Outreach reports** > **+** > fill in title, school name, date, students reached, a short summary >
drag photos into **Photo gallery** > **Publish**.
- **One report per school.** Never merge schools.
- The **first 4 photos** become the slideshow on the home page, so put the best ones first (drag to reorder).
- Add a caption to each photo. It doubles as the description for blind and low-vision visitors.
- Only upload photos the school has given **written consent** for.
- No need to resize photos. Sanity resizes them for every screen.

Once a report exists for a school, it replaces the built-in placeholder card for that school automatically.
The three most recent reports show on the home page.

### 3. Publish a blog post, report or comic
Panel > **Insights** > pick the type > **+** > fill it in > **Publish**.
The three newest across blog, research and comics appear on the home page. Until at least one is published,
the home page hides that whole strip instead of showing empty cards.

## One-time setup (about 10 minutes)
1. Go to **sanity.io**, sign in and create a project (free plan is fine). Name it "Ecolara". Create a dataset called `production`.
2. Copy the **Project ID** (looks like `ab12cd34`).
3. In this folder: `cp .env.example .env.local`, then paste the ID after `NEXT_PUBLIC_SANITY_PROJECT_ID=`.
4. Run `npm install` then `npm run dev`, and open `http://localhost:3000/studio`. Log in with the same account.
5. In sanity.io > your project > **API > CORS origins**, add `http://localhost:3000` and later your live address
   (e.g. `https://ecolara.online`), both with **Allow credentials** ticked.
6. In **Vercel** > project > Settings > Environment Variables, add the same two variables
   (`NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`) and redeploy.
7. Open `/studio` > **Site settings**, fill it in (add your social links) and Publish.
8. Invite teammates in sanity.io > your project > **Members**.

## If something does not show up
- Did you press **Publish**? (A draft is invisible to the website.)
- Wait about a minute. The site re-checks the panel every 60 seconds.
- Reports and posts need a **slug**. Click **Generate** next to Web address.
- Panel says "missing project ID"? Step 3 above was skipped.
- Social icons missing from the footer? That is correct until you paste the links in Site settings.

## What lives in the code (for developers)
- `sanity/schemas/index.ts`: every content type and its help text.
- `sanity/structure.ts`: the left sidebar of the panel. Site settings is a single-page "singleton".
- `lib/sanity.ts`: client plus `hasSanity` flag. `q()` returns a fallback if Sanity is unreachable, so the site never breaks.
- `lib/settings.ts`: Site settings with safe defaults (`500+`, etc.).
- `lib/home.ts`: home page queries (stories from outreach reports, latest from Insights).
- `lib/photos.ts`: the built-in placeholder photos and which school they belong to.
