import { getAllProviders, getAllServicesForAdmin, getAllUsers, getFraudReports, getKycDocuments, getAllReviewsForAdmin } from './adminService';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from '../app/firebase';

const safe = (value) => String(value ?? '').replaceAll('"', '""');
const rowsToCsv = (rows) => {
  if (!rows.length) return '';
  const headers = Array.from(new Set(rows.flatMap((row) => Object.keys(row))));
  return [headers.join(','), ...rows.map((row) => headers.map((header) => `"${safe(row[header])}"`).join(','))].join('\n');
};
const download = (content, fileName, type = 'text/csv;charset=utf-8') => {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  a.click();
  URL.revokeObjectURL(url);
};
const flatten = (item) => Object.fromEntries(Object.entries(item || {}).map(([key, value]) => [key, value?.toDate?.()?.toISOString?.() || (typeof value === 'object' ? JSON.stringify(value) : value)]));

export async function getBookingsReport() { const snap = await getDocs(query(collection(db, 'bookings'), orderBy('createdAt', 'desc'))); return snap.docs.map((d) => flatten({ id: d.id, ...d.data() })); }
export async function getProvidersReport() { return (await getAllProviders()).map(flatten); }
export async function getCustomersReport() { return (await getAllUsers()).filter((u) => u.role === 'customer').map(flatten); }
export async function getReviewsReport() { return (await getAllReviewsForAdmin()).map(flatten); }
export async function getFraudReportExport() { return (await getFraudReports()).map(flatten); }
export async function getKycReport() { return (await getKycDocuments()).map(flatten); }
export async function getServiceReport() { return (await getAllServicesForAdmin()).map(flatten); }
export function exportCsv(rows, fileName) { download(rowsToCsv(rows), fileName); }
export function exportExcelCompatibleCsv(rows, fileName) { download(`\ufeff${rowsToCsv(rows)}`, fileName.endsWith('.csv') ? fileName : `${fileName}.csv`, 'text/csv;charset=utf-8'); }
