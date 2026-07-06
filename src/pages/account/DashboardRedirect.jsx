import { Navigate } from 'react-router-dom';
import PageLoader from '../../components/common/PageLoader';
import { useAuth } from '../../context/AuthContext';
import { getRoleRedirectPath } from '../../services/userService';
export default function DashboardRedirect() { const { loading, userProfile } = useAuth(); if (loading) return <PageLoader/>; return <Navigate to={getRoleRedirectPath(userProfile)} replace/>; }
