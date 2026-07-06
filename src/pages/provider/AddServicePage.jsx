import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import ServiceForm from '../../components/provider/ServiceForm';
import { createProviderService, updateProviderService, uploadServiceImage } from '../../services/providerServiceService';

export default function AddServicePage() {
  const { currentUser, userProfile } = useAuth();
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  async function handleSubmit(data, files) {
    setSaving(true);
    try {
      const created = await createProviderService(currentUser.uid, { ...data, providerName: userProfile?.name || '', providerBusinessName: userProfile?.businessName || data.providerBusinessName || '', isVerifiedProvider: false });
      if (files?.length) {
        const uploaded = [];
        for (const file of files.slice(0, 5)) uploaded.push(await uploadServiceImage(currentUser.uid, created.id, file));
        uploaded[0].isPrimary = true;
        await updateProviderService(created.id, currentUser.uid, { ...data, images: uploaded });
      }
      toast.success(data.approvalStatus === 'pending' ? 'Service submitted for approval.' : 'Draft saved.');
      navigate('/provider/services');
    } catch (error) { toast.error(error.message || 'Could not save service.'); } finally { setSaving(false); }
  }
  return <div className="space-y-5"><div><h1 className="text-2xl font-bold">Add service</h1><p className="text-slate-600">Create a draft or submit your service for admin approval.</p></div><ServiceForm onSubmit={handleSubmit} disabled={saving} profile={userProfile} submitLabel="Submit for approval"/></div>;
}
