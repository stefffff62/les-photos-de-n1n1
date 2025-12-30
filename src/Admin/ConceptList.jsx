// src/Admin/ConceptList.jsx
import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { useNavigate } from 'react-router-dom';

function ConceptList() {
  const [concepts, setConcepts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchConcepts();
  }, []);

  const fetchConcepts = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('concepts')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      setError('Erreur lors du chargement des concepts : ' + error.message);
      console.error('Erreur Supabase:', error);
      setConcepts([]);
    } else {
      setConcepts(data);
    }
    setLoading(false);
  };

    // 3. Fonction de SUPPRESSION (DELETE) 
 const handleDelete = async (conceptId) => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer ce concept ?")) {
      return;
    }
    
    setLoading(true);
    const { error } = await supabase
      .from('concepts')
      .delete()
      .eq('id', conceptId);
      
    if (error) {
      alert("Erreur de suppression : " + error.message);
      console.error('Erreur Supabase:', error);
    } else {
      setConcepts(concepts.filter(c => c.id !== conceptId));
      alert("Concept supprimé avec succès !");
    }
    setLoading(false);
  };

  // Affichage des états
  if (loading) return <div className="p-8 text-center">Chargement des concepts...</div>;
  if (error) return <div className="p-8 text-red-600 text-center">{error}</div>;

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Gestion des Concepts</h1>
      
     {/* 💡 BOUTON D'AJOUT (Navigation vers le formulaire de création) */}
      <button 
        onClick={() => navigate('/admin/concepts/new')}
        className="mb-6 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
      >
        + Ajouter un Nouveau Concept
      </button>

      {concepts.length === 0 ? (
        <div className="p-8 text-center border rounded-lg bg-gray-50">
          <h2 className="text-xl font-semibold">Aucun concept trouvé.</h2>
          <p>Cliquez sur "Ajouter un Nouveau Concept" pour commencer.</p>
        </div>
      ) : (
        <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
          <thead className="bg-gray-200">
            <tr>
              <th className="py-2 px-4 text-left">Titre</th>
              <th className="py-2 px-4 text-left">Publié</th>
              <th className="py-2 px-4 text-left">Date</th>
              <th className="py-2 px-4 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {concepts.map((concept) => (
              <tr key={concept.id} className="border-t hover:bg-gray-50">
                <td className="py-2 px-4 max-w-xs truncate">{concept.title}</td>
                <td className="py-2 px-4">
                  {concept.is_published ? '✅ Oui' : '❌ Non'}
                </td>
                <td className="py-2 px-4">
                  {new Date(concept.created_at).toLocaleDateString('fr-FR')}
                </td>
                <td className="py-2 px-4 space-x-2">
                 {/* 💡 BOUTON MODIFIER (Navigation vers le formulaire d'édition) */}
                  <button 
                    onClick={() => navigate(`/admin/concepts/edit/${concept.id}`)}
                    className="text-indigo-600 hover:text-indigo-900 text-sm"
                  >
                    Modifier
                  </button>
                    {/* 💡 BOUTON SUPPRIMER (Appel de la fonction handleDelete) */}
                  <button 
                    onClick={() => handleDelete(concept.id)}
                    className="text-red-600 hover:text-red-900 text-sm"
                  >
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ConceptList;
