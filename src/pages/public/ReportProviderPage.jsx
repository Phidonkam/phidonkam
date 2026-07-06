import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import ReportForm from '../../components/reports/ReportForm';
import ReportSuccessCard from '../../components/reports/ReportSuccessCard';
import { createProviderReport } from '../../services/reportService';
export default function ReportProviderPage(){ const { providerId }=useParams(); const { currentUser, userProfile }=useAuth(); const [done,setDone]=useState(false); const [loading,setLoading]=useState(false); if(!currentUser) return <div className="container-safe py-10"><div className="card p-6 text-center"><h1 className="text-2xl font-black">Login required</h1><Link className="btn-primary mt-4" to="/login">Login</Link></div></div>; const submit=async(data,file)=>{ setLoading(true); try{ await createProviderReport(providerId,{...data, reporterId:currentUser.uid, reporterName:userProfile?.name || currentUser.email, reporterRole:userProfile?.role, reporterEmail:currentUser.email},file); toast.success('Report submitted'); setDone(true);}catch(e){toast.error(e.message || 'Report failed')}finally{setLoading(false)}}; return <div className="container-safe max-w-2xl py-10">{done?<ReportSuccessCard/>:<ReportForm title="Report this provider" onSubmit={submit} loading={loading}/>}</div>; }
