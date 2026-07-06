import { Link, useNavigate } from 'react-router-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import AuthCard from '../../components/auth/AuthCard';
import AuthHeader from '../../components/auth/AuthHeader';
import InputField from '../../components/forms/InputField';
import PasswordField from '../../components/forms/PasswordField';
import SelectField from '../../components/forms/SelectField';
import TextareaField from '../../components/forms/TextareaField';
import CheckboxField from '../../components/forms/CheckboxField';
import { useAuth } from '../../context/AuthContext';
import { providerRegisterSchema } from '../../validations/authSchemas';
import { friendlyFirebaseError } from '../../utils/firebaseErrors';
import { getActiveCategories } from '../../services/categoryService';
import { getActiveLocations } from '../../services/locationService';

export default function ProviderRegisterPage() {
  const { registerProvider } = useAuth();
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [locations, setLocations] = useState([]);
  const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(providerRegisterSchema), defaultValues: { name: '', email: '', phone: '', password: '', confirmPassword: '', businessName: '', businessDescription: '', businessCategory: '', businessLocationId: '', businessLocationName: '', businessPhone: '', businessWhatsapp: '', acceptTerms: false } });
  useEffect(() => { getActiveCategories().then(setCategories).catch(() => setCategories([])); getActiveLocations().then(setLocations).catch(() => setLocations([])); }, []);
  function onLocationChange(event) { const value = event.target.value; setValue('businessLocationId', value, { shouldValidate: true }); const found = locations.find((item) => (item.id || item.slug) === value); setValue('businessLocationName', found?.name || '', { shouldValidate: false }); }
  async function onSubmit(data) { try { await registerProvider(data); toast.success('Provider account created'); navigate('/provider/onboarding', { replace: true }); } catch (error) { toast.error(friendlyFirebaseError(error)); } }
  return <AuthCard className="max-w-3xl"><AuthHeader title="Register as Provider" subtitle="Create your business profile and start preparing your services."/><form onSubmit={handleSubmit(onSubmit)} className="grid gap-4"><div className="grid gap-4 sm:grid-cols-2"><InputField label="Full name" {...register('name')} error={errors.name?.message}/><InputField label="Email" type="email" {...register('email')} error={errors.email?.message}/><InputField label="Phone number" {...register('phone')} error={errors.phone?.message}/><InputField label="Business phone" {...register('businessPhone')} error={errors.businessPhone?.message}/><PasswordField label="Password" {...register('password')} error={errors.password?.message}/><PasswordField label="Confirm password" {...register('confirmPassword')} error={errors.confirmPassword?.message}/></div><InputField label="Business name" {...register('businessName')} error={errors.businessName?.message}/><TextareaField label="Business description" {...register('businessDescription')} error={errors.businessDescription?.message}/><div className="grid gap-4 sm:grid-cols-2"><SelectField label="Primary category" {...register('businessCategory')} error={errors.businessCategory?.message}><option value="">Select category</option>{categories.map((category) => <option key={category.id || category.slug} value={category.slug || category.id}>{category.name}</option>)}</SelectField><SelectField label="Business location" onChange={onLocationChange} error={errors.businessLocationId?.message}><option value="">Select location</option>{locations.map((location) => <option key={location.id || location.slug} value={location.id || location.slug}>{location.name}</option>)}</SelectField></div><InputField label="WhatsApp number" {...register('businessWhatsapp')} error={errors.businessWhatsapp?.message}/><CheckboxField label="I accept the provider terms and understand approval is required before going live." {...register('acceptTerms')} error={errors.acceptTerms?.message}/><button className="btn-primary w-full" disabled={isSubmitting}>{isSubmitting ? 'Creating provider account...' : 'Create Provider Account'}</button></form><p className="mt-5 text-center text-sm text-slate-600">Already registered? <Link className="font-bold text-brand-700" to="/login">Login</Link></p></AuthCard>;
}
