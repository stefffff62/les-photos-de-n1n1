import { useState } from "react";
import { supabase } from "../../supabaseClient";
import { useNavigate } from "react-router-dom";

export default function ClientLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handlePasswordLogin = async (e) => {
    e.preventDefault();
    setMessage("Connexion...");

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setMessage("Erreur : " + error.message);
    } else {
      navigate("/client/sessions");
    }
  };

  const handleMagicLink = async (e) => {
    e.preventDefault();
    setMessage("Envoi du lien magique...");

    const { data, error } = await supabase.auth.signInWithOtp({
      email,
    });

    if (error) setMessage(error.message);
    else setMessage("Lien magique envoyé ! Vérifiez vos emails.");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center px-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-6">
        <h1 className="text-2xl font-bold text-center mb-6">
          Connexion Client
        </h1>

        <form className="space-y-4">
          <input
            type="email"
            placeholder="Votre email"
            className="w-full px-4 py-2 border rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Mot de passe"
            className="w-full px-4 py-2 border rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            onClick={handlePasswordLogin}
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            Se connecter
          </button>

          <button
            onClick={handleMagicLink}
            className="w-full bg-gray-200 text-gray-700 py-2 rounded hover:bg-gray-300"
          >
            Recevoir un lien magique
          </button>
        </form>

        {message && (
          <p className="text-center text-sm text-gray-600 mt-4">{message}</p>
        )}
      </div>
    </div>
  );
}

