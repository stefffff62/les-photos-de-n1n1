// src/Admin/AIGenerator.jsx
import React, { useState } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai'; // Import corrigé
import { supabase } from '../supabaseClient';
import { useNavigate } from 'react-router-dom';

// Initialisation de l'API
const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

function AIGenerator() {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  
  const MODEL_NAME = "gemini-2.0-flash-exp"; // Modèle mis à jour

  const generateConcept = async () => {
    if (!prompt.trim()) {
      setError("Veuillez entrer une idée pour la génération.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // 1. Obtenir le modèle
      const model = genAI.getGenerativeModel({ 
        model: MODEL_NAME,
        generationConfig: {
          responseMimeType: "application/json",
        },
        systemInstruction: `
          Vous êtes un générateur de concepts d'idées de site web.
          Le résultat doit être une chaîne JSON valide contenant un seul objet.
          L'objet doit avoir les champs 'title' (max 80 caractères) et 'description' (max 500 caractères, détaillant l'idée).
          N'incluez aucun texte supplémentaire en dehors du JSON.
        `
      });

      // 2. Générer le contenu
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const jsonText = response.text().trim();
      
      // 3. Parser et valider la réponse JSON
      let generatedConcept;
      try {
        generatedConcept = JSON.parse(jsonText);
      } catch (e) {
        throw new Error("Erreur de formatage JSON de l'IA. Réponse reçue : " + jsonText);
      }
      
      // 4. Ajouter le nouveau concept à Supabase
      const conceptToSave = {
        title: generatedConcept.title || 'Titre par défaut',
        description: generatedConcept.description || 'Description manquante',
        is_published: false,
      };

      const { error: dbError } = await supabase
        .from('concepts')
        .insert([conceptToSave]);

      if (dbError) {
        throw new Error("Erreur de sauvegarde dans la base de données : " + dbError.message);
      }

      // 5. Succès et Redirection
      alert(`Concept généré et sauvegardé : "${conceptToSave.title}"`);
      navigate('/admin/concepts');

    } catch (e) {
      console.error(e);
      setError(e.message || "Une erreur inconnue est survenue lors de la génération.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-2xl mx-auto bg-white shadow-lg rounded-lg">
      <h1 className="text-3xl font-bold mb-6">Générateur de Concepts IA (Gemini)</h1>
      <p className="mb-6 text-gray-600">Décrivez une idée, et l'IA vous fournira un concept structuré pour votre site.</p>

      {error && (
        <div className="p-3 mb-4 text-sm text-red-800 rounded-lg bg-red-100" role="alert">
          Erreur: {error}
        </div>
      )}

      <div className="space-y-4">
        <div>
          <label htmlFor="prompt" className="block text-sm font-medium text-gray-700">
            Votre idée (ex: une plateforme de recettes à base de légumes oubliés)
          </label>
          <textarea
            id="prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows="4"
            required
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
            disabled={loading}
          />
        </div>

        <button
          onClick={generateConcept}
          disabled={loading}
          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? 'Génération et Sauvegarde en cours...' : 'Générer et Sauvegarder le Concept'}
        </button>
      </div>
    </div>
  );
}

export default AIGenerator;
