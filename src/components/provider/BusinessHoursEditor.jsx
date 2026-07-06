import { defaultBusinessHours } from '../../validations/serviceSchemas';
const days = Object.keys(defaultBusinessHours);
const label = (day) => day.charAt(0).toUpperCase() + day.slice(1);
export default function BusinessHoursEditor({ value = defaultBusinessHours, onChange }) {
  const hours = { ...defaultBusinessHours, ...value };
  const updateDay = (day, patch) => onChange?.({ ...hours, [day]: { ...hours[day], ...patch } });
  return <div className="space-y-3">
    {days.map((day) => <div key={day} className="rounded-xl border border-slate-200 bg-white p-3">
      <div className="grid gap-3 sm:grid-cols-[1fr_120px_120px] sm:items-center">
        <label className="flex items-center gap-3 font-medium text-slate-800"><input type="checkbox" className="h-5 w-5 accent-brand-700" checked={!hours[day]?.isClosed} onChange={(e)=>updateDay(day,{ isClosed: !e.target.checked })}/>{label(day)}</label>
        <input type="time" className="input" disabled={hours[day]?.isClosed} value={hours[day]?.opensAt || ''} onChange={(e)=>updateDay(day,{ opensAt: e.target.value })}/>
        <input type="time" className="input" disabled={hours[day]?.isClosed} value={hours[day]?.closesAt || ''} onChange={(e)=>updateDay(day,{ closesAt: e.target.value })}/>
      </div>
    </div>)}
  </div>;
}
