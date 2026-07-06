import { Link, useLocation, useNavigate } from 'react-router-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import AuthCard from '../../components/auth/AuthCard';
import AuthHeader from '../../components/auth/AuthHeader';
import InputField from '../../components/forms/InputField';
import PasswordField from '../../components/forms/PasswordField';
import CheckboxField from '../../components/forms/CheckboxField';
import { useAuth } from '../../context/AuthContext';
import { loginSchema } from '../../validations/authSchemas';
import { friendlyFirebaseError } from '../../utils/firebaseErrors';
import { getRoleRedirectPath, getUserProfile } from '../../services/userService';

export default function LoginPage() {
  const { login, refreshUserProfile } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(loginSchema), defaultValues: { email: '', password: '', remember: false } });

  async function onSubmit(data) {
    try {
      const credential = await login(data.email, data.password);
      const profile = await getUserProfile(credential.user.uid);
      await refreshUserProfile(credential.user.uid);
      toast.success('Logged in successfully');
      navigate(location.state?.from?.pathname || getRoleRedirectPath(profile), { replace: true });
    } catch (error) {
      toast.error(friendlyFirebaseError(error));
    }
  }

  return <AuthCard><AuthHeader title="Login" subtitle="Access your PHIDONKAM account."/><form onSubmit={handleSubmit(onSubmit)} className="grid gap-4"><InputField label="Email" type="email" autoComplete="email" {...register('email')} error={errors.email?.message}/><PasswordField label="Password" autoComplete="current-password" {...register('password')} error={errors.password?.message}/><div className="flex flex-wrap items-center justify-between gap-3"><CheckboxField label="Remember me" {...register('remember')}/><Link className="text-sm font-bold text-brand-700" to="/forgot-password">Forgot password?</Link></div><button className="btn-primary w-full" disabled={isSubmitting}>{isSubmitting ? 'Logging in...' : 'Login'}</button></form><p className="mt-5 text-center text-sm text-slate-600">No account? <Link className="font-bold text-brand-700" to="/register">Register</Link></p></AuthCard>;
}
