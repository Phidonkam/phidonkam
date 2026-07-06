import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import InputField from '../forms/InputField';
import SelectField from '../forms/SelectField';
import TextareaField from '../forms/TextareaField';
import Button from '../common/Button';
import BusinessHoursEditor from './BusinessHoursEditor';
import ContactOptionsEditor from './ContactOptionsEditor';
import ServiceImageUploader from './ServiceImageUploader';
import { defaultBusinessHours, serviceSchema } from '../../validations/serviceSchemas';
import { getActiveCategories } from '../../services/categoryService';
import { getActiveLocations } from '../../services/locationService';

const initial = {
  title: '', khasiTitle: '', categoryId: '', categoryName: '', categorySlug: '', locationId: '', locationName: '', locationSlug: '', description: '', serviceAreaNote: '', price: '', priceType: 'starting_from', availableNow: false, contactPhone: '', whatsappNumber: '', contactEmail: '', contactOptions: { phone: true, whatsapp: true, email: false }, businessHours: defaultBusinessHours, images: []
};

export default function ServiceForm({ value, onSubmit, submitLabel = 'Save service', disabled, profile }) {
  const [form, setForm] = useState({ ...initial, ...value });
  const [errors, setErrors] = useState({});
  const [categories, setCategories] = useState([]);
  const [locations, setLocations] = useState([]);
  const [pendingFiles, setPendingFiles] = useState([]);
  const [mode, setMode] = useState('draft');

  useEffect(() => { setForm({ ...initial, ...value }); }, [value]);
  useEffect(() => { Promise.all([getActiveCategories(), getActiveLocations()]).then(([c, l]) => { setCategories(c); setLocations(l); }).catch(() => {}); }, []);

  const canSubmit = profile?.providerStatus !== 'suspended';
  const normalized = useMemo(() => ({ ...form, price: form.priceType === 'negotiable' ? '' : form.price }), [form]);
  function update(key, val) { setForm((prev) => ({ ...prev, [key]: val })); }
  function chooseCategory(id) { const item = categories.find((c) => c.id === id || c.slug === id); setForm((prev) => ({ ...prev, categoryId: id, categoryName: item?.name || '', categorySlug: item?.slug || id })); }
  function chooseLocation(id) { const item = locations.find((l) => l.id === id || l.slug === id); setForm((prev) => ({ ...prev, locationId: id, locationName: item?.name || '', locationSlug: item?.slug || id })); }

  async function handleSubmit(event, nextMode = mode) {
    event.preventDefault();
    setErrors({});
    const parsed = serviceSchema.safeParse(normalized);
    if (!parsed.success) {
      const fieldErrors = {};
      parsed.error.issues.forEach((issue) => { fieldErrors[issue.path[0]] = issue.message; });
      setErrors(fieldErrors);
      toast.error('Please fix the service form.');
      return;
    }
    await onSubmit?.({ ...form, status: nextMode === 'draft' ? 'draft' : 'published', approvalStatus: nextMode === 'draft' ? 'draft' : 'pending' }, pendingFiles);
    setPendingFiles([]);
  }

  return <form className="space-y-6" onSubmit={(event)=>handleSubmit(event)}>
    {!canSubmit && <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">Your provider account is suspended. You can view this form, but service changes are blocked.</div>}
    <section className="card p-5"><h2 className="text-lg font-bold">Basic information</h2><div className="mt-4 grid gap-4 md:grid-cols-2"><InputField label="Service title" value={form.title} onChange={(e)=>update('title',e.target.value)} error={errors.title}/><InputField label="Khasi title" value={form.khasiTitle} onChange={(e)=>update('khasiTitle',e.target.value)}/><SelectField label="Category" value={form.categoryId} onChange={(e)=>chooseCategory(e.target.value)} error={errors.categoryId}><option value="">Select category</option>{categories.map((c)=><option key={c.id || c.slug} value={c.id || c.slug}>{c.name}</option>)}</SelectField><SelectField label="Location" value={form.locationId} onChange={(e)=>chooseLocation(e.target.value)} error={errors.locationId}><option value="">Select location</option>{locations.map((l)=><option key={l.id || l.slug} value={l.id || l.slug}>{l.name}</option>)}</SelectField></div><TextareaField className="mt-4" label="Description" value={form.description} onChange={(e)=>update('description',e.target.value)} error={errors.description}/><TextareaField className="mt-4" label="Service area note" value={form.serviceAreaNote} onChange={(e)=>update('serviceAreaNote',e.target.value)}/></section>
    <section className="card p-5"><h2 className="text-lg font-bold">Pricing and availability</h2><div className="mt-4 grid gap-4 md:grid-cols-3"><SelectField label="Price type" value={form.priceType} onChange={(e)=>update('priceType',e.target.value)}><option value="fixed">Fixed</option><option value="starting_from">Starting from</option><option value="negotiable">Negotiable</option></SelectField><InputField label="Price" type="number" min="0" value={form.price} onChange={(e)=>update('price',e.target.value)} disabled={form.priceType === 'negotiable'} error={errors.price}/><label className="flex items-end gap-3 rounded-xl border border-slate-200 p-3"><input type="checkbox" className="h-5 w-5 accent-brand-700" checked={form.availableNow} onChange={(e)=>update('availableNow', e.target.checked)}/><span className="pb-1 font-medium">Available now</span></label></div></section>
    <section className="card p-5"><h2 className="text-lg font-bold">Contact options</h2><div className="mt-4 grid gap-4 md:grid-cols-3"><InputField label="Contact phone" value={form.contactPhone} onChange={(e)=>update('contactPhone',e.target.value)} error={errors.contactPhone}/><InputField label="WhatsApp number" value={form.whatsappNumber} onChange={(e)=>update('whatsappNumber',e.target.value)} error={errors.whatsappNumber}/><InputField label="Email optional" value={form.contactEmail} onChange={(e)=>update('contactEmail',e.target.value)} error={errors.contactEmail}/></div><div className="mt-4"><ContactOptionsEditor value={form.contactOptions} onChange={(v)=>update('contactOptions', v)}/></div></section>
    <section className="card p-5"><h2 className="text-lg font-bold">Business hours</h2><div className="mt-4"><BusinessHoursEditor value={form.businessHours} onChange={(v)=>update('businessHours', v)}/></div></section>
    <section className="card p-5"><h2 className="text-lg font-bold">Images</h2><div className="mt-4"><ServiceImageUploader images={form.images || []} pendingFiles={pendingFiles} onFilesChange={setPendingFiles} onImagesChange={(v)=>update('images', v)} disabled={disabled}/></div></section>
    <div className="sticky bottom-0 z-10 -mx-4 flex flex-col gap-3 border-t border-slate-200 bg-white/95 p-4 backdrop-blur sm:flex-row sm:justify-end"><Button type="button" variant="outline" disabled={disabled || !canSubmit} onClick={(e)=>{setMode('draft');handleSubmit(e,'draft');}}>Save as draft</Button><Button type="button" disabled={disabled || !canSubmit} onClick={(e)=>{setMode('submit');handleSubmit(e,'submit');}}>{submitLabel}</Button></div>
  </form>;
}
