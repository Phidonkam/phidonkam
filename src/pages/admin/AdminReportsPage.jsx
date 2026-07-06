import { useState } from 'react';
import PageHeader from '../../components/common/PageHeader';
import { exportCsv, exportExcelCompatibleCsv, getBookingsReport, getCustomersReport, getFraudReportExport, getKycReport, getProvidersReport, getReviewsReport, getServiceReport } from '../../services/reportExportService';

const reports = [
  ['Bookings Report', 'booking-report.csv', getBookingsReport], ['Providers Report', 'providers-report.csv', getProvidersReport], ['Customers Report', 'customers-report.csv', getCustomersReport], ['Reviews Report', 'reviews-report.csv', getReviewsReport], ['Fraud Report', 'fraud-report.csv', getFraudReportExport], ['KYC Report', 'kyc-report.csv', getKycReport], ['Service Report', 'service-report.csv', getServiceReport],
];
export default function AdminReportsPage(){
  const [busy, setBusy] = useState(''); const [message, setMessage] = useState('');
  const run = async (label, file, loader, excel=false) => { setBusy(label); setMessage(''); try { const rows = await loader(); excel ? exportExcelCompatibleCsv(rows, file) : exportCsv(rows, file); setMessage(`${label} exported with ${rows.length} rows.`); } catch (e) { setMessage(e.message || 'Export failed.'); } finally { setBusy(''); } };
  return <div className="space-y-6"><PageHeader title="Business Reports" description="Export operational data for accountant, admin review, and launch tracking. CSV opens in Excel and Google Sheets." />{message ? <p className="rounded-2xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-800">{message}</p> : null}<div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{reports.map(([label,file,loader]) => <section key={label} className="rounded-3xl border bg-white p-5 shadow-sm"><h2 className="text-lg font-black">{label}</h2><p className="mt-2 text-sm text-slate-600">Download clean report data. PDF-ready formatting can be added later from this structure.</p><div className="mt-4 flex flex-wrap gap-2"><button disabled={Boolean(busy)} onClick={()=>run(label,file,loader,false)} className="btn-primary">{busy===label?'Exporting...':'CSV'}</button><button disabled={Boolean(busy)} onClick={()=>run(label,file,loader,true)} className="btn-outline">Excel CSV</button></div></section>)}</div></div>;
}
