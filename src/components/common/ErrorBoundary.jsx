import React from 'react';
import { Link } from 'react-router-dom';
import { logClientError } from '../../services/errorLogService';

export default class ErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { hasError: false, error: null }; }
  static getDerivedStateFromError(error) { return { hasError: true, error }; }
  componentDidCatch(error, info) { logClientError(error, { componentStack: info?.componentStack || '', boundary: 'ErrorBoundary' }); }
  render() {
    if (!this.state.hasError) return this.props.children;
    return <div className="min-h-screen bg-slate-50 px-4 py-12">
      <div className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm">
        <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">Something went wrong</p>
        <h1 className="mt-3 text-2xl font-black text-slate-950">PHIDONKAM could not load this page safely.</h1>
        <p className="mt-3 text-slate-600">Please reload the page. If the problem continues, go back home and try again.</p>
        {import.meta.env.DEV && this.state.error ? <pre className="mt-4 max-h-40 overflow-auto rounded-xl bg-slate-900 p-3 text-left text-xs text-white">{String(this.state.error?.message || this.state.error)}</pre> : null}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button className="btn-primary" onClick={() => window.location.reload()}>Reload page</button>
          <Link className="btn-outline" to="/">Go home</Link>
        </div>
      </div>
    </div>;
  }
}
