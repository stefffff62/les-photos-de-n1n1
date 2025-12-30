/*
File: src/components/session/SessionDesignD.jsx
Project: LesPhotosDeN1N1

Rôle :
- Rendu visuel de la séance photo
- Design D (masonry via CSS columns)

⚠️ Important :
- Aucune logique de data ici
- Aucune dépendance à Supabase
- Ce composant reçoit TOUT via des props

Design :
- Actif depuis le 23/12/2025
- Les designs B et C sont volontairement exclus
*/

import React from "react";

export default function SessionDesignD({
  photos,
  onOpenLightbox,
  onDownloadPhoto,
}) {

  /*
    Sécurisation des photos affichées :
    - on ignore les photos sans image_url
    - évite bugs lightbox / clics sur images non chargées
  */
  const visiblePhotos = photos.filter(photo => photo.image_url);

  /*
    Sécurité :
    - On ne rend rien si la liste est vide ou absente
    - Le parent gère déjà les états loading / error
  */
  if (!photos || photos.length === 0) {
    return null;
  }

  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
      {visiblePhotos.map((photo, index) => (
        <div
          key={photo.id}
          className="break-inside-avoid"
        >
          <img
            src={photo.image_url}
            alt={photo.caption || photo.file_name}
            loading="lazy"
            decoding="async"
            className="w-full mb-2 rounded cursor-pointer bg-gray-100 aspect-[3/2] object-cover"
            onClick={() => onOpenLightbox(index)}
          />

          <div className="flex justify-between items-center text-sm">
            <div className="truncate">
              {photo.file_name}
            </div>

            <button
              onClick={() => onDownloadPhoto(photo)}
              className="text-sm px-2 py-1 border rounded"
            >
              ↓
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

