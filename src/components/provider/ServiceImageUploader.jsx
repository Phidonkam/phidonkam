import { useMemo, useState } from 'react';

export default function ServiceImageUploader({ images = [], pendingFiles = [], onFilesChange, onImagesChange, disabled }) {
  const [error, setError] = useState('');
  const previews = useMemo(() => pendingFiles.map((file) => ({ file, url: URL.createObjectURL(file), name: file.name })), [pendingFiles]);
  function addFiles(event) {
    const files = Array.from(event.target.files || []);
    setError('');
    const valid = files.filter((file) => file.type.startsWith('image/') && file.size <= 5 * 1024 * 1024);
    if (valid.length !== files.length) setError('Only image files up to 5MB are allowed.');
    const total = images.length + pendingFiles.length + valid.length;
    if (total > 5) { setError('You can upload maximum 5 images per service.'); return; }
    onFilesChange?.([...pendingFiles, ...valid]);
    event.target.value = '';
  }
  function removeExisting(index) {
    const next = images.filter((_, i) => i !== index).map((image, i) => ({ ...image, isPrimary: i === 0 ? true : image.isPrimary }));
    if (next.length && !next.some((image) => image.isPrimary)) next[0].isPrimary = true;
    onImagesChange?.(next);
  }
  function setPrimary(index) { onImagesChange?.(images.map((image, i) => ({ ...image, isPrimary: i === index }))); }
  return <div className="space-y-4">
    <label className="flex min-h-32 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-5 text-center hover:border-brand-700">
      <span className="font-semibold text-slate-800">Upload service images</span><span className="mt-1 text-sm text-slate-500">Maximum 5 images, 5MB each</span>
      <input type="file" multiple accept="image/*" className="hidden" disabled={disabled} onChange={addFiles}/>
    </label>
    {error && <p className="text-sm font-medium text-red-600">{error}</p>}
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {images.map((image, index) => <div key={image.path || image.url || index} className="rounded-xl border border-slate-200 bg-white p-2">
        <img src={image.url} alt={image.name || 'Service'} className="h-36 w-full rounded-lg object-cover"/>
        <div className="mt-2 flex flex-wrap gap-2"><button type="button" className="btn-outline !min-h-9 !px-3 !py-1 text-xs" onClick={()=>setPrimary(index)}>{image.isPrimary ? 'Primary' : 'Set primary'}</button><button type="button" className="btn-outline !min-h-9 !px-3 !py-1 text-xs" onClick={()=>removeExisting(index)}>Remove</button></div>
      </div>)}
      {previews.map((item, index) => <div key={item.name + index} className="rounded-xl border border-dashed border-brand-200 bg-brand-50 p-2">
        <img src={item.url} alt={item.name} className="h-36 w-full rounded-lg object-cover"/>
        <div className="mt-2 flex items-center justify-between gap-2"><span className="truncate text-xs text-slate-600">{item.name}</span><button type="button" className="text-xs font-semibold text-red-600" onClick={()=>onFilesChange?.(pendingFiles.filter((_, i)=>i!==index))}>Remove</button></div>
      </div>)}
    </div>
  </div>;
}
