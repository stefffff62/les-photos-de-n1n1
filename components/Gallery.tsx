import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Photo } from '../types';

export const Gallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [lightboxImage, setLightboxImage] = useState<Photo | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const categories = [
    { id: 'all', name: 'Tout' },
    { id: 'portrait', name: 'Portrait' },
    { id: 'landscape', name: 'Paysage' },
    { id: 'urban', name: 'Urbain' },
    { id: 'event', name: 'Événement' }
  ];

  const photos: Photo[] = [
    {
      id: 1,
      url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&h=1000&fit=crop',
      title: 'Portrait Studio',
      category: 'portrait',
      description: 'Portrait professionnel en studio'
    },
    {
      id: 2,
      url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
      title: 'Coucher de Soleil',
      category: 'landscape',
      description: 'Paysage montagneux au crépuscule'
    },
    {
      id: 3,
      url: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&h=1000&fit=crop',
      title: 'Architecture Moderne',
      category: 'urban',
      description: 'Photographie urbaine contemporaine'
    },
    {
      id: 4,
      url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=800&h=1000&fit=crop',
      title: 'Portrait Naturel',
      category: 'portrait',
      description: 'Portrait en lumière naturelle'
    },
    {
      id: 5,
      url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=600&fit=crop',
      title: 'Mariage Élégant',
      category: 'event',
      description: 'Photographie de mariage'
    },
    {
      id: 6,
      url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=1000&fit=crop',
      title: 'Montagne Majestueuse',
      category: 'landscape',
      description: 'Vue panoramique des montagnes'
    },
    {
      id: 7,
      url: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&h=600&fit=crop',
      title: 'Rue Nocturne',
      category: 'urban',
      description: 'Ville de nuit'
    },
    {
      id: 8,
      url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1000&fit=crop',
      title: 'Expression Authentique',
      category: 'portrait',
      description: 'Portrait expressif'
    },
    {
      id: 9,
      url: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=800&h=600&fit=crop',
      title: 'Concert Live',
      category: 'event',
      description: 'Photographie de concert'
    }
  ];

  const filteredPhotos =
    selectedCategory === 'all'
      ? photos
      : photos.filter((photo) => photo.category === selectedCategory);

  const openLightbox = (photo: Photo, index: number) => {
    setLightboxImage(photo);
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxImage(null);
  };

  const nextImage = () => {
    const newIndex = (lightboxIndex + 1) % filteredPhotos.length;
    setLightboxIndex(newIndex);
    setLightboxImage(filteredPhotos[newIndex]);
  };

  const prevImage = () => {
    const newIndex = (lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length;
    setLightboxIndex(newIndex);
    setLightboxImage(filteredPhotos[newIndex]);
  };

  return (
    <section id="gallery" className="py-20 px-4 sm:px-6 lg:px-8 bg-surface">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-center text-primary mb-4">
          Galerie
        </h2>
        <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
          Découvrez une sélection de mes meilleurs travaux photographiques
        </p>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                selectedCategory === cat.id
                  ? 'bg-primary text-dark shadow-lg'
                  : 'bg-dark text-gray-400 hover:bg-gray-800 hover:text-white'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPhotos.map((photo, index) => (
            <div
              key={photo.id}
              className="group relative overflow-hidden rounded-xl cursor-pointer aspect-[4/5] bg-gray-800 hover:shadow-2xl transition-all duration-300"
              onClick={() => openLightbox(photo, index)}
            >
              <img
                src={photo.url}
                alt={photo.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-serif font-bold text-primary mb-2">
                    {photo.title}
                  </h3>
                  <p className="text-gray-300 text-sm">{photo.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            className="absolute top-6 right-6 text-white hover:text-primary transition-colors z-20"
            onClick={closeLightbox}
            aria-label="Close lightbox"
          >
            <X className="w-8 h-8" />
          </button>

          <button
            className="absolute left-4 md:left-8 text-white hover:text-primary transition-colors z-20"
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
            aria-label="Previous image"
          >
            <ChevronLeft className="w-10 h-10 md:w-12 md:h-12" />
          </button>

          <div
            className="max-w-5xl max-h-[90vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxImage.url}
              alt={lightboxImage.title}
              className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
            />
          </div>

          <button
            className="absolute right-4 md:right-8 text-white hover:text-primary transition-colors z-20"
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
            aria-label="Next image"
          >
            <ChevronRight className="w-10 h-10 md:w-12 md:h-12" />
          </button>

          <div className="absolute bottom-6 left-0 right-0 text-center text-white z-20">
            <h3 className="text-2xl font-serif font-bold text-primary mb-2">
              {lightboxImage.title}
            </h3>
            <p className="text-gray-400">{lightboxImage.description}</p>
            <p className="text-gray-500 mt-2 text-sm">
              {lightboxIndex + 1} / {filteredPhotos.length}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};