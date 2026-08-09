# Divine Netcare — Frontend

Next.js 14 (App Router) + TypeScript + Tailwind + shadcn/ui frontend for the multi-tenant staff attendance & management system. Orange/white premium theme, fully responsive.

## Stack
- Next.js App Router, TypeScript
- Tailwind CSS with CSS-variable theming (see `src/app/globals.css` for the orange/white palette)
- shadcn/ui-style components built on Radix primitives (`src/components/ui`) — same conventions as `npx shadcn add`, so you can keep using the shadcn CLI to add more components later
- Client-side auth via JWT stored in `localStorage`, hydrated through `AuthProvider` (`src/lib/auth-context.tsx`)
- Sonner for toasts, Lucide for icons

## Structure
```
src/
  app/
    page.tsx                 landing page (marketing site)
    login/, forgot-password/, reset-password/    auth flows
    admin/                    admin dashboard (staff CRUD, attendance, hospital settings, profile)
    staff-portal/             staff dashboard (clock in/out, my attendance, profile)
  components/
    ui/                       shadcn-style primitives (button, card, dialog, table, select, ...)
    layout/                   sidebar, topbar, dashboard shell (auth-gated, role-gated)
    landing/                  navbar, hero, features, how-it-works, faq, cta, footer
    shared/                   stat-card, status-badge, password-input, profile-view, empty-state
  lib/
    api.ts                    fetch wrapper, attaches JWT, throws ApiClientError
    auth-context.tsx          session state, login/logout, role-aware redirects
    utils.ts                  cn(), date/time formatting, initials
  hooks/
    use-geolocation.ts        wraps navigator.geolocation for clock-in/out
```

## Getting started

```bash
cp .env.example .env.local     # set NEXT_PUBLIC_API_URL to your backend URL
npm install
npm run dev                     # http://localhost:3000
```

## Key UX flows
- **Landing page** (`/`) — fully responsive marketing site: hero, features, how-it-works, FAQ, CTA.
- **Login** (`/login`) — hospital ID (slug) + email + password. No self-registration.
- **Forgot / reset password** — `/forgot-password` requests a reset link by email; `/reset-password?token=...` consumes it.
- **Forced password change** — if the API returns `mustChangePassword: true` (e.g. right after an admin invite), the dashboard shell redirects to the profile page with a `?forcePasswordChange=1` banner until the user sets their own password.
- **Admin dashboard** (`/admin/*`) — overview stats, staff CRUD (add/edit/deactivate/remove), attendance table with day/week/month/year/custom filters + CSV export, hospital geofence settings (lat/lng/radius, with a "use current location" button), profile.
- **Staff dashboard** (`/staff-portal/*`) — one-tap clock in/out (reads device GPS via `useGeolocation`, sends it to the API, and surfaces the server's accept/reject message — e.g. "you're 320m away, must be within 150m"), attendance history, profile.

## Design notes
- Theme colors live entirely in CSS variables (`globals.css`) so re-theming later is a one-file change — `--primary` is the orange brand color, everything else derives from it.
- All dashboard pages are client components that gate on `useAuth()` + role checks in `DashboardShell`, so directly visiting `/admin/*` as a STAFF user (or vice versa) redirects to the correct portal.
- Every list/table has loading (`Skeleton`), empty (`EmptyState`), and populated states — no blank screens.

## Recommendations to make this stand out further
- Add a live map preview (e.g. Leaflet/Mapbox) on the hospital settings page so admins can visually confirm the geofence radius instead of typing raw coordinates.
- Add push/browser notifications reminding staff to clock out.
- Add a lightweight admin analytics chart (attendance rate over time) using `recharts`, already included as a dependency.
- Progressive Web App support (installable, works offline for viewing last-synced attendance) would suit ward staff using shared tablets.
