import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import SavedSearchCard from '../../components/customer/SavedSearchCard';
import EmptyState from '../../components/common/EmptyState';
import { deleteSavedSearch, getSavedSearches } from '../../services/savedSearchService';
export default function SavedSearchesPage(){ const { currentUser }=useAuth(); const [items,setItems]=useState([]); async function load(){ if(currentUser?.uid)setItems(await getSavedSearches(currentUser.uid).catch(()=>[])); } useEffect(()=>{load();},[currentUser]); async function remove(item){ await deleteSavedSearch(item.id); toast.success('Saved search deleted'); load(); } return <div><h1 className="mb-4 text-2xl font-black">Saved searches</h1><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{items.map(i=><SavedSearchCard key={i.id} item={i} onDelete={remove}/>)}</div>{!items.length?<EmptyState title="No saved searches" description="Save useful filters from the services page."/>:null}</div> }
