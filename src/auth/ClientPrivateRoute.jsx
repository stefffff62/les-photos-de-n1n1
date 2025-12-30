// src/auth/ClientPrivateRoute.jsx
import { supabase } from "../supabaseClient";
import { Navigate, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";

export default function ClientPrivateRoute() {
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState(null);

  useEffect(() => {
    async function check() {
      const { data } = await supabase.auth.getSession();
      setSession(data.session);
      setLoading(false);
    }
    check();
  }, []);

  if (loading) return <p className="p-6">Vérification...</p>;
  if (!session) return <Navigate to="/login-client" replace />;

  return <Outlet />;
}

