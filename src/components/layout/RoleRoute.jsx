import { Navigate, Outlet } from 'react-router-dom';
import PageLoader from '../common/PageLoader';
import { useAuth } from '../../context/AuthContext';
export default function RoleRoute({ allowed = [] }) {
  const { loading, isAuthenticated, role, userProfile } = useAuth();
  if (loading) return <PageLoader/>;
  if (!isAuthenticated) return <Navigate to="/login" replace/>;
  if (userProfile?.status === 'blocked') return <Navigate to="/account/blocked" replace/>;
  if (!allowed.includes(role)) return <Navigate to="/dashboard" replace/>;
  return <Outlet/>;
}
