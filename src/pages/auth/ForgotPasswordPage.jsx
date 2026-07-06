import { Link } from 'react-router-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import AuthCard from '../../components/auth/AuthCard';
import AuthHeader from '../../components/auth/AuthHeader';
import InputField from '../../components/forms/InputField';
import { useAuth } from '../../context/AuthContext';
import { forgotPasswordSchema } from '../../validations/authSchemas';
import { friendlyFirebaseError } from '../../utils/firebaseErrors';

export default function ForgotPasswordPage() {
  const { resetPassword } = useAuth();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(forgotPasswordSchema), defaultValues: { email: '' } });
  async function onSubmit(data) { try { await resetPassword(data.email); toast.success('Password reset email sent'); } catch (error) { toast.error(friendlyFirebaseError(error)); } }
  return <AuthCard><AuthHeader title="Reset password" subtitle="Enter your email and we will send a reset link."/><form onSubmit={handleSubmit(onSubmit)} className="grid gap-4"><InputField label="Email" type="email" {...register('email')} error={errors.email?.message}/><button className="btn-primary w-full" disabled={isSubmitting}>{isSubmitting ? 'Sending...' : 'Send reset email'}</button></form><Link className="mt-5 inline-flex font-bold text-brand-700" to="/login">Back to login</Link></AuthCard>;
}
