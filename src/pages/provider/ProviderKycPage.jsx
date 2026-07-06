import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getProviderKycDocuments, getProviderKycStatus } from '../../services/kycService';
import KycStatusCard from '../../components/kyc/KycStatusCard';
import KycDocumentCard from '../../components/kyc/KycDocumentCard';
import KycInfoPanel from '../../components/kyc/KycInfoPanel';
import EmptyState from '../../components/common/EmptyState';
export default function ProviderKycPage(){ const { currentUser }=useAuth(); const [docs,setDocs]=useState([]); const [status,setStatus]=useState('not_submitted'); useEffect(()=>{ if(currentUser?.uid){ getProviderKycDocuments(currentUser.uid).then(setDocs); getProviderKycStatus(currentUser.uid).then(setStatus); }},[currentUser?.uid]); return <div className="grid gap-5 lg:grid-cols-[1fr_320px]"><div className="space-y-5"><KycStatusCard status={status} count={docs.length}/><Link className="btn-primary" to="/provider/kyc/upload">Upload new document</Link>{docs.length?<div className="grid gap-3 sm:grid-cols-2">{docs.map(d=><KycDocumentCard key={d.id} item={d}/>)}</div>:<EmptyState title="No KYC documents" description="Upload your first document to start verification."/>}</div><KycInfoPanel/></div>; }
