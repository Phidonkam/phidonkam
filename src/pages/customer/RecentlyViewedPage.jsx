import { useEffect, useState } from 'react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../../app/firebase';
import { COLLECTIONS } from '../../constants/appConstants';
import { useAuth } from '../../context/AuthContext';
import RecentlyViewedCard from '../../components/customer/RecentlyViewedCard';
import EmptyState from '../../components/common/EmptyState';
export default function RecentlyViewedPage(){ const { currentUser }=useAuth(); const [items,setItems]=useState([]); useEffect(()=>{let ok=true; async function load(){ if(currentUser?.uid){ const snap=await getDocs(query(collection(db,COLLECTIONS.RECENTLY_VIEWED_SERVICES),where('userId','==',currentUser.uid))).catch(()=>({docs:[]})); if(ok)setItems(snap.docs.map(d=>({id:d.id,...d.data()}))); } else { setItems(JSON.parse(localStorage.getItem('phidonkam_recently_viewed_services')||'[]')); } } load(); return()=>{ok=false};},[currentUser]); return <div><h1 className="mb-4 text-2xl font-black">Recently viewed</h1><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{items.map(i=><RecentlyViewedCard key={i.id||i.serviceId} item={i}/>)}</div>{!items.length?<EmptyState title="No recently viewed services" description="Services you open will appear here."/>:null}</div> }
