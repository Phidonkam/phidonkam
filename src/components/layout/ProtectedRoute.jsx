import { Navigate, Outlet, useLocation } from 'react-router-dom';
import PageLoader from '../common/PageLoader';
import { useAuth } from '../../context/AuthContext';
export default function ProtectedRoute() { const { loading, isAuthenticated, userProfile } = useAuth(); const location = useLocation(); if (loading) return <PageLoader/>; if (!isAuthenticated) return <Navigate to="/login" state={{ from: location }} replace/>; if (userProfile?.status === 'blocked' && location.pathname !== '/account/blocked') return <Navigate to="/account/blocked" replace/>; return <Outlet/>; }
