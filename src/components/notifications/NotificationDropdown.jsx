import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getUserNotifications, markNotificationAsRead } from '../../services/notificationService';
import NotificationItem from './NotificationItem';
export default function NotificationDropdown(){ const { currentUser }=useAuth(); const [items,setItems]=useState([]); useEffect(()=>{ if(currentUser?.uid) getUserNotifications(currentUser.uid).then(setItems); },[currentUser?.uid]); const top=items.slice(0,5); return <div className="absolute right-0 z-20 mt-2 w-80 max-w-[calc(100vw-1rem)] rounded-2xl border bg-white p-3 shadow-xl"><div className="mb-2 flex items-center justify-between"><b>Notifications</b><Link className="text-sm font-bold text-emerald-700" to="/notifications">View all</Link></div><div className="space-y-2">{top.length?top.map(n=><NotificationItem key={n.id} item={n} onRead={(x)=>markNotificationAsRead(x.id,currentUser.uid)}/>):<p className="p-4 text-center text-sm text-slate-500">No notifications yet.</p>}</div></div>; }
