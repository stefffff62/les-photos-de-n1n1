/* =====================================
src/components/GalleryB.jsx
Design B - Minimalist & épuré
- Uniform square grid
- Very light hover
- Simple Lightbox
===================================== */


// src/components/GalleryB.jsx
import React from "react";
import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";


export function GalleryB({ photos, title, openIndex, setOpenIndex }) {

 console.log("GalleryB - Photos reçues:", photos);
 console.log("GalleryB - Nombre:", photos?.length);
  
  const slides = photos.map((p) => ({
    src: p.image_url,
    width: 2000,
    height: 1500,
  }));

 const [index, setIndex] = useState(-1);


return (
<div className="space-y-6">
<h2 className="text-2xl font-semibold">{title}</h2>
<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
{photos.map((photo, i) => (
<div key={photo.id} className="relative group">
<img
src={photo.image_url}
alt={photo.alt}
className="w-full h-40 object-cover rounded-lg cursor-pointer"
onClick={() => setIndex(i)}
/>


{/* Télécharger individuel */}
<a
href={photo.image_url}
download
className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition"
>
Télécharger
</a>
</div>
))}
</div>


<Lightbox
open={index >= 0}
close={() => setIndex(-1)}
index={index}
slides={photos.map((p) => ({ src: p.image_url }))}
/>
</div>
);
}
