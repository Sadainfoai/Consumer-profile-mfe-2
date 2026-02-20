/**
 * Entry point for the application
 * Exports the App component for use in standalone or mounted modes
 */

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useMFEContext } from './bootstrap';
import ProfilePageRoute from './pages/ProfilePageRoute';
import ErrorBoundary from './components/ErrorBoundary';
import '@/styles/index.css';
import './App.css';

function RootRedirect(): React.ReactElement {
  const location = useLocation();
  return <Navigate to={{ pathname: '/profile', search: location.search }} replace />;
}

/**
 * Main App component
 * Configures routing with support for both standalone and host-mounted modes
 */
function App(): React.ReactElement {
  const { basePath } = useMFEContext();

  return (
    <ErrorBoundary>
      <BrowserRouter basename={basePath}>
        <Routes>
          {/* Redirect root to /profile */}
          <Route path="/" element={<RootRedirect />} />

          {/* Profile page */}
          <Route path="/profile" element={<ProfilePageRoute />} />

          {/* Catch-all: redirect to /profile */}
          <Route path="*" element={<Navigate to="/profile" replace />} />
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
