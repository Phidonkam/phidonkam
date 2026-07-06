# PHIDONKAM Phase 10 Launch Checklist

## Authentication
- [ ] Customer registration creates a customer profile.
- [ ] Provider registration creates pending provider profile.
- [ ] Login redirects by role.
- [ ] Blocked users land on the blocked account page.
- [ ] Password reset email sends successfully.

## Firestore and Storage Rules
- [ ] Users cannot edit their own role or approval status.
- [ ] Providers can only manage their own services.
- [ ] Customers can only create/read their own bookings.
- [ ] Admin can approve providers, services, KYC, and reviews.
- [ ] KYC and fraud evidence files are private to owner/admin.
- [ ] Service images remain publicly readable.

## Public Marketplace
- [ ] Home page loads categories, locations, and services.
- [ ] Service search/filter/sort works.
- [ ] Service details page handles missing images.
- [ ] SEO pages for location/category/category-location work.
- [ ] Report service/provider/review routes work.

## Customer Workflow
- [ ] Customer can book a service.
- [ ] Customer can cancel pending/accepted booking.
- [ ] Favorites and saved searches work.
- [ ] Customer can review only completed bookings.
- [ ] Customer dashboard insights load.

## Provider Workflow
- [ ] Provider can add/edit/delete services.
- [ ] Provider can upload service images, max 5.
- [ ] Provider can submit services for admin approval.
- [ ] Provider can manage bookings.
- [ ] Provider can upload KYC documents.
- [ ] Provider insights load without crashing.

## Admin Workflow
- [ ] Admin dashboard shows real stats.
- [ ] Provider approval/rejection/suspension works.
- [ ] Service approval/rejection/featured workflow works.
- [ ] KYC approval/rejection works.
- [ ] Review moderation works.
- [ ] Fraud report workflow works.
- [ ] Analytics dashboard loads.
- [ ] Business reports export CSV.
- [ ] Security audit and backup pages are available.

## Notifications and Audit Logs
- [ ] Notification center loads for each role.
- [ ] Mark all read works.
- [ ] Audit log page loads.
- [ ] Critical admin actions create audit logs where implemented.

## Mobile Responsiveness
- [ ] 320px no horizontal scroll.
- [ ] 360px no horizontal scroll.
- [ ] 375px no horizontal scroll.
- [ ] 390px no horizontal scroll.
- [ ] 414px no horizontal scroll.
- [ ] 425px no horizontal scroll.
- [ ] 768px layout is readable.
- [ ] Desktop layout is readable.

## Performance and Cost
- [ ] Heavy list pages use limits or filters where possible.
- [ ] Images lazy-load.
- [ ] Dashboards avoid duplicate reads.
- [ ] Firestore indexes are deployed.
- [ ] Bundle builds successfully.

## Deployment
- [ ] `.env` created from `.env.example`.
- [ ] Firebase Auth Email/Password enabled.
- [ ] Firestore enabled.
- [ ] Storage enabled.
- [ ] Hosting initialized.
- [ ] `npm install` succeeds.
- [ ] `npm run build` succeeds.
- [ ] `npm run preview` opens correctly.
- [ ] `firebase deploy --only hosting` succeeds.
