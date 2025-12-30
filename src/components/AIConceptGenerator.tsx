import React, { useState } from 'react';
import { Sparkles, Loader } from 'lucide-react';
//import { GoogleGenerativeAI } from '@google/genai';
import { GoogleGenerativeAI } from "@google/generative-ai";
// On importe ShootType comme une valeur réelle (plus de "type" devant)
//import type { ShootType, ConceptResult } from '../types';
import { ShootType, ConceptResult } from '../types';

export const AIConceptGenerator: React.FC = () => {
// On s'assure que ShootType est défini avant de l'utiliser
  const [shootType, setShootType] = useState<ShootType>(ShootType.PORTRAIT);
  const [mood, setMood] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ConceptResult | null>(null);
  const [error, setError] = useState('');

  const shootTypes = [
    ShootType.PORTRAIT,
    ShootType.WEDDING,
    ShootType.LANDSCAPE,
    ShootType.URBAN,
    ShootType.EVENT,
    ShootType.PRODUCT
  ];

  const generateConcept = async () => {
    if (!mood.trim()) {
      setError('Veuillez décrire l\'ambiance souhaitée');
      return;
    }

    setIsLoading(true);
    setError('');
    setResult(null);

    try {
      //const apiKey = process.env.GEMINI_API_KEY;
     // CORRECTION IMPORTANTE ICI : Utilisation de import.meta.env pour Vite
      const apiKey = import.meta.env.VITE_GOOGLE_AI_API_KEY;
      if (!apiKey) {
        throw new Error('API key not configured .env file');
      }

      const genAI = new GoogleGenerativeAI(apiKey);
    // Utilisation du modèle flash (plus rapide et souvent suffisant) ou pro
      const model = genAI.getGenerativeModel({ model: 'gemini-2.5-pro' });

      const prompt = `En tant qu'expert en photographie, génère un concept créatif pour une séance photo de type "${shootType}" avec l'ambiance suivante: "${mood}".

Réponds UNIQUEMENT au format JSON suivant (sans texte supplémentaire):
{
  "title": "Titre créatif du concept",
  "lighting": "Description précise de l'éclairage à utiliser",
  "location": "Lieu suggéré pour la prise de vue",
  "wardrobe": "Suggestions de tenues/style vestimentaire",
  "vibe": "Description de l'ambiance générale"
}`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      // Clean the response to extract JSON
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('Invalid response format');
      }

      const conceptData = JSON.parse(jsonMatch[0]);
      setResult(conceptData);
    } catch (err) {
      console.error('Error generating concept:', err);
      setError('Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="ai-concept" className="py-20 px-4 sm:px-6 lg:px-8 bg-dark">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/20 rounded-full mb-6">
            <Sparkles className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
            Générateur de Concepts IA
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Laissez l'intelligence artificielle vous inspirer avec des idées créatives pour vos séances photo
          </p>
        </div>

        <div className="bg-surface rounded-2xl p-6 md:p-8 shadow-2xl border border-white/10">
          <div className="space-y-6">
            {/* Shoot Type Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">
                Type de séance photo
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {shootTypes.map((type) => (
                  <button
                    key={type}
                    // @ts-ignore - Pour éviter les conflits de type stricts temporair
                    onClick={() => setShootType(type)}
                    className={`px-4 py-3 rounded-lg font-medium transition-all ${
                      shootType === type
                        ? 'bg-primary text-dark shadow-lg'
                        : 'bg-dark text-gray-400 hover:bg-gray-800 hover:text-white'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Mood Input */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">
                Décrivez l'ambiance souhaitée
              </label>
              <textarea
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                placeholder="Ex: Romantique et intemporel, avec une touche de nostalgie vintage..."
                rows={4}
                className="w-full bg-dark border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none"
              />
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-4">
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )}

            {/* Generate Button */}
            <button
              onClick={generateConcept}
              disabled={isLoading}
              className="w-full py-4 bg-primary text-dark font-bold rounded-lg hover:bg-yellow-500 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-2"
            >
              {isLoading ? (
                <>
                  <Loader className="w-5 h-5 animate-spin" />
                  <span>Génération en cours...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>Générer un concept</span>
                </>
              )}
            </button>

            {/* Result Display */}
            {result && (
              <div className="mt-8 space-y-6 animate-fade-in">
                <div className="border-t border-gray-700 pt-6">
                  <h3 className="text-2xl font-serif font-bold text-primary mb-6">
                    {result.title}
                  </h3>

                  <div className="space-y-4">
                    <div className="bg-dark rounded-lg p-4">
                      <h4 className="font-semibold text-white mb-2">💡 Éclairage</h4>
                      <p className="text-gray-300">{result.lighting}</p>
                    </div>

                    <div className="bg-dark rounded-lg p-4">
                      <h4 className="font-semibold text-white mb-2">📍 Lieu</h4>
                      <p className="text-gray-300">{result.location}</p>
                    </div>

                    <div className="bg-dark rounded-lg p-4">
                      <h4 className="font-semibold text-white mb-2">👗 Tenue</h4>
                      <p className="text-gray-300">{result.wardrobe}</p>
                    </div>

                    <div className="bg-dark rounded-lg p-4">
                      <h4 className="font-semibold text-white mb-2">✨ Ambiance</h4>
                      <p className="text-gray-300">{result.vibe}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
