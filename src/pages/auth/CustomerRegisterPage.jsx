import { Link, useNavigate } from 'react-router-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import AuthCard from '../../components/auth/AuthCard';
import AuthHeader from '../../components/auth/AuthHeader';
import InputField from '../../components/forms/InputField';
import PasswordField from '../../components/forms/PasswordField';
import CheckboxField from '../../components/forms/CheckboxField';
import { useAuth } from '../../context/AuthContext';
import { customerRegisterSchema } from '../../validations/authSchemas';
import { friendlyFirebaseError } from '../../utils/firebaseErrors';

export default function CustomerRegisterPage() {
  const { registerCustomer } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(customerRegisterSchema), defaultValues: { name: '', email: '', phone: '', password: '', confirmPassword: '', acceptTerms: false } });
  async function onSubmit(data) { try { await registerCustomer(data); toast.success('Customer account created'); navigate('/customer/dashboard', { replace: true }); } catch (error) { toast.error(friendlyFirebaseError(error)); } }
  return <AuthCard><AuthHeader title="Register as Customer" subtitle="Find trusted service providers across Meghalaya."/><form onSubmit={handleSubmit(onSubmit)} className="grid gap-4"><InputField label="Full name" {...register('name')} error={errors.name?.message}/><InputField label="Email" type="email" {...register('email')} error={errors.email?.message}/><InputField label="Phone number" {...register('phone')} error={errors.phone?.message}/><PasswordField label="Password" {...register('password')} error={errors.password?.message}/><PasswordField label="Confirm password" {...register('confirmPassword')} error={errors.confirmPassword?.message}/><CheckboxField label="I accept the PHIDONKAM terms and privacy policy." {...register('acceptTerms')} error={errors.acceptTerms?.message}/><button className="btn-primary w-full" disabled={isSubmitting}>{isSubmitting ? 'Creating account...' : 'Create Customer Account'}</button></form><p className="mt-5 text-center text-sm text-slate-600">Already registered? <Link className="font-bold text-brand-700" to="/login">Login</Link></p></AuthCard>;
}
