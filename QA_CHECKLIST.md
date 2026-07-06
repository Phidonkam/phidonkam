# PHIDONKAM MVP QA Checklist

## Auth Tests

- [ ] Register customer account
- [ ] Register provider account
- [ ] Login with valid credentials
- [ ] Show friendly error for invalid credentials
- [ ] Forgot password sends reset email
- [ ] Logout works
- [ ] Blocked user sees blocked page
- [ ] Guest protected routes redirect to login

## Public Marketplace Tests

- [ ] Home page loads without console errors
- [ ] Services listing loads approved services
- [ ] Search filters by keyword
- [ ] Category filter works
- [ ] Location filter works
- [ ] Available now filter works
- [ ] Sort options work
- [ ] Service details page opens
- [ ] Service gallery thumbnail click updates preview
- [ ] Report service/provider/review routes load
- [ ] 404 page displays for unknown routes

## SEO Page Tests

- [ ] `/meghalaya/shillong` loads location SEO page
- [ ] `/categories/electrician` loads category SEO page
- [ ] `/locations/shillong` loads location alias page
- [ ] `/meghalaya/shillong/electrician` loads category-location page
- [ ] Browser title updates
- [ ] Meta description updates

## Customer Tests

- [ ] Customer dashboard loads stats
- [ ] Customer creates booking from service details
- [ ] Customer bookings list loads
- [ ] Booking detail page loads
- [ ] Customer cancels pending/accepted booking
- [ ] Customer favorites service
- [ ] Customer favorites provider
- [ ] Customer saves search
- [ ] Recently viewed page loads
- [ ] Customer submits review after completed booking
- [ ] Customer reviews page loads

## Provider Tests

- [ ] Provider dashboard loads stats
- [ ] Provider creates draft service
- [ ] Provider submits service for approval
- [ ] Provider edits own service only
- [ ] Provider uploads max 5 service images
- [ ] Provider deletes image
- [ ] Provider sets primary image
- [ ] Business hours editor saves data
- [ ] Provider bookings list loads
- [ ] Provider accepts booking
- [ ] Provider rejects booking with reason
- [ ] Provider marks booking completed
- [ ] Provider KYC page loads
- [ ] Provider uploads KYC document
- [ ] Provider sees rejected KYC remarks

## Admin Tests

- [ ] Admin dashboard shows real stats
- [ ] Admin provider queue loads
- [ ] Admin approves provider
- [ ] Admin rejects provider with reason
- [ ] Admin suspends/reactivates provider
- [ ] Admin service queue loads
- [ ] Admin approves service
- [ ] Admin rejects service with reason
- [ ] Admin marks service featured
- [ ] Admin KYC review loads
- [ ] Admin approves/rejects KYC
- [ ] Admin review moderation loads
- [ ] Admin approves/rejects review
- [ ] Admin fraud reports load
- [ ] Admin resolves/rejects fraud report
- [ ] Admin users page loads
- [ ] Admin blocks/unblocks user
- [ ] Admin audit logs page loads

## Notification Tests

- [ ] Notification bell renders in dashboard
- [ ] Notification center route loads
- [ ] Unread badge displays count
- [ ] Mark notification read works
- [ ] Mark all read works

## Firebase Rules Tests

- [ ] Guest cannot read private dashboards
- [ ] Public reads only approved/published services
- [ ] Provider can edit only own services
- [ ] Provider cannot approve own service
- [ ] Customer can read only own bookings
- [ ] Provider can read assigned bookings
- [ ] Admin can read moderation queues
- [ ] Public cannot read KYC documents
- [ ] Reporter/admin can read fraud evidence

## Responsive Tests

- [ ] 320px no horizontal scroll
- [ ] 360px no horizontal scroll
- [ ] 375px no horizontal scroll
- [ ] 390px no horizontal scroll
- [ ] 414px no horizontal scroll
- [ ] 425px no horizontal scroll
- [ ] 768px tablet layout works
- [ ] 1024px dashboard layout works
- [ ] Desktop layout works
- [ ] Long emails/phone numbers wrap
- [ ] Action buttons wrap on mobile

## Accessibility Tests

- [ ] Forms have visible labels
- [ ] Icon buttons have labels
- [ ] Keyboard tab order is usable
- [ ] Focus ring visible
- [ ] Images have useful alt text/fallback
- [ ] Error messages are readable
- [ ] Color contrast is acceptable

## Deployment Tests

- [ ] `.env` created from `.env.example`
- [ ] `npm install` succeeds
- [ ] `npm run build` succeeds
- [ ] `npm run preview` starts
- [ ] `firebase.json` SPA fallback works
- [ ] Firebase Hosting deploy succeeds
- [ ] Firestore rules deploy succeeds
- [ ] Storage rules deploy succeeds
- [ ] Firestore indexes deploy succeeds
