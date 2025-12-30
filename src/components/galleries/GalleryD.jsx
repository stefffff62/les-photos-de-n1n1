import Masonry from "react-masonry-css";
import "./masonry.css"; // on crée ce fichier juste après !

export default function GalleryD({ photos }) {
    console.log("GalleryD - Photos reçues:", photos);
    console.log("GalleryD - Nombre:", photos?.length);

  const breakpointColumns = {
    default: 4,
    1100: 3,
    700: 2,
    500: 1,
  };

  return (
    <Masonry
      breakpointCols={breakpointColumns}
      className="masonry-grid"
      columnClassName="masonry-grid_column"
    >
      {photos.map((p) => (
        <img
          key={p.id}
          src={p.image_url}
          alt=""
          className="rounded shadow mb-4"
        />
      ))}
    </Masonry>
  );
}

