import { createBrowserRouter, Navigate } from 'react-router-dom';
import PublicLayout from '../components/layout/PublicLayout';
import DashboardLayout from '../components/layout/DashboardLayout';
import ProtectedRoute from '../components/layout/ProtectedRoute';
import RoleRoute from '../components/layout/RoleRoute';
import HomePage from '../pages/public/HomePage';
import ServicesPage from '../pages/public/ServicesPage';
import ServiceDetailsPage from '../pages/public/ServiceDetailsPage';
import LocationPage from '../pages/public/LocationPage';
import CategoryLocationPage from '../pages/public/CategoryLocationPage';
import CategoryPage from '../pages/public/CategoryPage';
import NotFoundPage from '../pages/public/NotFoundPage';
import RouteErrorElement from '../components/common/RouteErrorElement';
import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';
import CustomerRegisterPage from '../pages/auth/CustomerRegisterPage';
import ProviderRegisterPage from '../pages/auth/ProviderRegisterPage';
import ForgotPasswordPage from '../pages/auth/ForgotPasswordPage';
import DashboardRedirect from '../pages/account/DashboardRedirect';
import ProfilePage from '../pages/account/ProfilePage';
import AccountSettingsPage from '../pages/account/AccountSettingsPage';
import BlockedAccountPage from '../pages/account/BlockedAccountPage';
import CustomerDashboardPage from '../pages/customer/CustomerDashboardPage';
import CustomerBookingsPage from '../pages/customer/CustomerBookingsPage';
import CustomerBookingDetailsPage from '../pages/customer/CustomerBookingDetailsPage';
import CustomerFavoritesPage from '../pages/customer/CustomerFavoritesPage';
import FavoriteProvidersPage from '../pages/customer/FavoriteProvidersPage';
import SavedSearchesPage from '../pages/customer/SavedSearchesPage';
import RecentlyViewedPage from '../pages/customer/RecentlyViewedPage';
import CustomerReviewsPage from '../pages/customer/CustomerReviewsPage';
import NewReviewPage from '../pages/customer/NewReviewPage';
import ProviderDashboardPage from '../pages/provider/ProviderDashboardPage';
import ProviderServicesPage from '../pages/provider/ProviderServicesPage';
import AddServicePage from '../pages/provider/AddServicePage';
import EditServicePage from '../pages/provider/EditServicePage';
import ProviderServicePreviewPage from '../pages/provider/ProviderServicePreviewPage';
import BusinessHoursPage from '../pages/provider/BusinessHoursPage';
import ProfileStatusPage from '../pages/provider/ProfileStatusPage';
import ProviderBookingsPage from '../pages/provider/ProviderBookingsPage';
import ProviderBookingDetailsPage from '../pages/provider/ProviderBookingDetailsPage';
import ProviderOnboardingPage from '../pages/provider/ProviderOnboardingPage';
import AdminDashboard from '../pages/admin/AdminDashboardPage';
import AdminProvidersPage from '../pages/admin/AdminProvidersPage';
import AdminProviderDetailsPage from '../pages/admin/AdminProviderDetailsPage';
import AdminServicesPage from '../pages/admin/AdminServicesPage';
import AdminServiceDetailsPage from '../pages/admin/AdminServiceDetailsPage';
import AdminKycPage from '../pages/admin/AdminKycPage';
import AdminKycDetailsPage from '../pages/admin/AdminKycDetailsPage';
import AdminReviewsPage from '../pages/admin/AdminReviewsPage';
import AdminFraudReportsPage from '../pages/admin/AdminFraudReportsPage';
import AdminFraudReportDetailsPage from '../pages/admin/AdminFraudReportDetailsPage';
import AdminFeaturedServicesPage from '../pages/admin/AdminFeaturedServicesPage';
import AdminUsersPage from '../pages/admin/AdminUsersPage';
import AdminTrustSafetyPage from '../pages/admin/AdminTrustSafetyPage';
import SeedDataPage from '../pages/admin/SeedDataPage';
import ProviderKycPage from '../pages/provider/ProviderKycPage';
import ProviderKycUploadPage from '../pages/provider/ProviderKycUploadPage';
import ProviderKycDetailsPage from '../pages/provider/ProviderKycDetailsPage';
import ReportServicePage from '../pages/public/ReportServicePage';
import ReportProviderPage from '../pages/public/ReportProviderPage';
import ReportReviewPage from '../pages/public/ReportReviewPage';
import NotificationCenterPage from '../pages/common/NotificationCenterPage';
import AdminAuditLogsPage from '../pages/admin/AdminAuditLogsPage';
import AdminAnalyticsPage from '../pages/admin/AdminAnalyticsPage';
import AdminReportsPage from '../pages/admin/AdminReportsPage';
import AdminSecurityAuditPage from '../pages/admin/AdminSecurityAuditPage';
import AdminBackupRecoveryPage from '../pages/admin/AdminBackupRecoveryPage';
import { ROLES } from '../constants/roles';

export const router = createBrowserRouter([
  { path: '/', element: <PublicLayout/>, errorElement: <RouteErrorElement/>, children: [
    { index: true, element: <HomePage/> },
    { path: 'services', element: <ServicesPage/> },
    { path: 'services/:id', element: <ServiceDetailsPage/> },
    { path: 'categories/:categorySlug', element: <CategoryPage/> },
    { path: 'locations/:locationSlug', element: <LocationPage/> },
    { path: 'meghalaya/:locationSlug', element: <LocationPage/> },
    { path: 'meghalaya/:locationSlug/:categorySlug', element: <CategoryLocationPage/> },
    { path: 'login', element: <LoginPage/> },
    { path: 'register', element: <RegisterPage/> },
    { path: 'register/customer', element: <CustomerRegisterPage/> },
    { path: 'register/provider', element: <ProviderRegisterPage/> },
    { path: 'forgot-password', element: <ForgotPasswordPage/> },
    { path: 'report/service/:serviceId', element: <ReportServicePage/> },
    { path: 'report/provider/:providerId', element: <ReportProviderPage/> },
    { path: 'report/review/:reviewId', element: <ReportReviewPage/> },
    { path: 'account/blocked', element: <BlockedAccountPage/> },
  ]},
  { element: <ProtectedRoute/>, errorElement: <RouteErrorElement/>, children: [
    { path: '/dashboard', element: <DashboardRedirect/> },
    { path: '/profile', element: <DashboardLayout title="Profile"/>, children: [{ index: true, element: <ProfilePage/> }] },
    { path: '/account/settings', element: <DashboardLayout title="Account Settings"/>, children: [{ index: true, element: <AccountSettingsPage/> }] },
    { path: '/notifications', element: <DashboardLayout title="Notifications"/>, children: [{ index: true, element: <NotificationCenterPage/> }] },
    { path: '/onboarding', element: <Navigate to="/provider/onboarding" replace/> },
    { element: <RoleRoute allowed={[ROLES.CUSTOMER]}/>, children: [
      { path: '/customer', element: <Navigate to="/customer/dashboard" replace/> },
      { path: '/customer/dashboard', element: <DashboardLayout title="Customer Dashboard"/>, children: [{ index: true, element: <CustomerDashboardPage/> }] },
      { path: '/customer/bookings', element: <DashboardLayout title="My Bookings"/>, children: [{ index: true, element: <CustomerBookingsPage/> }] },
      { path: '/customer/bookings/:bookingId', element: <DashboardLayout title="Booking Details"/>, children: [{ index: true, element: <CustomerBookingDetailsPage/> }] },
      { path: '/customer/favorites', element: <DashboardLayout title="Favorite Services"/>, children: [{ index: true, element: <CustomerFavoritesPage/> }] },
      { path: '/customer/favorite-providers', element: <DashboardLayout title="Favorite Providers"/>, children: [{ index: true, element: <FavoriteProvidersPage/> }] },
      { path: '/customer/saved-searches', element: <DashboardLayout title="Saved Searches"/>, children: [{ index: true, element: <SavedSearchesPage/> }] },
      { path: '/customer/recently-viewed', element: <DashboardLayout title="Recently Viewed"/>, children: [{ index: true, element: <RecentlyViewedPage/> }] },
      { path: '/customer/reviews', element: <DashboardLayout title="My Reviews"/>, children: [{ index: true, element: <CustomerReviewsPage/> }] },
      { path: '/customer/reviews/new/:bookingId', element: <DashboardLayout title="New Review"/>, children: [{ index: true, element: <NewReviewPage/> }] },
    ]},
    { element: <RoleRoute allowed={[ROLES.PROVIDER]}/>, children: [
      { path: '/provider', element: <Navigate to="/provider/dashboard" replace/> },
      { path: '/provider/dashboard', element: <DashboardLayout title="Provider Dashboard"/>, children: [{ index: true, element: <ProviderDashboardPage/> }] },
      { path: '/provider/services', element: <DashboardLayout title="Provider Services"/>, children: [{ index: true, element: <ProviderServicesPage/> }] },
      { path: '/provider/services/new', element: <DashboardLayout title="Add Service"/>, children: [{ index: true, element: <AddServicePage/> }] },
      { path: '/provider/services/:serviceId/edit', element: <DashboardLayout title="Edit Service"/>, children: [{ index: true, element: <EditServicePage/> }] },
      { path: '/provider/services/:serviceId/preview', element: <DashboardLayout title="Service Preview"/>, children: [{ index: true, element: <ProviderServicePreviewPage/> }] },
      { path: '/provider/business-hours', element: <DashboardLayout title="Business Hours"/>, children: [{ index: true, element: <BusinessHoursPage/> }] },
      { path: '/provider/profile-status', element: <DashboardLayout title="Profile Status"/>, children: [{ index: true, element: <ProfileStatusPage/> }] },
      { path: '/provider/onboarding', element: <DashboardLayout title="Provider Onboarding"/>, children: [{ index: true, element: <ProviderOnboardingPage/> }] },
      { path: '/provider/bookings', element: <DashboardLayout title="Provider Bookings"/>, children: [{ index: true, element: <ProviderBookingsPage/> }] },
      { path: '/provider/bookings/:bookingId', element: <DashboardLayout title="Booking Details"/>, children: [{ index: true, element: <ProviderBookingDetailsPage/> }] },
      { path: '/provider/kyc', element: <DashboardLayout title="Provider KYC"/>, children: [{ index: true, element: <ProviderKycPage/> }] },
      { path: '/provider/kyc/upload', element: <DashboardLayout title="Upload KYC"/>, children: [{ index: true, element: <ProviderKycUploadPage/> }] },
      { path: '/provider/kyc/:documentId', element: <DashboardLayout title="KYC Details"/>, children: [{ index: true, element: <ProviderKycDetailsPage/> }] },
    ]},
    { element: <RoleRoute allowed={[ROLES.ADMIN]}/>, children: [
      { path: '/admin', element: <Navigate to="/admin/dashboard" replace/> },
      { path: '/admin/dashboard', element: <DashboardLayout title="Admin Dashboard"/>, children: [{ index: true, element: <AdminDashboard/> }] },
      { path: '/admin/providers', element: <DashboardLayout title="Provider Approval"/>, children: [{ index: true, element: <AdminProvidersPage/> }] },
      { path: '/admin/providers/:providerId', element: <DashboardLayout title="Provider Details"/>, children: [{ index: true, element: <AdminProviderDetailsPage/> }] },
      { path: '/admin/services', element: <DashboardLayout title="Service Approval"/>, children: [{ index: true, element: <AdminServicesPage/> }] },
      { path: '/admin/services/:serviceId', element: <DashboardLayout title="Service Details"/>, children: [{ index: true, element: <AdminServiceDetailsPage/> }] },
      { path: '/admin/kyc', element: <DashboardLayout title="KYC Review"/>, children: [{ index: true, element: <AdminKycPage/> }] },
      { path: '/admin/kyc/:documentId', element: <DashboardLayout title="KYC Details"/>, children: [{ index: true, element: <AdminKycDetailsPage/> }] },
      { path: '/admin/reviews', element: <DashboardLayout title="Review Moderation"/>, children: [{ index: true, element: <AdminReviewsPage/> }] },
      { path: '/admin/fraud-reports', element: <DashboardLayout title="Fraud Reports"/>, children: [{ index: true, element: <AdminFraudReportsPage/> }] },
      { path: '/admin/fraud-reports/:reportId', element: <DashboardLayout title="Fraud Report Details"/>, children: [{ index: true, element: <AdminFraudReportDetailsPage/> }] },
      { path: '/admin/featured-services', element: <DashboardLayout title="Featured Services"/>, children: [{ index: true, element: <AdminFeaturedServicesPage/> }] },
      { path: '/admin/users', element: <DashboardLayout title="User Management"/>, children: [{ index: true, element: <AdminUsersPage/> }] },
      { path: '/admin/trust-safety', element: <DashboardLayout title="Trust & Safety"/>, children: [{ index: true, element: <AdminTrustSafetyPage/> }] },
      { path: '/admin/audit-logs', element: <DashboardLayout title="Audit Logs"/>, children: [{ index: true, element: <AdminAuditLogsPage/> }] },
      { path: '/admin/analytics', element: <DashboardLayout title="Analytics"/>, children: [{ index: true, element: <AdminAnalyticsPage/> }] },
      { path: '/admin/reports', element: <DashboardLayout title="Business Reports"/>, children: [{ index: true, element: <AdminReportsPage/> }] },
      { path: '/admin/security-audit', element: <DashboardLayout title="Security Audit"/>, children: [{ index: true, element: <AdminSecurityAuditPage/> }] },
      { path: '/admin/backup-recovery', element: <DashboardLayout title="Backup & Recovery"/>, children: [{ index: true, element: <AdminBackupRecoveryPage/> }] },
      { path: '/admin/seed', element: <DashboardLayout title="Seed Data"/>, children: [{ index: true, element: <SeedDataPage/> }] },
    ]},
  ]},
    { path: '*', element: <NotFoundPage/> },
], {
  basename: '/phidonkam',
});