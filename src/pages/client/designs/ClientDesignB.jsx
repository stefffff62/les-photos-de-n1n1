import React, { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export default function ClientDesignB({ session, photos }) {
  const [openIndex, setOpenIndex] = useState(-1);

  const slides = photos.map((p) => ({
    src: p.image_url,
    width: 2000,
    height: 1500,
  }));

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-8">

      {/* En-tête de séance */}
      <header className="space-y-2">
        <h1 className="text-4xl font-bold text-gray-900">{session.title}</h1>
        <p className="text-gray-600">{session.description}</p>
      </header>

      {/* Galerie */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {photos.map((p, index) => (
          <img
            key={p.id}
            src={p.image_url}
            alt=""
            className="rounded-lg shadow cursor-pointer hover:scale-[1.02] transition"
            onClick={() => setOpenIndex(index)}
          />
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

