import React, { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export default function ClientDesignD({ session, photos }) {
  const [openIndex, setOpenIndex] = useState(-1);

  const slides = photos.map((p) => ({
    src: p.image_url,
    width: 2000,
    height: 1500,
  }));

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-12">

      {/* Banner cinéma */}
      <div className="relative w-full h-64 rounded-xl overflow-hidden shadow-2xl">
        <img
          src={photos[0]?.image_url}
          alt=""
          className="w-full h-full object-cover blur-sm opacity-70"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white backdrop-blur-sm">
          <h1 className="text-5xl font-bold drop-shadow-xl">{session.title}</h1>
          <p className="mt-2 text-lg opacity-80">{session.description}</p>
        </div>
      </div>

      {/* Grille immersive */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {photos.map((p, index) => (
          <div
            key={p.id}
            className="relative group cursor-pointer"
            onClick={() => setOpenIndex(index)}
          >
            <img
              src={p.image_url}
              alt=""
              className="rounded-xl shadow-xl group-hover:brightness-75 transition object-cover w-full h-72"
            />
            <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-white text-xl font-semibold">
              Voir
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      <Lightbox
        open={openIndex >= 0}
        close={() => setOpenIndex(-1)}
        index={openIndex}
        slides={slides}
      />
    </div>
  );
}

