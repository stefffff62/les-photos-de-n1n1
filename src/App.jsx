// src/App.jsx
// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import { AuthProvider } from './context/AuthContext';
// import Login from './Admin/Login';
// import ConceptList from './Admin/ConceptList';
// import PrivateRoute from './Admin/PrivateRoute';
// import AdminLayout from './Admin/AdminLayout';
// import ConceptForm from './Admin/ConceptForm';
// import PublicSite from './components/PublicSite';
// import AIGenerator from './Admin/AIGenerator';
// import TestStorage from './Admin/TestStorage';
// import UploadSession from "./UploadSession"; // adapter le chemin si nécessaire
// import SessionsList from "./SessionsList";
// import SessionGallery from "./pages/SessionGallery";

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

import Login from './Admin/Login';
import ConceptList from './Admin/ConceptList';
import PrivateRoute from './Admin/PrivateRoute';
import AdminLayout from './Admin/AdminLayout';
import ConceptForm from './Admin/ConceptForm';
import PublicSite from './components/PublicSite';
import AIGenerator from './Admin/AIGenerator';
import TestStorage from './Admin/TestStorage';

import UploadSession from "./components/UploadSession.jsx";     // ✔️ placé dans pages/
import SessionsList from "./pages/SessionsList";       // ✔️ placé dans pages/
import SessionGallery from "./pages/SessionGallery";   // ✔️ bon chemin

import ClientLogin from "./pages/client/ClientLogin";
import ClientSessions from "./pages/client/ClientSessions";
// import ClientGallery from "./pages/client/ClientGallery";
// import ClientGallery_Premium from "./pages/client/ClientGallery_Premium";

import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";

import SessionDetail from "./pages/SessionDetail";
import ClientPrivateRoute from "./auth/ClientPrivateRoute";
import ClientSessionDetail from './pages/client/ClientSessionDetail';

// Composant Temporaire pour le Dashboard Admin
const AdminDashboard = () => (
  <h1 className="text-2xl font-bold text-gray-800">Tableau de bord Général</h1>
);

function App() {
  // Log pour vérifier la clé Gemini (à retirer en production)
  console.log('Clé Gemini lue par Vite:', import.meta.env.VITE_GEMINI_API_KEY);
  
  return (
    <AuthProvider>
      <BrowserRouter>
       <Routes>         
  {/* --- Site Public --- */}
  <Route path="/" element={<PublicSite />} />
  <Route path="sessions" element={<SessionsList />} />
  <Route path="/session/:sessionId" element={<SessionView />} />  

  {/* --- Login Admin --- */}
  <Route path="/admin/login" element={<Login />} />

  {/* --- Page publique pour visionner une séance --- */}
  <Route path="/sessions/:sessionId" element={<SessionGallery />} />
  <Route path="/gallery/:sessionId" element={<SessionGallery />} />
  <Route path="/session/:sessionId" element={<SessionDetail />} />

  {/* 🟢 ROUTES CLIENT */}
  <Route path="/client/login" element={<ClientLogin />} />
  
  {/* Routes client protégées */}
  <Route element={<ClientPrivateRoute />}>
    <Route path="/client/sessions" element={<ClientSessions />} />
    <Route path="/client/sessions/:id" element={<ClientSessionDetail />} />
  </Route>

  {/* --- Zone Administrateur Protégée --- */}
  <Route path="/admin" element={<PrivateRoute />}>
    <Route element={<AdminLayout />}>
      <Route index element={<AdminDashboard />} />
      
      {/* Concepts */}
      <Route path="concepts" element={<ConceptList />} />
      <Route path="concepts/new" element={<ConceptForm />} />
      <Route path="concepts/edit/:id" element={<ConceptForm />} />
      
      {/* Services Admin */}
      <Route path="generate-ai" element={<AIGenerator />} />
      <Route path="test-storage" element={<TestStorage />} />
      
      {/* Sessions Photo */}
      <Route path="upload-session" element={<UploadSession />} />
/*      <Route path="sessions" element={<SessionsList />} /> */
    </Route>
  </Route>
  
  {/* 404 - Page non trouvée */}
  <Route path="*" element={
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">404</h1>
        <p className="text-gray-600">Page non trouvée</p>
      </div>
    </div>
  } />
</Routes> 
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
