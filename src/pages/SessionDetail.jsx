// src/pages/SessionDetail.jsx (AMÉLIORÉE)
// Améliorations incluses :
// ✔️ Sélecteur design (B/C/D)
// ✔️ Barre d’infos premium
// ✔️ Navigation séance précédente / suivante
// ✔️ Galerie dynamique selon choix

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";

// Galleries
import GalleryB from "../components/galleries/GalleryB";
import GalleryC from "../components/galleries/GalleryC";
import GalleryD from "../components/galleries/GalleryD";

// import { GalleryB } from "../components/GalleryB";
// import { GalleryC } from "../components/GalleryC";
// import { GalleryD } from "../components/GalleryD";




export default function SessionDetail() {
  const { sessionId } = useParams();
  const navigate = useNavigate();

  const [session, setSession] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [allSessions, setAllSessions] = useState([]);

  // Sélecteur de design : B par défaut
  const [selectedDesign, setSelectedDesign] = useState("B");

  // AJOUTEZ CETTE LIGNE pour GalleryB
  const [openIndex, setOpenIndex] = useState(-1);

  useEffect(() => {
    async function load() {
      if (!sessionId) return;

      // Charger toutes les séances (pour navigation)
      const { data: sessionList } = await supabase
        .from("sessions")
        .select("id, title, created_at")
        .order("created_at", { ascending: true });

      setAllSessions(sessionList || []);

      // Charger la séance actuelle
      const { data: sessionData } = await supabase
        .from("sessions")
        .select("*")
        .eq("id", sessionId)
        .single();

      // Charger ses photos
      const { data: photosData } = await supabase
        .from("photos")
        .select("*")
        .eq("session_id", sessionId);

      setSession(sessionData);
      setPhotos(photosData || []);

      // AJOUTEZ CES LIGNES pour debugger
      console.log("Photos chargées:", photosData);
      console.log("Nombre de photos:", photosData?.length);

      setLoading(false);
    }

    load();
  }, [sessionId]);

  if (loading) return <p className="p-6">Chargement...</p>;
  if (!session) return <p className="p-6 text-red-500">Séance introuvable.</p>;

  const cover = session.cover_url || (photos[0] && photos[0].image_url);

  // TROUVER PREV ET NEXT
  const index = allSessions.findIndex((s) => s.id === sessionId);
  const prev = index > 0 ? allSessions[index - 1] : null;
  const next = index < allSessions.length - 1 ? allSessions[index + 1] : null;

  // Design dynamique
  const renderGallery = () => {
    console.log("=== DEBUG GALLERY ===");
    console.log("Selected Design:", selectedDesign);
    console.log("Photos:", photos);
    console.log("Photos length:", photos.length);
    console.log("First photo:", photos[0]);

    if (selectedDesign === "B") return <GalleryB title="Galerie" photos={photos} openIndex={openIndex} setOpenIndex={setOpenIndex} />;
    if (selectedDesign === "C") return <GalleryC title="Galerie" photos={photos} />;
    return <GalleryD title="Galerie" photos={photos} />;
  };

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-10">
      {/* COVER */}
      {cover && (
        <div className="w-full h-80 rounded-xl overflow-hidden shadow-xl">
          <img src={cover} alt="Cover" className="w-full h-full object-cover" />
        </div>
      )}

      {/* TITRE + DESCRIPTION */}
      <div className="space-y-3">
        <h1 className="text-4xl font-semibold text-gray-900">{session.title}</h1>
        <p className="text-gray-600">{session.description || "Aucune description."}</p>
      </div>

      {/* BARRE PREMIUM */}
      <div className="p-4 bg-gray-100 rounded-lg shadow flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-gray-700">Date : {session.date || "—"}</p>
          <p className="text-sm text-gray-700">Photos : {photos.length}</p>
        </div>

        {/* Switch Design */}
        <div className="flex gap-2">
          {['B', 'C', 'D'].map((d) => (
            <button
              key={d}
              onClick={() => setSelectedDesign(d)}
              className={`px-3 py-1 rounded border ${
                selectedDesign === d
                  ? "bg-black text-white"
                  : "bg-white text-gray-700 hover:bg-gray-200"
              }`}
            >
              Design {d}
            </button>
          ))}
        </div>

        {/* Retour */}
        <button
          onClick={() => navigate("/sessions")}
          className="px-3 py-1 border rounded hover:bg-gray-200"
        >
          ← Retour
        </button>
      </div>

      {/* NAVIGATION PREV / NEXT */}
      <div className="flex justify-between text-gray-700 text-sm">
        <div>
          {prev && (
            <button
              className="underline"
              onClick={() => navigate(`/session/${prev.id}`)}
            >
              ← {prev.title}
            </button>
          )}
        </div>

        <div>
          {next && (
            <button
              className="underline"
              onClick={() => navigate(`/session/${next.id}`)}
            >
              {next.title} →
            </button>
          )}
        </div>
      </div>

      {/* BOUTON TÉLÉCHARGER TOUT (ZIP) */}
<div className="flex justify-end mb-6">
  <button
    onClick={async () => {
        try {
        const JSZip = (await import("jszip")).default;
        const zip = new JSZip();

        for (const photo of photos) {
          try {
            // Extraire le chemin depuis l'URL complète ou utiliser le chemin stocké
            let filePath = photo.image_url;
            
            // Si image_url est une URL complète, extraire le chemin
            if (filePath.includes('/storage/v1/object/public/')) {
              const parts = filePath.split('/storage/v1/object/public/');
              if (parts[1]) {
                filePath = parts[1];
              }
            }
            
            // Retirer le nom du bucket si présent
            if (filePath.startsWith('session-photos/')) {
              filePath = filePath.replace('session-photos/', '');
            }
            
            // Télécharger depuis Supabase Storage correctement
            const { data, error } = await supabase.storage
              .from('session-photos') // Nom de votre bucket
              .download(filePath);

            if (error) {
              console.error(`Erreur téléchargement ${photo.id}:`, error);
              continue;
            }

            // Utiliser l'ID de la photo ou un nom de fichier propre
            const filename = filePath.split('/').pop() || `photo_${photo.id}.jpeg`;
            zip.file(filename, data);
          } catch (err) {
            console.error(`Échec ajout photo ${photo.id}:`, err);
          }
        }

        const blob = await zip.generateAsync({ type: "blob" });
        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = `${session.title.replace(/\s+/g, "_")}.zip`;
        a.click();
        URL.revokeObjectURL(url);
      } catch (error) {
        console.error("Erreur création ZIP:", error);
        alert("Erreur lors de la création du fichier ZIP");
      }
    }}
    className="px-4 py-2 bg-black text-white rounded shadow hover:bg-gray-800"
  >
    Télécharger toute la séance (ZIP)
  </button>
</div>


      {/* GALERIE DYNAMIQUE */}
      {renderGallery()}
    </div>
  );
}

