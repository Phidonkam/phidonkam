import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import InputField from '../../components/forms/InputField';
import TextareaField from '../../components/forms/TextareaField';
import StatusBadge from '../../components/common/StatusBadge';
import { useAuth } from '../../context/AuthContext';
import { profileUpdateSchema } from '../../validations/authSchemas';

export default function ProfilePage() {
  const { userProfile, isProvider, updateUserProfile } = useAuth();
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(profileUpdateSchema), defaultValues: { name: '', phone: '', photoURL: '', businessName: '', businessDescription: '', businessPhone: '', businessWhatsapp: '' } });
  useEffect(() => { if (userProfile) reset({ name: userProfile.name || '', phone: userProfile.phone || '', photoURL: userProfile.photoURL || '', businessName: userProfile.businessName || '', businessDescription: userProfile.businessDescription || '', businessPhone: userProfile.businessPhone || '', businessWhatsapp: userProfile.businessWhatsapp || '' }); }, [userProfile, reset]);
  async function onSubmit(data) { try { await updateUserProfile(data); toast.success('Profile updated'); } catch (error) { toast.error(error.message || 'Unable to update profile'); } }
  return <section className="space-y-6"><div className="card p-5"><h2 className="text-2xl font-black">Profile</h2><div className="mt-4 flex flex-wrap gap-2"><StatusBadge value={userProfile?.role}/><StatusBadge value={userProfile?.status}/>{isProvider && <><StatusBadge value={userProfile?.providerStatus}/><StatusBadge value={userProfile?.verificationStatus}/><StatusBadge value={userProfile?.kycStatus}/></>}</div><dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2"><div><dt className="font-bold text-slate-500">Email</dt><dd className="break-all text-slate-800">{userProfile?.email}</dd></div><div><dt className="font-bold text-slate-500">Role</dt><dd className="capitalize text-slate-800">{userProfile?.role}</dd></div></dl></div><form onSubmit={handleSubmit(onSubmit)} className="card grid gap-4 p-5"><InputField label="Name" {...register('name')} error={errors.name?.message}/><InputField label="Phone" {...register('phone')} error={errors.phone?.message}/><InputField label="Photo URL" {...register('photoURL')} error={errors.photoURL?.message}/>{isProvider && <><InputField label="Business name" {...register('businessName')} error={errors.businessName?.message}/><TextareaField label="Business description" {...register('businessDescription')} error={errors.businessDescription?.message}/><div className="grid gap-4 sm:grid-cols-2"><InputField label="Business phone" {...register('businessPhone')} error={errors.businessPhone?.message}/><InputField label="WhatsApp number" {...register('businessWhatsapp')} error={errors.businessWhatsapp?.message}/></div></>}<button className="btn-primary w-full sm:w-auto" disabled={isSubmitting}>{isSubmitting ? 'Updating...' : 'Update profile'}</button></form></section>;
}
