import React from 'react';
import { Navigate } from 'react-router-dom';
import { isAuthenticated } from '../utils/auth';

const ProtectedRoute = ({ children }) => {
  if (!isAuthenticated()) {
    // Redirect unauthenticated users to login page
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
