/* =====================================
src/components/GalleryD.jsx
Design D - Premium / Asymétrique
- Controlled asymmetric layout
- Cinematic lightbox
- Elegant typography
===================================== */

// ---------------------------------------------------------------
// src/components/GalleryD.jsx
import React, { useState } from "react";
import LightboxD from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";


export function GalleryD({ photos }) {
const [current, setCurrent] = useState(-1);


return (
<div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
{photos.map((photo, idx) => (
<div key={photo.id} className="relative group">
<img
src={photo.image_url}
className="w-full h-32 md:h-40 object-cover rounded-lg shadow cursor-pointer"
onClick={() => setCurrent(idx)}
/>


{/* Télécharger */}
<a
href={photo.image_url}
download
className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition"
>
Télécharger
</a>
</div>
))}


<LightboxD
open={current >= 0}
close={() => setCurrent(-1)}
index={current}
slides={photos.map((p) => ({ src: p.image_url }))}
/>
</div>
);
}
