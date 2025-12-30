// src/Admin/TestStorage.jsx
import React, { useState } from 'react';
import { supabase } from '../supabaseClient';

function TestStorage() {
  const [testResult, setTestResult] = useState('');
  const [loading, setLoading] = useState(false);

  const testStorageConnection = async () => {
    setLoading(true);
    setTestResult('🔍 Test en cours...\n\n');

    try {
      // DEBUG: Afficher la config Supabase
      setTestResult(prev => prev + '🔧 Configuration Supabase:\n');
      setTestResult(prev => prev + `   URL: ${import.meta.env.VITE_SUPABASE_URL}\n`);
      setTestResult(prev => prev + `   Key existe: ${!!import.meta.env.VITE_SUPABASE_ANON_KEY}\n\n`);
      
      // 1. Vérifier si le bucket existe
      setTestResult(prev => prev + '📦 Vérification des buckets...\n');
      const { data: buckets, error: bucketsError } = await supabase.storage.listBuckets();
      
      if (bucketsError) {
        setTestResult(prev => prev + `❌ Erreur listBuckets: ${bucketsError.message}\n`);
        setLoading(false);
        return;
      }

      setTestResult(prev => prev + `✅ ${buckets.length} bucket(s) trouvé(s)\n`);
      setTestResult(prev => prev + `   Buckets: ${buckets.map(b => b.name).join(', ')}\n\n`);

      // 🔧 RECHERCHE DU BON BUCKET
      const conceptBucket = buckets.find(b => b.name === 'images conceptuelles');
      
      if (!conceptBucket) {
        setTestResult(prev => prev + `❌ Le bucket 'images conceptuelles' n'existe pas!\n\n`);
        setTestResult(prev => prev + `📝 Buckets disponibles:\n`);
        buckets.forEach(b => {
          setTestResult(prev => prev + `   - "${b.name}" (${b.public ? 'Public' : 'Privé'})\n`);
        });
        setLoading(false);
        return;
      }

      setTestResult(prev => prev + `✅ Bucket 'images conceptuelles' trouvé\n`);
      setTestResult(prev => prev + `   - Public: ${conceptBucket.public ? 'Oui ✅' : 'Non ❌'}\n`);
      setTestResult(prev => prev + `   - ID: ${conceptBucket.id}\n\n`);

      // 2. Tester l'upload d'un fichier
      setTestResult(prev => prev + '📤 Test d\'upload...\n');
      const testBlob = new Blob(['Test de contenu'], { type: 'text/plain' });
      const testFile = new File([testBlob], 'test.txt', { type: 'text/plain' });
      const testFileName = `test-${Date.now()}.txt`;

      // 🔧 NOM DU BUCKET CORRIGÉ
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('images conceptuelles')
        .upload(testFileName, testFile);

      if (uploadError) {
        setTestResult(prev => prev + `❌ Erreur upload: ${uploadError.message}\n`);
        setTestResult(prev => prev + `   Code: ${uploadError.statusCode || 'N/A'}\n\n`);
        
        if (uploadError.message.includes('row-level security')) {
          setTestResult(prev => prev + `🔐 Problème de RLS détecté!\n\n`);
          setTestResult(prev => prev + `Exécutez ces requêtes SQL dans Supabase:\n\n`);
          setTestResult(prev => prev + `-- Politique de lecture publique\n`);
          setTestResult(prev => prev + `CREATE POLICY "Public Access" ON storage.objects\n`);
          setTestResult(prev => prev + `FOR SELECT USING (bucket_id = 'images conceptuelles');\n\n`);
          setTestResult(prev => prev + `-- Politique d'upload\n`);
          setTestResult(prev => prev + `CREATE POLICY "Authenticated Upload" ON storage.objects\n`);
          setTestResult(prev => prev + `FOR INSERT WITH CHECK (\n`);
          setTestResult(prev => prev + `  bucket_id = 'images conceptuelles' AND\n`);
          setTestResult(prev => prev + `  auth.role() = 'authenticated'\n`);
          setTestResult(prev => prev + `);\n`);
        }
        
        setLoading(false);
        return;
      }

      setTestResult(prev => prev + `✅ Upload réussi: ${testFileName}\n\n`);

      // 3. Tester l'URL publique
      setTestResult(prev => prev + '🔗 Génération de l\'URL publique...\n');
      
      // 🔧 NOM DU BUCKET CORRIGÉ
      const { data: urlData } = supabase.storage
        .from('images conceptuelles')
        .getPublicUrl(testFileName);

      setTestResult(prev => prev + `✅ URL: ${urlData.publicUrl}\n\n`);

      // 4. Nettoyer
      setTestResult(prev => prev + '🧹 Nettoyage...\n');
      
      // 🔧 NOM DU BUCKET CORRIGÉ
      const { error: deleteError } = await supabase.storage
        .from('images conceptuelles')
        .remove([testFileName]);

      if (!deleteError) {
        setTestResult(prev => prev + `✅ Fichier de test supprimé\n\n`);
      }

      setTestResult(prev => prev + `\n✨ TOUS LES TESTS RÉUSSIS! ✨\n`);
      setTestResult(prev => prev + `\nVous pouvez maintenant uploader des images dans ConceptForm.\n`);

    } catch (err) {
      setTestResult(prev => prev + `❌ Erreur inattendue: ${err.message}\n`);
    }

    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold mb-2 text-gray-900">
          🧪 Test Supabase Storage
        </h1>
        <p className="text-gray-600 mb-6">
          Diagnostique la configuration de votre bucket pour l'upload d'images
        </p>
        
        <button
          onClick={testStorageConnection}
          disabled={loading}
          className="mb-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
        >
          {loading ? '⏳ Test en cours...' : '🚀 Lancer le test'}
        </button>

        {testResult && (
          <div className="bg-gray-900 text-green-400 p-6 rounded-lg font-mono text-sm overflow-x-auto whitespace-pre-wrap">
            {testResult}
          </div>
        )}

        <div className="mt-6 p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded">
          <h3 className="font-bold text-yellow-900 mb-2">
            📋 Configuration requise
          </h3>
          <ol className="list-decimal list-inside space-y-2 text-sm text-yellow-800">
            <li>Dashboard Supabase → Storage</li>
            <li>Bucket "images conceptuelles" doit exister</li>
            <li>Le bucket doit être "Public"</li>
            <li>Configurer les politiques RLS (voir résultats du test)</li>
          </ol>
        </div>

        <div className="mt-4 p-4 bg-blue-50 border-l-4 border-blue-400 rounded">
          <h3 className="font-bold text-blue-900 mb-2">
            💡 Accès rapide
          </h3>
          <a 
            href={`https://supabase.com/dashboard/project/${import.meta.env.VITE_SUPABASE_URL?.split('//')[1]?.split('.')[0]}/storage/buckets`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline text-sm"
          >
            Ouvrir Storage dans Supabase →
          </a>
        </div>
      </div>
    </div>
  );
}

export default TestStorage;
