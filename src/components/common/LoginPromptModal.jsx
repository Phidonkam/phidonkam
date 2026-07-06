import { Link } from 'react-router-dom';
export default function LoginPromptModal({ message = 'Please login to continue.' }) { return <div className="card p-4"><p className="font-semibold">{message}</p><div className="mt-3 flex gap-2"><Link className="btn-primary px-3" to="/login">Login</Link><Link className="btn-outline px-3" to="/register/customer">Create account</Link></div></div>; }
