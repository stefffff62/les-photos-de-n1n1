// src/Admin/AdminLayout.jsx
import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; 

function AdminLayout() {
  const { signOut } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut();
    navigate('/admin/login'); // Rediriger vers la page de connexion après déconnexion
  };

  return (
    <div className="flex h-screen bg-gray-100">
      
      {/* Barre Latérale (Sidebar) */}
      <div className="w-64 bg-gray-800 text-white flex flex-col">
        <div className="p-4 text-2xl font-bold border-b border-gray-700">
          Admin Dashboard
        </div>
        <nav className="flex flex-col p-4 space-y-2 flex-grow">
          <NavLink
            to="/admin"
            end
            className={({ isActive }) => 
              "px-3 py-2 rounded-md hover:bg-gray-700 " + (isActive ? "bg-indigo-600" : "")
            }
          >
            Tableau de Bord
          </NavLink>
          <NavLink
            to="/admin/concepts"
            className={({ isActive }) => 
              "px-3 py-2 rounded-md hover:bg-gray-700 " + (isActive ? "bg-indigo-600" : "")
            }
          >
           Gérer les Concepts
          </NavLink>

          <NavLink 
            to="/admin/upload-session" 
            className={({ isActive }) => 
              "px-3 py-2 rounded-md hover:bg-gray-700 " + (isActive ? "bg-indigo-600" : "")
            }
          >
            Upload Séance
          </NavLink>
          <NavLink
             to="/admin/sessions"
             className={({ isActive }) => 
              "px-3 py-2 rounded-md hover:bg-gray-700 " + (isActive ? "bg-indigo-600" : "")
            }
          >
            Liste Séances
          </NavLink>   

            {/* 💡 NOUVEAU LIEN */}
          <NavLink
            to="/admin/generate-ai"
            className={({ isActive }) => 
              "px-3 py-2 rounded-md hover:bg-gray-700 " + (isActive ? "bg-green-600" : "")
            }
          >
            Générateur IA (Gemini)
          </NavLink>
        </nav>
        
        <div className="p-4 border-t border-gray-700">
          <button 
            onClick={handleLogout}
            className="w-full text-left px-3 py-2 rounded-md bg-red-600 hover:bg-red-700 transition duration-150"
          >
            Déconnexion
          </button>
        </div>
      </div>

      {/* Zone de Contenu Principal */}
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white shadow p-4">
          <h1 className="text-xl font-semibold text-gray-800">Zone Protégée</h1>
        </header>
        {/* L'Outlet rend le composant enfant (Dashboard, ConceptList, etc.) */}
        <div className="p-6">
          <Outlet /> 
        </div>
      </main>
    </div>
  );
}

export default AdminLayout;
