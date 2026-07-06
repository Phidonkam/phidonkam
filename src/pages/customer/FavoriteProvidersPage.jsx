import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import FavoriteProviderCard from '../../components/customer/FavoriteProviderCard';
import EmptyState from '../../components/common/EmptyState';
import { getCustomerFavoriteProviders, removeFavoriteProvider } from '../../services/favoriteProviderService';
export default function FavoriteProvidersPage(){ const { currentUser }=useAuth(); const [items,setItems]=useState([]); async function load(){ if(currentUser?.uid)setItems(await getCustomerFavoriteProviders(currentUser.uid).catch(()=>[])); } useEffect(()=>{load();},[currentUser]); async function remove(item){ await removeFavoriteProvider(currentUser.uid,item.providerId); toast.success('Provider removed'); load(); } return <div><h1 className="mb-4 text-2xl font-black">Favorite providers</h1><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{items.map(i=><FavoriteProviderCard key={i.id} item={i} onRemove={remove}/>)}</div>{!items.length?<EmptyState title="No favorite providers" description="Save providers from service details pages."/>:null}</div> }
