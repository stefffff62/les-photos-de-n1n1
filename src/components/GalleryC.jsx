/* =====================================
src/components/GalleryC.jsx
Design C - Masonry / dynamique
- Masonry effect with CSS columns
- Slightly stronger hover
- Framer motion entrance
===================================== */

// src/components/GalleryC.jsx
import React, { useState } from "react";
import LightboxC from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";


export function GalleryC({ photos }) {
const [openIndex, setOpenIndex] = useState(-1);


return (
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
{photos.map((photo, idx) => (
<div key={photo.id} className="relative group">
<img
src={photo.image_url}
alt="photo"
className="w-full h-56 object-cover rounded-xl shadow cursor-pointer"
onClick={() => setOpenIndex(idx)}
/>


{/* Bouton Télécharger */}
<a
href={photo.image_url}
download
className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition"
>
Télécharger
</a>
</div>
))}


<LightboxC
open={openIndex >= 0}
close={() => setOpenIndex(-1)}
index={openIndex}
slides={photos.map((p) => ({ src: p.image_url }))}
/>
</div>
);
}
