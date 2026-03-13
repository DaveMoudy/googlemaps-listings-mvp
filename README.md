# Listings Map MVP

Interactive Google Maps listing directory with admin approval workflow. Users submit business listings, admins approve/reject them, and approved listings appear on a synced map + sidebar.

## Features

- **Interactive Map** -- Google Maps with clickable markers for each approved listing
- **Synced Sidebar** -- List of listings that syncs with the map (click item to pan/zoom)
- **Submission Form** -- Public form to submit new listings (name, address, category, description)
- **Admin Panel** -- Auth-protected dashboard to approve, reject, or reset listings
- **Metro Distance** -- Automatically calculates distance to nearest metro/transit station
- **Geocoding** -- Addresses are automatically converted to coordinates via Google Geocoding API
- **Responsive** -- Works on desktop and mobile

## Tech Stack

- **Next.js 14** (App Router, TypeScript)
- **Google Maps JavaScript API** via `@react-google-maps/api`
- **Supabase** (PostgreSQL + Auth)
- **Tailwind CSS**
- **Vercel-ready**

## Setup

### 1. Clone and install

```bash
git clone <repo-url>
cd googlemaps-listings-mvp
npm install
```

### 2. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run the contents of `supabase/schema.sql`
3. Go to **Authentication > Users > Add User** and create an admin account (email + password)
4. Copy your project URL, anon key, and service role key from **Settings > API**

### 3. Set up Google Maps

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Enable these APIs:
   - Maps JavaScript API
   - Geocoding API
   - Places API
3. Create an API key and restrict it to these APIs

### 4. Configure environment

```bash
cp .env.example .env.local
```

Fill in your keys:

```env
GOOGLE_MAPS_API_KEY=AIza...
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=AIza...
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
```

> Note: `GOOGLE_MAPS_API_KEY` is used server-side (geocoding, Places). `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` is used client-side (map rendering). They can be the same key or separate keys with different restrictions.

### 5. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Pages

| Route | Description |
|-------|-------------|
| `/` | Main map view with sidebar |
| `/submit` | Public listing submission form |
| `/admin` | Admin panel (requires Supabase auth) |

## API Routes

| Method | Route | Description |
|--------|-------|-------------|
| `GET` | `/api/listings` | Fetch approved listings |
| `POST` | `/api/listings` | Submit new listing (auto-geocodes + finds nearest metro) |
| `PATCH` | `/api/admin/listings` | Update listing status (requires auth) |
| `DELETE` | `/api/admin/listings?id=<uuid>` | Delete a listing (requires auth) |

## Deployment (Vercel)

1. Push to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add all environment variables from `.env.example`
4. Deploy

## Project Structure

```
src/
  app/
    page.tsx          # Map + sidebar (main page)
    submit/page.tsx   # Listing submission form
    admin/page.tsx    # Admin dashboard with auth
    api/
      listings/       # Public listing endpoints
      admin/listings/ # Protected admin endpoints
  components/
    MapView.tsx       # Google Maps with markers + info windows
    MapProvider.tsx   # LoadScript wrapper
    ListingSidebar.tsx # Synced listing list
    SubmitForm.tsx    # Listing submission form
    AdminPanel.tsx    # Admin listing management
  lib/
    supabase.ts       # Supabase client setup
    geocode.ts        # Google Geocoding API
    metro.ts          # Nearest metro station finder
  types/
    listing.ts        # TypeScript types
supabase/
  schema.sql          # Database schema + RLS policies
```
