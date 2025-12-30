/*
File: src/pages/Admin/SessionsList.jsx
Liste des séances (côté admin)
*/

import React, { useEffect, useState } from "react";
import { supabase } from "../../supabaseClient";
import { Link } from "react-router-dom";

export default function SessionsList() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadSessions() {
      setLoading(true);
      const { data, error } = await supabase
        .from("sessions")
        .select("id, title, date, design_version")
        .order("date", { ascending: false });

      if (error) setError(error.message);
      else setSessions(data);

      setLoading(false);
    }

    loadSessions();
  }, []);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Liste des séances</h1>

      {loading && <div>Chargement...</div>}
      {error && <div className="text-red-600">{error}</div>}

      <div className="space-y-3">
        {sessions.map((s) => (
          <div key={s.id} className="border p-4 rounded shadow-sm flex justify-between items-center">
            <div>
              <h2 className="text-lg font-semibold">{s.title}</h2>
              <div className="text-sm text-gray-500">{new Date(s.date).toLocaleString()}</div>
              <div className="text-sm text-gray-500">Design : {s.design_version}</div>
            </div>

            <div className="flex gap-2">
              <Link
                to={`/session/${s.id}`}
                className="px-3 py-1 bg-black text-white rounded"
              >
                Voir
              </Link>

              <Link
                to={`/admin/edit-session/${s.id}`}
                className="px-3 py-1 border rounded"
              >
                Modifier
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
