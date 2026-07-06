const types=['fake_provider','fake_service','abusive_content','wrong_price','payment_issue','spam','unsafe_behavior','other'];
export default function ReportTypeSelect(props){ return <select className="input" {...props}>{types.map(t=><option key={t} value={t}>{t.replaceAll('_',' ')}</option>)}</select>; }
