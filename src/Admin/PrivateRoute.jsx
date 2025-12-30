// src/Admin/PrivateRoute.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';

const PrivateRoute = () => {
  // ⚠️ VERSION SIMPLIFIÉE POUR TEST
  return <Outlet />;
};

export default PrivateRoute;
