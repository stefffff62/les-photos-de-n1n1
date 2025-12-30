// Public integration: SessionsList -> SessionDetail -> Gallery
// Full flow for public side

// Directory structure recommende:
// src/pages/
//    - SessionsList.jsx
//    - SessionDetail.jsx
// src/components/
//    - SessionCard.jsx
//    - GalleryB.jsx / GalleryC.jsx / GalleryD.jsx

// 1. SessionsList.jsx
// Regardes toutes sessions (public) avec SessionCard

import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import SessionCard from "../components/SessionCard";
import { useNavigate } from "react-router-dom";

export default function SessionsList() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function load() {
      const { data } = await supabase
        .from("sessions")
        .select("*, photos(*)")
        .order("created_at", { ascending: false });

      // Add auto-cover and photoCount
      const formatted = (data || []).map((s) => ({
        id: s.id,
        title: s.title,
        description: s.description,
        photoCount: s.photos.length,
        coverUrl: s.photos[0]?.image_url || null,
        date: new Date(s.created_at).toLocaleDateString(),
      }));

      setSessions(formatted);
      setLoading(false);
    }

    load();
  }, []);

  if (loading) return <p className="p-6">Chargement...</p>;

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Séances Photos</h1>
      <p className="text-gray-600">Toutes les séances disponibles.</p>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {sessions.map((session) => (
          <SessionCard
            key={session.id}
            session={session}
            onOpen={() => navigate(`/session/${session.id}`)}
          />
        ))}
      </div>
    </div>
  );
}


// 2. SessionDetail.jsx
// Already created previously — unchanged


// 3. Update App.jsx for routing
// Add:
// import SessionsList from "./pages/SessionsList";
// import SessionDetail from "./pages/SessionDetail";
// Then add routes:
// <Route path="/sessions" element={<SessionsList />} />
// <Route path="/session/:sessionId" element={<SessionDetail />} />


// 4. Public homepage integration (optional)
// Example: PublicSite.jsx could link to /sessions

import { Link } from "react-router-dom";

export function PublicSite() {
  return (
    <div className="p-10 text-center space-y-8">
      <h1 className="text-4xl font-bold">Les Photos de N1N1</h1>
      <p className="text-gray-600">Bienvenue sur l'espace client privé.</p>
      <Link
        to="/sessions"
        className="px-4 py-2 bg-black text-white rounded inline-block"
      >
        Voir mes séances
      </Link>
    </div>
  );
}

// End of public integration

