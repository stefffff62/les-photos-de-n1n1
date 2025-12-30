// src/components/PublicSite.jsx
import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient'; // Import du client Supabase

function PublicSite() {
  const [concepts, setConcepts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPublicConcepts();
  }, []);

  const fetchPublicConcepts = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('concepts')
        // 💡 AJOUTER image_url et tags à la sélection
      .select('title, description, image_url, tags') // Ne récupérer que ce qui est nécessaire
      .eq('is_published', true)    // 💡 FILTRER UNIQUEMENT LES CONCEPTS PUBLIÉS
      .order('created_at', { ascending: false });

    if (error) {
      setError("Erreur lors du chargement du contenu.");
      console.error('Erreur Supabase:', error);
      setConcepts([]);
    } else {
      setConcepts(data);
    }
    setLoading(false);
  };

  if (loading) return <div className="text-center p-8">Chargement du contenu...</div>;
  if (error) return <div className="text-center p-8 text-red-600">Erreur : {error}</div>;
  
  return (
    <div className="container mx-auto p-6">
      <header className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900">Les Concepts Clés de Notre Site</h1>
        <p className="text-lg text-gray-600">Géré par votre interface d'administration sécurisée.</p>
        <a href="/admin/login" className="text-indigo-600 hover:underline mt-2 inline-block text-sm">
            Accès Admin
        </a>
      </header>

      <section className="space-y-8">
        {concepts.length === 0 ? (
          <div className="text-center text-gray-500 border p-6 rounded-lg">
            Aucun concept publié pour l'instant. Ajoutez-en via l'interface d'administration !
          </div>
        ) : (
          concepts.map((concept, index) => (
            <div 
              key={index} 
              className="bg-white p-6 shadow-xl rounded-lg border-l-4 border-indigo-600"
            >
                {/* 💡 AFFICHAGE DE L'IMAGE */}
                {concept.image_url && (
                    <img 
                        src={concept.image_url} 
                        alt={`Image pour le concept ${concept.title}`} 
                        className="w-full h-64 object-cover rounded-lg mb-4 shadow-md"
                    />
                )}
              <h2 className="text-2xl font-semibold mb-3 text-gray-800">{concept.title}</h2>
              <p className="text-gray-700 whitespace-pre-line">{concept.description}</p>
                {/* 💡 AFFICHAGE DES TAGS */}
                {concept.tags && concept.tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                        {concept.tags.map((tag, tagIndex) => (
                            <span 
                                key={tagIndex}
                                className="bg-indigo-100 text-indigo-800 text-xs font-medium px-2.5 py-0.5 rounded-full"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                )}    
            </div>
          ))
        )}
      </section>
    </div>
  );
}

export default PublicSite;
