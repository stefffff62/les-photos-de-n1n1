// --------------------------------------------------------------
// Page : UploadSession.jsx  (zone Admin)
// --------------------------------------------------------------
// Objectif :
//  - Créer une nouvelle séance photo
//  - Upload des photos vers Storage bucket "session-photos"
//  - Enregistrer dans la table SQL "photos"
//  - Gestion du design + date + infos
// --------------------------------------------------------------

import React, { useState, useEffect } from "react";
import { supabase } from "../supabaseClient";

export default function UploadSession() {
  const [title, setTitle] = useState("");
  const [clientId, setClientId] = useState("");
  const [clients, setClients] = useState([]);
  const [session, setSession] = useState(null);
  const [files, setFiles] = useState([]);
  const [description, setDescription] = useState("");
  const [sessionDate, setSessionDate] = useState("");
  const [designVersion, setDesignVersion] = useState("A");
  const [loading, setLoading] = useState(true); // ✅ true au départ

  // --------------------------------------------------------------
  // 1. Charger la session au montage
  // --------------------------------------------------------------
  useEffect(() => {
    const initSession = async () => {
      try {
        const { data: { session }, error } = await supabase.auth.getSession();
        
        if (error) {
          console.error('Erreur récupération session:', error);
        }
        
        setSession(session);
        console.log('Session active:', session);
        console.log('User ID:', session?.user?.id);
      } catch (error) {
        console.error('Erreur init session:', error);
      } finally {
        setLoading(false);
      }
    };

    initSession();
  }, []);

  // --------------------------------------------------------------
  // 2. Charger les clients quand la session est disponible
  // --------------------------------------------------------------
  useEffect(() => {
    if (session) {
      loadClients();
    }
  }, [session]);

  const loadClients = async () => {
    if (!session) {
      console.log('Pas de session pour charger les clients');
      return;
    }

    try {
      const { data, error } = await supabase
        .from("clients")
        .select("id, email, firstname, lastname")
        // ✅ Suppression du filtre user_id si la colonne n'existe pas
        // .eq('user_id', session.user.id)
        .order("lastname", { ascending: true });

      if (error) {
        console.error("Erreur chargement clients :", error);
        return;
      }

      console.log("Clients chargés:", data);
      setClients(data || []);
    } catch (error) {
      console.error("Erreur loadClients:", error);
    }
  };

  // --------------------------------------------------------------
  // PROCESSUS D'UPLOAD COMPLET
  // --------------------------------------------------------------
  const handleUpload = async (e) => {
    e.preventDefault();

    // ✅ Vérification session
    if (!session) {
      alert('Vous devez être connecté pour uploader des photos');
      return;
    }

    setLoading(true);

    try {
      // ----------------------------------------------------------
      // 1) Créer la séance dans SQL
      // ----------------------------------------------------------
      const { data: sessionData, error: sessionError } = await supabase
        .from("sessions")
        .insert([
          {
            title,
            description,
            client_id: clientId,
            design_version: designVersion,
            date: sessionDate || null,
            // user_id: session.user.id, // ❌ Commenté si la colonne n'existe pas
          },
        ])
        .select()
        .single();

      if (sessionError) {
        console.error("Erreur création session :", sessionError);
        alert("Erreur lors de la création de la séance.");
        return;
      }

      const sessionId = sessionData.id;

      // ----------------------------------------------------------
      // 2) Upload de chaque fichier dans Storage
      // ----------------------------------------------------------
      for (const file of files) {
        // Générer un nom de fichier unique
        const ext = file.name.split(".").pop();
        const filePath = `${sessionId}/${Date.now()}-${Math.random()
          .toString(36)
          .substring(2)}.${ext}`;

        // Upload vers le bucket Storage
        const { error: uploadError } = await supabase.storage
          .from("session-photos")
          .upload(filePath, file);

        if (uploadError) {
          console.error("Erreur upload :", uploadError);
          continue;
        }

        // ----------------------------------------------------------
        // 3) Récupérer l'URL publique
        // ----------------------------------------------------------
        const { data: urlData } = supabase.storage
          .from("session-photos")
          .getPublicUrl(filePath);

        const publicUrl = urlData.publicUrl;

        // ----------------------------------------------------------
        // 4) Insérer dans la table photos
        // ----------------------------------------------------------
        const { error: photoError } = await supabase.from("photos").insert({
          user_id: session.user.id,
          session_id: sessionId,
          image_url: publicUrl,
          storage_path: filePath,
          file_name: file.name,
          caption: "",
        });

        if (photoError) {
          console.error("Erreur insertion photo :", photoError);
          alert(`Erreur insertion photo: ${photoError.message}`);
        }
      }

      alert("Séance + photos uploadées avec succès !");
      
      // Réinitialiser le formulaire
      setTitle("");
      setDescription("");
      setClientId("");
      setFiles([]);
      setSessionDate("");
      setDesignVersion("A");
    } catch (err) {
      console.error("Erreur inattendue :", err);
      alert(`Erreur: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  // --------------------------------------------------------------
  // AFFICHAGE CONDITIONNEL
  // --------------------------------------------------------------
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-xl">Chargement...</p>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-center">
          <p className="text-xl mb-4">Vous devez être connecté</p>
          <a href="/login" className="text-blue-500 underline">
            Se connecter
          </a>
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------
  // RENDU UI
  // --------------------------------------------------------------
  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">➕ Nouvelle séance photo</h1>

      <form onSubmit={handleUpload} className="space-y-6">

        {/* TITRE */}
        <div>
          <label className="block font-semibold">Titre</label>
          <input
            className="border p-2 w-full rounded"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        {/* CLIENT */}
        <div>
          <label className="block font-semibold">Client</label>
          <select
            className="border p-2 w-full rounded"
            value={clientId}
            onChange={(e) => setClientId(e.target.value)}
            required
          >
            <option value="">Sélectionner un client</option>
            {clients.map((c) => (
              <option key={c.id} value={c.id}>
                {c.firstname} {c.lastname} ({c.email})
              </option>
            ))}
          </select>
        </div>

        {/* DATE */}
        <div>
          <label className="block font-semibold">Date de la séance</label>
          <input
            type="date"
            className="border p-2 rounded"
            value={sessionDate}
            onChange={(e) => setSessionDate(e.target.value)}
          />
        </div>

        {/* DESIGN VERSION */}
        <div>
          <label className="block font-semibold">Design utilisé</label>
          <select
            className="border p-2 w-full rounded"
            value={designVersion}
            onChange={(e) => setDesignVersion(e.target.value)}
          >
            <option value="A">Design A</option>
            <option value="B">Design B</option>
            <option value="C">Design C</option>
            <option value="D">Design D</option>
          </select>
        </div>

        {/* DESCRIPTION */}
        <div>
          <label className="block font-semibold">Description</label>
          <textarea
            className="border p-2 w-full h-28 rounded"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        {/* PHOTOS */}
        <div>
          <label className="block font-semibold">Photos</label>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={(e) => setFiles(Array.from(e.target.files))}
            required
          />
          {files.length > 0 && (
            <p className="text-sm text-gray-600 mt-1">
              {files.length} fichier(s) sélectionné(s)
            </p>
          )}
        </div>

        {/* SUBMIT */}
        <button
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 disabled:bg-gray-400"
          type="submit"
          disabled={loading}
        >
          {loading ? "Upload en cours…" : "Créer la séance"}
        </button>
      </form>
    </div>
  );
}
