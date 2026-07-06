import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import FavoriteServiceCard from '../../components/customer/FavoriteServiceCard';
import EmptyState from '../../components/common/EmptyState';
import { getCustomerFavorites, removeFavoriteService } from '../../services/favoriteService';
export default function CustomerFavoritesPage(){ const { currentUser }=useAuth(); const [items,setItems]=useState([]); async function load(){ if(currentUser?.uid)setItems(await getCustomerFavorites(currentUser.uid).catch(()=>[])); } useEffect(()=>{load();},[currentUser]); async function remove(item){ await removeFavoriteService(currentUser.uid,item.serviceId); toast.success('Removed from favorites'); load(); } return <div><h1 className="mb-4 text-2xl font-black">Favorite services</h1><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{items.map(i=><FavoriteServiceCard key={i.id} item={i} onRemove={remove}/>)}</div>{!items.length?<EmptyState title="No favorite services" description="Tap favorite on a service to save it here."/>:null}</div> }
