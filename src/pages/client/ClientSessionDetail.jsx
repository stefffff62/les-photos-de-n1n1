// --------------------------------------------------------
// FICHIER : src/pages/client/ClientSessionDetail.jsx
// --------------------------------------------------------
// Page affichée par le client lors du clic sur UNE séance.
// Montre :
//  - Détails de la séance
//  - Galerie dynamique selon design_version : B / C / D
//  - Lightbox ou carrousel selon le design choisi
// --------------------------------------------------------

import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "../../supabaseClient";

// 🖼️ Import des 3 galeries
import GalleryB from "../../components/galleries/GalleryB";
import GalleryC from "../../components/galleries/GalleryC";
import GalleryD from "../../components/galleries/GalleryD";

export default function ClientSessionDetail() {
  const { id } = useParams(); // ID de la séance dans l'URL

  const [session, setSession] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [openIndex, setOpenIndex] = useState(-1);

  // --------------------------------------------------------
  // Format date FR
  // --------------------------------------------------------
  function formatDateFR(dateString) {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }

  // --------------------------------------------------------
  // Charger séance + photos
  // --------------------------------------------------------
  useEffect(() => {
    async function loadData() {
      // Charger la séance
      const { data: sessionData, error: sessionError } = await supabase
        .from("sessions")
        .select("*")
        .eq("id", id)
        .single();

      if (sessionError) {
        console.error("Erreur chargement séance :", sessionError);
        return;
      }

      setSession(sessionData);

      // Charger les photos
      const { data: photosData, error: photosError } = await supabase
        .from("photos")
        .select("*")
        .eq("session_id", id)
        .order("created_at");

      if (photosError) {
        console.error("Erreur chargement photos :", photosError);
        return;
      }

      setPhotos(photosData || []);
    }

    loadData();
  }, [id]);

  // --------------------------------------------------------
  // Affichage si la séance n'est pas encore prête
  // --------------------------------------------------------
  if (!session)
    return (
      <p className="text-center mt-10 text-gray-600 text-lg">
        Chargement de la séance…
      </p>
    );

  // Récupération du design (B, C ou D)
  const design = session.design_version || "B";

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-10">

      {/* ----------------------------------------------------
         TITRE + Meta
         ---------------------------------------------------- */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">{session.title}</h1>
        <p className="text-gray-600">
          📅 {session.date ? formatDateFR(session.date) : "Date inconnue"}
        </p>
        <p className="text-gray-600">📸 {photos.length} photos</p>

        <p className="text-sm text-gray-500 italic">
          🎨 Design : 
          <span className="font-semibold text-gray-700"> {design}</span>
        </p>
      </div>

      {/* ----------------------------------------------------
         GALERIE DYNAMIQUE SELON DESIGNVERSION
         ---------------------------------------------------- */}
      <div>
        {design === "B" && (
          <GalleryB
            photos={photos}
            openIndex={openIndex}
            setOpenIndex={setOpenIndex}
          />
        )}

        {design === "C" && <GalleryC photos={photos} />}

        {design === "D" && <GalleryD photos={photos} />}
      </div>
    </div>
  );
}

