import { useEffect, useState } from "react";
import { supabase } from "../../supabaseClient";
import { useNavigate } from "react-router-dom";

export default function ClientSessions() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadSessions();
  }, []);

  async function loadSessions() {
    setLoading(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      navigate("/client/login");
      return;
    }

    // 👉 Récupération des séances appartenant AU CLIENT
    const { data, error } = await supabase
      .from("sessions")
      .select("id, title, created_at")
      .eq("owner_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      console.error(error);
    } else {
      setSessions(data);
    }

    setLoading(false);
  }

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Chargement...
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold mb-6">Vos séances 📸</h1>

      {sessions.length === 0 && (
        <p className="text-gray-600 text-lg">
          Aucune séance n’est disponible pour le moment.
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {sessions.map((s) => (
          <div
            key={s.id}
            onClick={() => navigate(`/client/sessions/${s.id}`)}
            className="cursor-pointer bg-white border rounded-xl shadow hover:shadow-lg transition p-4 group"
          >
            <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center text-gray-500">
              Aperçu
            </div>

            <h2 className="text-xl font-semibold mt-4 group-hover:text-blue-600">
              {s.title}
            </h2>

            <p className="text-sm text-gray-600 mt-1">
              {new Date(s.date).toLocaleDateString("fr-FR")}
            </p>

            <p className="text-sm text-blue-600 font-bold mt-3 group-hover:translate-x-1 transition">
              Voir la séance →
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

