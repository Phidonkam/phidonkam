import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getUnreadNotificationCount } from '../../services/notificationService';
import NotificationDropdown from './NotificationDropdown';
export default function NotificationBell(){ const { currentUser }=useAuth(); const [open,setOpen]=useState(false); const [count,setCount]=useState(0); useEffect(()=>{ if(currentUser?.uid) getUnreadNotificationCount(currentUser.uid).then(setCount); },[currentUser?.uid, open]); return <div className="relative"><button className="btn-outline relative" onClick={()=>setOpen(!open)} aria-label="Notifications">🔔{count? <span className="absolute -right-1 -top-1 rounded-full bg-red-600 px-1.5 text-xs text-white">{count}</span>:null}</button>{open?<NotificationDropdown/>:null}</div>; }
