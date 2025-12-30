/*
File: src/pages/Client/SessionView.jsx
Projet: LesPhotosDeN1N1

But:
- Affiche une séance photo côté client (lecture seule)

Évolution (23/12/2025) :
- Le Design D (masonry) est désormais le design ACTIF
- Les designs B et C sont conservés à titre de référence UX
- Toute logique conditionnelle de sélection de design est désactivée

⚠️ Important :
- Ce composant est un CONTENEUR (data + état)
- Le rendu est volontairement simple et centralisé
*/

import React, { useEffect, useState } from "react";
import { supabase } from "../../supabaseClient";
import { useParams } from "react-router-dom";
import SessionDesignD from "@/components/session/SessionDesignD";
import SessionLightbox from "@/components/session/SessionLightbox";

export default function SessionView({ sessionId: propSessionId }) {

  /*
    Logs de debug (conservés volontairement)
    Utiles pour vérifier :
    - que le fichier est bien chargé
    - que la sessionId est bien transmise
  */

    if (import.meta.env.DEV) {
        console.log("✅ SessionView.jsx chargé", {
            fichier: "src/pages/Client/SessionView.jsx",
            sessionIdProp: propSessionId,
        });
    }

  /*
    Récupération de la sessionId :
    - prioritairement via la prop
    - sinon via l’URL (React Router)
  */
  const params = useParams?.();
  const sessionId = propSessionId || params?.sessionId || null;

  // -----------------------
  // États principaux
  // -----------------------
  const [session, setSession] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // -----------------------
  // Lightbox (état centralisé)
  // -----------------------
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  /*
    Chargement :
    - de la session
    - des photos associées
    - génération d’URLs signées Supabase
  */
  useEffect(() => {
    console.log("📸 Chargement de la session :", sessionId);

    if (!sessionId) {
      setError("Aucun sessionId fourni.");
      setLoading(false);
      return;
    }

    let mounted = true;

    async function loadSessionAndPhotos() {
      setLoading(true);
      setError(null);

      try {
        // -----
        // Session
        // -----
        const { data: sessionData, error: sessionError } = await supabase
          .from("sessions")
          .select("id, title, description, design_version, date")
          .eq("id", sessionId)
          .single();

        if (sessionError) throw sessionError;
        if (!sessionData) throw new Error("Séance introuvable.");

        // -----
        // Photos
        // -----
        const { data: photosData, error: photosError } = await supabase
          .from("photos")
          .select("id, storage_path, file_name, caption")
          .eq("session_id", sessionId)
          .order("id", { ascending: true });

        if (photosError) throw photosError;

        /*
          Génération des URLs signées (bucket : session-photos)
          Durée : 1 heure
        */
        const photosWithUrls = await Promise.all(
          (photosData || []).map(async (photo) => {
            const { data, error } = await supabase.storage
              .from("session-photos")
              .createSignedUrl(photo.storage_path, 3600);

            if (error) {
              console.error("Signed URL error", error);
              return { ...photo, image_url: null };
            }

            return {
              ...photo,
              image_url: data.signedUrl,
            };
          })
        );

        if (mounted) {
          setSession(sessionData);
          setPhotos(photosWithUrls);
        }

      } catch (err) {
        console.error(err);
        if (mounted) setError(err.message || "Erreur lors du chargement.");
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadSessionAndPhotos();

    return () => {
      mounted = false;
    };
  }, [sessionId]);

  // -----------------------
  // Lightbox helpers
  // -----------------------
  function openLightbox(index) {
    setLightboxIndex(index);
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    setLightboxIndex(-1);
    document.body.style.overflow = "auto";
  }

  function prevLightbox() {
    setLightboxIndex((i) => (i > 0 ? i - 1 : i));
  }

  function nextLightbox() {
    setLightboxIndex((i) => (i < photos.length - 1 ? i + 1 : i));
  }

  // -----------------------
  // Téléchargement
  // -----------------------
  async function downloadPhoto(photo) {
    try {
      if (!photo.image_url) throw new Error("URL absente.");

      const a = document.createElement("a");
      a.href = photo.image_url;
      a.download = photo.file_name || "photo.jpg";
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (err) {
      console.error("Téléchargement échoué", err);
      setError("Impossible de télécharger la photo.");
    }
  }

  // ===================================================================
  // RENDER PRINCIPAL
  // ===================================================================
  return (
    <div className="p-6 max-w-6xl mx-auto">
      {loading ? (
        <div className="text-center py-12">Chargement…</div>
      ) : error ? (
        <div className="text-center text-red-600">{error}</div>
      ) : !session ? (
        <div className="text-center">Séance introuvable.</div>
      ) : (
        <>
          <header className="mb-6">
            <h1 className="text-2xl font-bold">{session.title}</h1>
            {session.description && (
              <p className="text-gray-600 mt-1">{session.description}</p>
            )}
            <div className="text-sm text-gray-500 mt-1">
              Design actif : D (masonry)
            </div>
          </header>

          <main className="mb-6">
            {photos.length === 0 ? (
              <div className="text-center text-gray-600">
                Aucune photo disponible.
              </div>
            ) : (
              <SessionDesignD
                photos={photos}
                onOpenLightbox={openLightbox}
                onDownloadPhoto={downloadPhoto}
              />
            )}
          </main>

          <SessionLightbox
            photos={photos}
            index={lightboxIndex}
            onClose={closeLightbox}
            onPrev={prevLightbox}
            onNext={nextLightbox}
            onDownload={downloadPhoto}
          />

          {/*
            Ancienne lightbox inline
            Extraite dans :
            src/components/session/SessionLightbox.jsx

            Conservée uniquement à titre documentaire.
          */}
        </>
      )}
    </div>
  );
}

