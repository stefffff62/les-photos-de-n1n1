import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export default function GalleryB({ photos, openIndex, setOpenIndex }) {
    console.log("GalleryB - Photos reçues:", photos);
    console.log("GalleryB - Nombre:", photos?.length);

  const slides = photos.map((p) => ({
    src: p.image_url,
    width: 2000,
    height: 1500,
  }));

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {photos.map((p, index) => (
          <img
            key={p.id}
            src={p.image_url}
            alt=""
            className="rounded-md shadow cursor-pointer hover:opacity-80 transition"
            onClick={() => setOpenIndex(index)}
          />
        ))}
      </div>

      <Lightbox
        open={openIndex >= 0}
        close={() => setOpenIndex(-1)}
        index={openIndex}
        slides={slides}
      />
    </>
  );
}

