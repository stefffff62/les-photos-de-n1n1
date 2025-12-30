import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";

// Page : Liste des séances photo (Admin)
// - Affiche toutes les séances
// - Client, titre, description, date
// - Bouton voir (rediriger vers /admin/session/:id)
// - Bouton supprimer

export default function SessionsList() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);
  

  useEffect(() => {
    loadSessions();
  }, []);

  async function loadSessions() {
    setLoading(true);
//    const { data, error } = await supabase
      const { data: user } = await supabase.auth.getUser();
      .from("sessions")
      .select("id, title, description, created_at, client_id")
      .eq("client_id", user.user.id);

    if (error) console.error(error);
    else setSessions(data);

    setLoading(false);
  }

  async function deleteSession(id) {
    const confirmDelete = window.confirm("Supprimer cette séance ? Toutes les photos seront effacées.");
    if (!confirmDelete) return;

    const { error } = await supabase.from("sessions").delete().eq("id", id);

    if (error) {
      setMessage("Erreur : " + error.message);
    } else {
      setMessage("Séance supprimée.");
      loadSessions();
    }
  }

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold">Toutes les séances photo</h1>

      {message && <div className="p-3 bg-blue-100 rounded">{message}</div>}

      {loading ? (
        <p>Chargement...</p>
      ) : sessions.length === 0 ? (
        <p>Aucune séance pour le moment.</p>
      ) : (
        <div className="space-y-4">
          {sessions.map((s) => (
            <div key={s.id} className="border p-4 rounded shadow-sm bg-white flex justify-between items-start">
              <div className="space-y-1">
                <h2 className="text-lg font-semibold">{s.title}</h2>
                <p className="text-sm text-gray-600">Client ID : {s.client_id}</p>
                <p className="text-sm text-gray-600">{s.description}</p>
                <p className="text-xs text-gray-500">{new Date(s.created_at).toLocaleString()}</p>
              </div>

              <div className="flex flex-col gap-2">
                <a
                  href={`/admin/session/${s.id}`}
                  className="bg-black text-white px-3 py-1 rounded text-sm text-center"
                >
                  Voir
                </a>
                
                <button
                  className="bg-red-600 text-white px-3 py-1 rounded text-sm"
                  onClick={() => deleteSession(s.id)}
                >
                  Supprimer
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
