import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { uploadKycDocument } from '../../services/kycService';
import KycUploadForm from '../../components/kyc/KycUploadForm';
export default function ProviderKycUploadPage(){ const { currentUser, userProfile }=useAuth(); const nav=useNavigate(); const [loading,setLoading]=useState(false); const submit=async(data,file)=>{ setLoading(true); try{ await uploadKycDocument(currentUser.uid,{...data, providerName:userProfile?.name, providerBusinessName:userProfile?.businessName},file); toast.success('KYC document submitted'); nav('/provider/kyc'); }catch(e){ toast.error(e.message || 'Upload failed'); }finally{ setLoading(false); } }; return <KycUploadForm onSubmit={submit} loading={loading}/>; }
