// ---------------------------------------------------------------------
// Page : ClientSessionDetail.jsx
// ---------------------------------------------------------------------
// Ce composant charge une séance client et renvoie automatiquement
// vers le bon design (B, C ou D) selon session.design_version.
// ---------------------------------------------------------------------

import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "../../supabaseClient";

// Import des designs
import ClientDesignB from "./designs/ClientDesignB";
import ClientDesignC from "./designs/ClientDesignC";
import ClientDesignD from "./designs/ClientDesignD";

export default function ClientSessionDetail() {
  const { id } = useParams(); // ID de la séance
  const [session, setSession] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);

  // ---------------------------------------------------------------------
  // Chargement de la séance + photos
  // ---------------------------------------------------------------------
  useEffect(() => {
    async function load() {
      // Charger la séance
      const { data: sessionData, error: sessionError } = await supabase
        .from("sessions")
        .select("*")
        .eq("id", id)
        .single();

      if (sessionError) {
        console.error("Erreur séance :", sessionError);
        setLoading(false);
        return;
      }

      setSession(sessionData);

      // Charger les photos
      const { data: photosData, error: photosError } = await supabase
        .from("photos")
        .select("*")
        .eq("session_id", id)
        .order("created_at");

      if (photosError) console.error("Erreur photos :", photosError);

      setPhotos(photosData || []);
      setLoading(false);
    }

    load();
  }, [id]);

  if (loading)
    return <p className="text-center mt-10 text-gray-600">Chargement…</p>;

  if (!session)
    return (
      <p className="text-center mt-10 text-red-600">
        Séance introuvable ⚠️
      </p>
    );

  // ---------------------------------------------------------------------
  // ROUTAGE AUTOMATIQUE VERS LE BON DESIGN
  // ---------------------------------------------------------------------
  const version = (session.design_version || "B").toUpperCase();

  if (version === "C") {
    return <ClientDesignC session={session} photos={photos} />;
  }

  if (version === "D") {
    return <ClientDesignD session={session} photos={photos} />;
  }

  // Version par défaut → design B
  return <ClientDesignB session={session} photos={photos} />;
}

