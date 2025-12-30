import React, { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export default function ClientDesignC({ session, photos }) {
  const [openIndex, setOpenIndex] = useState(-1);

  const slides = photos.map((p) => ({
    src: p.image_url,
    width: 2000,
    height: 1500,
  }));

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-10">

      {/* Header haut de gamme */}
      <div className="p-5 rounded-xl bg-black text-white shadow-lg border border-gray-700">
        <h1 className="text-3xl font-bold mb-1">{session.title}</h1>
        <p className="text-gray-300">{session.description}</p>
      </div>

      {/* Grille premium */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {photos.map((p, index) => (
          <div
            key={p.id}
            className="overflow-hidden rounded-xl shadow-md bg-gray-900 cursor-pointer"
            onClick={() => setOpenIndex(index)}
          >
            <img
              src={p.image_url}
              alt=""
              className="w-full h-full object-cover hover:scale-110 transition"
            />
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

