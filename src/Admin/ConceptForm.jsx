// src/Admin/ConceptForm.jsx
import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { useParams, useNavigate } from 'react-router-dom';

function ConceptForm() {
  const { id } = useParams(); 
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    is_published: false,
  });
  const [tags, setTags] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      fetchConcept(id);
    }
  }, [id]);

  const fetchConcept = async (conceptId) => {
    setLoading(true);
    const { data, error } = await supabase
      .from('concepts')
      .select('title, description, is_published, tags, image_url')
      .eq('id', conceptId)
      .single();

    if (error) {
      setError("Erreur lors du chargement du concept.");
      console.error('Erreur Supabase:', error);
    } else if (data) {
      setFormData({
        title: data.title,
        description: data.description,
        is_published: data.is_published,
      });
      setTags(data.tags ? data.tags.join(', ') : '');
      setImageUrl(data.image_url || '');
    }
    setLoading(false);
  };
  
  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    let finalImageUrl = imageUrl;

    // 🔥 RÉCUPÉRER L’UTILISATEUR CONNECTÉ (une seule fois)
    const { data: authData, error: authError } = await supabase.auth.getUser();
    console.log("UTILISATEUR CONNECTÉ =", authData?.user);


    if (authError || !authData?.user) {
      setError("Impossible de récupérer l'utilisateur. Veuillez vous reconnecter.");
      setLoading(false);
      return;
    }

    const userId = authData.user.id;

    // 🔥 Upload image si nouvelle image
    if (imageFile) {
      try {
        if (imageFile.size > 5 * 1024 * 1024) {
          setError("L'image ne doit pas dépasser 5MB");
          setLoading(false);
          return;
        }

        const fileExt = imageFile.name.split('.').pop().toLowerCase();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${fileExt}`;

        const { data: uploadData, error: uploadError } = await supabase.storage
          .from('concept-images')
          .upload(fileName, imageFile, {
            cacheControl: '3600',
            upsert: false,
          });

        if (uploadError) {
          console.error('Erreur upload:', uploadError);
          setError("Erreur lors du téléchargement: " + uploadError.message);
          setLoading(false);
          return;
        }

        const { data } = supabase.storage
          .from('concept-images')
          .getPublicUrl(fileName);

        finalImageUrl = data.publicUrl;
      } catch (err) {
        console.error('Erreur inattendue:', err);
        setError("Erreur inattendue lors du téléchargement");
        setLoading(false);
        return;
      }
    }

    const tagsArray = tags.split(',').map(tag => tag.trim()).filter(Boolean);

    // 🔥 DATA À ENVOYER, AVEC author_id
    const conceptData = {
      ...formData,
      tags: tagsArray,
      image_url: finalImageUrl,
      author_id: userId,
    };

    let result;

    if (id) {
      result = await supabase
        .from('concepts')
        .update(conceptData)
        .eq('id', id);
    } else {
      result = await supabase
        .from('concepts')
        .insert([conceptData]);
    }

    if (result.error) {
      setError("Erreur lors de la sauvegarde : " + result.error.message);
      console.error('Erreur de soumission:', result.error);
    } else {
      console.log('Concept sauvegardé avec succès !');
      navigate('/admin/concepts');
    }

    setLoading(false);
  };

  if (loading && id) {
    return <div className="p-8 text-center">Chargement des données...</div>;
  }

  return (
    <div className="p-8 max-w-2xl mx-auto bg-white shadow-lg rounded-lg">
      <h1 className="text-3xl font-bold mb-6">
        {id ? 'Modifier le Concept' : 'Créer un Nouveau Concept'}
      </h1>

      {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">

        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700">
            Titre
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="6"
            required
            className="mt-1 block w-full border rounded-md shadow-sm p-2"
          />
        </div>

        <div>
          <label htmlFor="tags" className="block text-sm font-medium text-gray-700">
            Tags (séparés par des virgules)
          </label>
          <input
            type="text"
            id="tags"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            className="mt-1 block w-full border rounded-md shadow-sm p-2"
          />
        </div>

        <div>
          <label htmlFor="imageFile" className="block text-sm font-medium text-gray-700">
            Image (max 5MB)
          </label>

          {imageUrl && (
            <div className="mt-2 mb-3">
              <p className="text-xs text-gray-500 mb-1">Image actuelle :</p>
              <img 
                src={imageUrl} 
                alt="Concept" 
                className="h-32 w-auto object-cover rounded shadow border" 
              />
            </div>
          )}

          <input
            type="file"
            id="imageFile"
            onChange={(e) => setImageFile(e.target.files?.[0] || null)}
            accept="image/*"
            className="mt-1 block w-full text-sm cursor-pointer"
          />
        </div>

        <div className="flex items-center">
          <input
            type="checkbox"
            id="is_published"
            name="is_published"
            checked={formData.is_published}
            onChange={handleChange}
            className="h-4 w-4 text-indigo-600"
          />
          <label htmlFor="is_published" className="ml-2 text-sm">
            Publier sur le site
          </label>
        </div>

        <div className="flex space-x-4">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 py-2 px-4 rounded-md text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50"
          >
            {loading ? 'Sauvegarde...' : (id ? 'Mettre à jour' : 'Créer')}
          </button>

          <button
            type="button"
            onClick={() => navigate('/admin/concepts')}
            className="flex-1 py-2 px-4 rounded-md border border-gray-300 bg-white hover:bg-gray-50"
          >
            Annuler
          </button>
        </div>
      </form>
    </div>
  );
}

export default ConceptForm;

