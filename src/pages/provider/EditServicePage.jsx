import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import ServiceForm from '../../components/provider/ServiceForm';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import PageLoader from '../../components/common/PageLoader';
import { deleteProviderService, getProviderServiceById, updateProviderService, uploadServiceImage } from '../../services/providerServiceService';

export default function EditServicePage() {
  const { serviceId } = useParams(); const { currentUser, userProfile } = useAuth(); const navigate = useNavigate();
  const [service, setService] = useState(null); const [loading, setLoading] = useState(true); const [saving, setSaving] = useState(false); const [confirm, setConfirm] = useState(false);
  useEffect(()=>{ if (currentUser?.uid) getProviderServiceById(serviceId,currentUser.uid).then(setService).finally(()=>setLoading(false)); },[currentUser?.uid,serviceId]);
  async function handleSubmit(data, files) { setSaving(true); try { let images = data.images || []; if (files?.length) { const slots = Math.max(0, 5 - images.length); for (const file of files.slice(0, slots)) images.push(await uploadServiceImage(currentUser.uid, serviceId, file)); } if (images.length && !images.some((i)=>i.isPrimary)) images[0].isPrimary = true; const nextApproval = service.approvalStatus === 'approved' && data.approvalStatus !== 'draft' ? 'pending' : data.approvalStatus; await updateProviderService(serviceId,currentUser.uid,{...data, images, approvalStatus: nextApproval}); toast.success(nextApproval === 'pending' ? 'Service submitted for review.' : 'Service saved.'); navigate('/provider/services'); } catch (e) { toast.error(e.message || 'Could not update service.'); } finally { setSaving(false); } }
  async function handleDelete(){ setSaving(true); try { await deleteProviderService(serviceId,currentUser.uid); toast.success('Service deleted.'); navigate('/provider/services'); } catch(e){ toast.error(e.message || 'Delete failed.'); } finally { setSaving(false); }}
  if (loading) return <PageLoader/>; if (!service) return <div className="card p-6">Service not found or access denied.</div>;
  return <div className="space-y-5"><div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div><h1 className="text-2xl font-bold">Edit service</h1><p className="text-slate-600">Major edits to approved services return to pending review.</p></div><button className="btn-outline text-red-600" onClick={()=>setConfirm(true)}>Delete</button></div><ServiceForm value={service} onSubmit={handleSubmit} disabled={saving} profile={userProfile} submitLabel={service.approvalStatus === 'rejected' ? 'Resubmit for approval' : 'Submit for approval'}/><ConfirmDialog open={confirm} title="Delete service?" message="This action cannot be undone." confirmLabel="Delete" loading={saving} onCancel={()=>setConfirm(false)} onConfirm={handleDelete}/></div>;
}
