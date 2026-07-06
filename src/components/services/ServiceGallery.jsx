import { useState } from 'react';

export default function ServiceGallery({ images = [], title = 'Service image' }) {
  const fallback = 'https://placehold.co/1000x700/e2e8f0/334155?text=PHIDONKAM+Service';
  const safeImages = images.length ? images : [fallback];
  const [active, setActive] = useState(safeImages[0]);
  return <div className="min-w-0"><div className="aspect-[4/3] overflow-hidden rounded-3xl bg-slate-100"><img src={active} alt={title} className="h-full w-full object-cover" /></div><div className="mt-3 flex gap-3 overflow-x-auto pb-2">{safeImages.map((image) => <button key={image} type="button" onClick={() => setActive(image)} className={`h-20 w-24 shrink-0 overflow-hidden rounded-xl border-2 ${active === image ? 'border-brand-700' : 'border-transparent'}`}><img src={image} alt={title} className="h-full w-full object-cover" /></button>)}</div></div>;
}
