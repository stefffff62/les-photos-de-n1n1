import React, { useEffect, useState } from "react";
// import GalleryD from "../components/GalleryD";
import { GalleryD } from "../components/GalleryD"; 
import { supabase } from "../supabaseClient";
import { useParams } from "react-router-dom";

export default function SessionGallery() {
  const { sessionId } = useParams(); 
  const [photos, setPhotos] = useState([]);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fallback si pas de sessionId → photos de démo
  const demoPhotos = [
    { id: "1", url: "/samples/1.jpg" },
    { id: "2", url: "/samples/2.jpg" },
    { id: "3", url: "/samples/3.jpg" },
  ];

  useEffect(() => {
    async function load() {
      if (!sessionId) {
        setPhotos(demoPhotos);
        setSession({ title: "Galerie de démonstration" });
        setLoading(false);
        return;
      }

      // Charger la séance
      const { data: sessionData } = await supabase
        .from("sessions")
        .select("*")
        .eq("id", sessionId)
        .single();

      // Charger les photos
      const { data: photosData } = await supabase
        .from("photos")
        .select("*")
        .eq("session_id", sessionId);

      setSession(sessionData);
      setPhotos(photosData || []);
      setLoading(false);
    }

    load();
  }, [sessionId]);

  if (loading) return <p className="p-6">Chargement...</p>;

  if (!photos.length)
    return (
      <p className="p-6">
        Aucune photo trouvée pour cette séance.
        <br />
        (Ou bien utilisez /test-gallery pour tester avec des images démo)
      </p>
    );

  return (
    <GalleryD
      title={session?.title || "Séance photo"}
      photos={photos}
    />
  );
}

