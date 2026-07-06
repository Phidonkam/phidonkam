import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { router } from './app/router';
import ErrorBoundary from './components/common/ErrorBoundary';
import './styles/index.css';

ReactDOM.createRoot(document.getElementById('root')).render(<React.StrictMode><AuthProvider><ErrorBoundary><RouterProvider router={router}/></ErrorBoundary><Toaster position="top-right"/></AuthProvider></React.StrictMode>);
