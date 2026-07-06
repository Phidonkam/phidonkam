# PHIDONKAM — Meghalaya Local Service Marketplace

PHIDONKAM is a React + Firebase marketplace MVP for connecting customers in Meghalaya with trusted local service providers.

## Phase 10 Status

This codebase includes the Phase 1–10 MVP foundation:

- Public marketplace pages
- Authentication and role-based dashboards
- Customer bookings, favorites, saved searches, recently viewed, and reviews
- Provider dashboard, service CRUD, image uploads, KYC, business hours, and booking management
- Admin dashboard, provider approval, service approval, KYC review, review moderation, fraud reports, trust and safety, audit logs
- SEO landing pages for categories and locations
- Notifications, error boundary, Firebase Hosting setup, indexes, and launch documentation
- Phase 10 additions: analytics dashboard, business report exports, provider/customer insights, global error logging, security audit page, backup/recovery page, and final launch checklist

## Tech Stack

- React + Vite
- Tailwind CSS
- Firebase Authentication
- Cloud Firestore
- Firebase Storage
- Firebase Hosting
- React Router
- React Hook Form + Zod

## Architecture

```text
src/
  app/                 Firebase and router setup
  components/          Reusable UI by domain
  context/             AuthContext
  data/                Local seed fallback data
  pages/               Public, customer, provider, admin pages
  services/            Firestore, Storage, analytics, reports, notifications
  utils/               SEO, formatting, slug, WhatsApp helpers
  validations/         Zod schemas
```

## Firebase Collections

Core collections used by the MVP:

- `users`
- `services`
- `bookings`
- `reviews`
- `favorites`
- `favoriteProviders`
- `savedSearches`
- `recentlyViewedServices`
- `providerKycDocuments`
- `fraudReports`
- `notifications`
- `auditLogs`
- `clientErrorLogs`
- `categories`
- `locations`

## Storage Structure

```text
services/{providerId}/{serviceId}/{fileName}
kyc/{providerId}/{documentId}/{fileName}
fraudReports/{reporterId}/{reportId}/{fileName}
```

Service images are public. KYC and fraud evidence are private to the owner and admin.

## Role Permissions

### Customer

- Browse services
- Create bookings
- Cancel own pending/accepted bookings
- Favorite services/providers
- Save searches
- Submit reviews for completed bookings
- Submit fraud reports

### Provider

- Create and manage own services
- Upload service images
- Submit services for approval
- Manage assigned bookings
- Upload and track KYC documents
- View provider insights

### Admin

- Approve/reject/suspend providers
- Approve/reject/suspend services
- Feature services
- Review KYC documents
- Moderate reviews
- Manage fraud reports
- View analytics, audit logs, reports, users, trust and safety

## Environment Setup

Create `.env` from `.env.example`:

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

Do not hardcode real Firebase credentials inside source files.

## Firebase Setup

Enable these Firebase services:

1. Authentication → Email/Password
2. Firestore Database
3. Storage
4. Hosting

Deploy rules and indexes:

```bash
firebase deploy --only firestore:rules,storage
firebase deploy --only firestore:indexes
```

Deploy hosting:

```bash
npm run build
firebase deploy --only hosting
```

## Create First Admin

1. Register a normal user.
2. Open Firestore → `users/{uid}`.
3. Set:

```json
{
  "role": "admin",
  "status": "active"
}
```

For a future production hardening step, move admin authorization to Firebase custom claims.

## Run Locally

```bash
npm install
npm run dev
```

## Build and Preview

```bash
npm run build
npm run preview
```

## Phase 10 Analytics

Admin route:

```text
/admin/analytics
```

Shows daily/weekly/monthly users, provider/customer growth, bookings, popular categories, popular locations, top providers, viewed services, ratings, KYC approvals, review approvals, and fraud trends.

## Business Reports

Admin route:

```text
/admin/reports
```

Exports CSV / Excel-compatible CSV for:

- Bookings
- Providers
- Customers
- Reviews
- Fraud reports
- KYC
- Services

## Error Monitoring

The global error boundary logs render errors to `clientErrorLogs` and shows a friendly recovery UI. For a future mobile app, use Firebase Crashlytics.

## Backup Strategy

See `/admin/backup-recovery` for operational guidance. Recommended production approach:

- Schedule Firestore exports to a locked GCS bucket.
- Back up Storage buckets with lifecycle rules.
- Store environment variables in a secure password manager.
- Keep at least two admin accounts.
- Test restore procedures in a staging Firebase project.

## Firebase Cost Optimization Notes

- Dashboard previews use limited reads where practical.
- Client-side filtering is acceptable for MVP seed/small datasets, but high-traffic search should move to Algolia or Typesense.
- Use pagination for large admin lists before public scaling.
- Avoid repeated dashboard reloads by caching or moving summary counts to Cloud Functions later.
- Use Firebase indexes from `firestore.indexes.json`.

## Known MVP Limitations

- No payment system yet.
- No real-time chat yet.
- No push notifications yet.
- SEO is SPA-based; advanced SEO may require prerendering, SSR, or Next.js later.
- Admin authorization currently depends on Firestore role unless custom claims are added.
- Search is basic Firestore/client-side search; Algolia/Typesense can be added later.
- Some side effects like notification creation and audit logs are app-level; Cloud Functions are recommended for stricter production guarantees.

## Final Launch Checklist

See `LAUNCH_CHECKLIST.md`.
"# phidonkam" 
