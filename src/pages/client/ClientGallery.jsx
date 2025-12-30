import { useEffect, useState } from "react";
import { supabase } from "../../supabaseClient";
import { useParams } from "react-router-dom";
import Lightbox from "yet-another-react-lightbox";
// import "react-image-lightbox/style.css";

// export default function ClientGallery_Premium() {
//  const { id } = useParams();
//  const [photos, setPhotos] = useState([]);
//  const [sessionName, setSessionName] = useState("");
//  const [lightboxIndex, setLightboxIndex] = useState(0);
//  const [isOpen, setIsOpen] = useState(false);
//
//  useEffect(() => {
//    loadPhotos();
//  }, []);

  async function loadPhotos() {
    const { data: sessionData } = await supabase
      .from("sessions")
      .select("name")
      .eq("id", id)
      .single();

    setSessionName(sessionData?.name || "Séance");

    const { data: files } = await supabase.storage
       // .from("session-photos")
      .from("session-photos")   
      .list(id + "/", { limit: 200 });

    if (!files) return;

    const urls = files.map((file) =>
      supabase.storage
        // .from("session-photos")
        .from("session-photos") 
        .getPublicUrl(id + "/" + file.name).data.publicUrl
    );

    setPhotos(urls);
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold mb-6">{sessionName}</h1>

      <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
        {photos.map((url, index) => (
          <div
            key={index}
            className="rounded-lg overflow-hidden shadow-md hover:shadow-xl transition cursor-pointer"
            onClick={() => {
              setLightboxIndex(index);
              setIsOpen(true);
            }}
          >
            <img
              src={url}
              className="w-full transition-all duration-300 hover:scale-[1.03]"
            />
          </div>
        ))}
      </div>

      {isOpen && (
        <Lightbox
          mainSrc={photos[lightboxIndex]}
          nextSrc={photos[(lightboxIndex + 1) % photos.length]}
          prevSrc={photos[(lightboxIndex + photos.length - 1) % photos.length]}
          onCloseRequest={() => setIsOpen(false)}
          onMovePrevRequest={() =>
            setLightboxIndex(
              (lightboxIndex + photos.length - 1) % photos.length
            )
          }
          onMoveNextRequest={() =>
            setLightboxIndex((lightboxIndex + 1) % photos.length)
          }
        />
      )}
    </div>
  );
}

