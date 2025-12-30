import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from "react-responsive-carousel";

export default function GalleryC({ photos }) {
    console.log("GalleryC - Photos reçues:", photos);
    console.log("GalleryC - Nombre:", photos?.length);

  return (
    <Carousel
      dynamicHeight={false}
      showThumbs={true}
      showStatus={false}
      infiniteLoop={true}
      useKeyboardArrows={true}
    >
      {photos.map((p) => (
        <div key={p.id}>
          <img src={p.image_url} />
        </div>
      ))}
    </Carousel>
  );
}

