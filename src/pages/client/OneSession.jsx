// src/pages/client/OneSession.jsx

import DownloadZip from "../../components/DownloadZip";

export default function OneSession() {
  // ⚠️ Mets un ID de session qui existe dans ta base Supabase
  const sessionId = 1;          
  // ⚠️ Si ta session n’a pas de share_token, laisse null
  const shareToken = null;      

  return (
    <div style={{ padding: "20px" }}>
      <h1>Photos de la session {sessionId}</h1>

      <p>Clique sur le bouton ci-dessous pour télécharger toutes les photos en ZIP :</p>

      <DownloadZip sessionId={sessionId} shareToken={shareToken} />
    </div>
  );
}

