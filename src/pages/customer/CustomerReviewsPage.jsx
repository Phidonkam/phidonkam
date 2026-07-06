import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import ReviewCard from '../../components/reviews/ReviewCard';
import EmptyState from '../../components/common/EmptyState';
import { getCustomerReviews } from '../../services/reviewService';
export default function CustomerReviewsPage(){ const { currentUser }=useAuth(); const [items,setItems]=useState([]); useEffect(()=>{ if(currentUser?.uid)getCustomerReviews(currentUser.uid).then(setItems).catch(()=>setItems([])); },[currentUser]); return <div><h1 className="mb-4 text-2xl font-black">My reviews</h1><div className="grid gap-4">{items.map(r=><ReviewCard key={r.id} review={r}/>)}</div>{!items.length?<EmptyState title="No reviews yet" description="Completed bookings can be reviewed here."/>:null}</div> }
