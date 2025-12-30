/*
File: src/components/session/SessionLightbox.jsx
Project: LesPhotosDeN1N1

Rôle :
- Affichage de la lightbox (modal plein écran)
- Visualisation d’une photo en grand
- Navigation précédente / suivante
- Téléchargement

⚠️ Important :
- Ce composant est PURE UI
- Il ne gère aucun état interne métier
- Il ne connaît ni Supabase ni la session
*/


import React, { useEffect, useCallback, useRef } from "react";

export default function SessionLightbox({
  photos,
  index,
  onClose,
  onPrev,
  onNext,
  onDownload,
}) {
  // Sécurité : si aucun index valide, on ne rend rien
  if (!photos || index < 0 || !photos[index]) {
    return null;
  }

  const photo = photos[index];

  // Préchargement de l’image suivante (UX)
  useEffect(() => {
    if (photos[index + 1]?.image_url) {
      const img = new Image();
      img.src = photos[index + 1].image_url;
    }
  }, [index, photos]);


  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-label="Agrandissement de la photo"
      onClick={onClose}
    >

      <div
        className="relative max-w-5xl w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={photo.image_url}
          alt={photo.caption || photo.file_name}
          className="w-full max-h-[80vh] object-contain rounded"
        />

      const handleKeyDown = useCallback(
        (e) => {
            if (e.key === "Escape") onClose();
            if (e.key === "ArrowLeft") onPrev();
            if (e.key === "ArrowRight") onNext();
        },
        [onClose, onPrev, onNext]
        );

      const closeButtonRef = useRef(null);

        useEffect(() => {
            closeButtonRef.current?.focus();
            window.addEventListener("keydown", handleKeyDown);
            return () => window.removeEventListener("keydown", handleKeyDown);
        }, [handleKeyDown]);


        {/* Bouton fermeture */}
        <button
          ref={closeButtonRef} 
          aria-label="Fermer la photo"
          onClick={onClose}
          className="absolute top-3 right-3 bg-white/90 rounded px-3 py-1"
        >
          Fermer
        </button>

        {/* Navigation précédente */}
        <div className="absolute left-3 top-1/2 -translate-y-1/2">
          <button
            aria-label="Photo précédente"
            onClick={onPrev}
            className="bg-white/90 rounded px-3 py-1 mr-2"
          >
            ‹
          </button>
        </div>

        {/* Navigation suivante */}
        <div className="absolute right-3 top-1/2 -translate-y-1/2">
          <button
            aria-label="Photo suivante"
            onClick={onNext}
            className="bg-white/90 rounded px-3 py-1"
          >
            ›
          </button>
        </div>

        {/* Footer */}
        <div className="mt-2 flex justify-between items-center text-sm text-white">
          <div className="truncate">{photo.file_name}</div>
          <button
            aria-label="Télécharger la photo"
            onClick={() => onDownload(photo)}
            className="bg-white/90 text-black rounded px-3 py-1"
          >
            Télécharger
          </button>
        </div>
      </div>
    </div>
  );
}

