// src/components/DownloadZip.jsx

import { useState } from "react";
import JSZip from "jszip";

export default function DownloadZip({ sessionId, shareToken }) {
  const [loading, setLoading] = useState(false);

  const downloadAll = async () => {
    setLoading(true);

    try {
      // 1) Construire l’URL de la fonction Edge
      let url = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/get_signed_urls?sessionId=${sessionId}`;
      if (shareToken) url += `&share_token=${shareToken}`;

      // 2) Appel de la fonction
      const res = await fetch(url);

      // 🔴 TOUJOURS vérifier avant de lire le body
      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Edge Function error: ${text}`);
      }

      // ✅ Lecture unique du JSON
      const data = await res.json();

      if (!data.urls || data.urls.length === 0) {
        alert("Aucune photo trouvée.");
        return;
      }

      // 3) ZIP
      const zip = new JSZip();

      for (const file of data.urls) {
        const resp = await fetch(file.url);
        const blob = await resp.blob();
        zip.file(file.file, blob);
      }

      // 4) Génération + téléchargement du ZIP
      const content = await zip.generateAsync({ type: "blob" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(content);
      a.download = `session-${sessionId}.zip`;
      a.click();

    } catch (err) {
      console.error(err);
      alert("Erreur pendant le téléchargement du ZIP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={downloadAll}
      disabled={loading}
      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded shadow"
    >
      {loading ? "Téléchargement..." : "Télécharger toutes les photos"}
    </button>
  );
}

