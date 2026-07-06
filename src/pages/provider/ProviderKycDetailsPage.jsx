import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getProviderKycDocumentById } from '../../services/kycService';
import KycDocumentPreview from '../../components/kyc/KycDocumentPreview';
import StatusBadge from '../../components/common/StatusBadge';
export default function ProviderKycDetailsPage(){ const { documentId }=useParams(); const { currentUser }=useAuth(); const [item,setItem]=useState(null); useEffect(()=>{ if(documentId && currentUser?.uid) getProviderKycDocumentById(documentId,currentUser.uid).then(setItem); },[documentId,currentUser?.uid]); if(!item) return <div className="card p-6">Document not found.</div>; return <div className="space-y-4"><Link className="btn-outline" to="/provider/kyc">Back</Link><div className="card p-5"><div className="flex flex-wrap justify-between gap-3"><div><h2 className="text-xl font-black capitalize">{item.documentType}</h2><p className="text-sm text-slate-600">{item.fileName}</p></div><StatusBadge value={item.status}/></div>{item.remarks?<p className="mt-3 rounded-xl bg-red-50 p-3 text-red-700">{item.remarks}</p>:null}</div><KycDocumentPreview item={item}/></div>; }
