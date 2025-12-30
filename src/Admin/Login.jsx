import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
// 💡 AJOUTEZ useNavigate
import { useNavigate } from 'react-router-dom'; 
// 💡 UTILISEZ LE HOOK DE CONTEXTE
import { useAuth } from '../context/AuthContext';
// Vous aurez besoin de 'useNavigate' pour rediriger l'utilisateur après la connexion
// Si vous utilisez 'react-router-dom', installez-le: npm install react-router-dom

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
// 💡 INITIALISEZ LES HOOKS
  const { signIn } = useAuth(); // Récupère la fonction de connexion du contexte
  const navigate = useNavigate(); // Hook pour la redirection
  
  // Si vous utilisez React Router, décommentez la ligne ci-dessous :
  // const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null); // Réinitialiser les erreurs précédentes

    // 💡 UTILISATION DU HOOK signIn DU CONTEXTE
    // Appel à la méthode de connexion de Supabase
    const { error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      console.error('Erreur de connexion:', error);
    } else {
      // Connexion réussie
      console.log('Connexion réussie !');
      // Si vous utilisez React Router, décommentez pour rediriger :
      // navigate('/admin/dashboard'); 
      setLoading(false);
      navigate('/admin', { replace: true }); // Redirige l'utilisateur vers /admin  
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="p-8 bg-white shadow-xl rounded-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Connexion Administrateur</h2>
        
        {error && (
          <div className="p-3 mb-4 text-sm text-red-800 rounded-lg bg-red-100" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
            <input
              id="email"
              type="email"
              placeholder="votre.email@admin.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
              required
            />
          </div>
          
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">Mot de passe</label>
            <input
              id="password"
              type="password"
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
          >
            {loading ? 'Connexion...' : 'Se connecter'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
