import React, { useState } from 'react';
import { LogOut, Upload, Users, Image as ImageIcon, Calendar, Trash2, Edit } from 'lucide-react';
import type { Photo, Client } from '../types';

interface AdminPanelProps {
  onLogout: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<'photos' | 'clients'>('photos');
  const [photos, setPhotos] = useState<Photo[]>([
    {
      id: 1,
      url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
      title: 'Portrait Studio',
      category: 'portrait',
      description: 'Session portrait en studio',
      dateAdded: '2024-01-15'
    }
  ]);

  const [clients, setClients] = useState<Client[]>([
    {
      id: '1',
      name: 'Marie Dubois',
      email: 'marie.dubois@email.com',
      phone: '+33 6 12 34 56 78',
      status: 'Confirmé',
      notes: 'Séance mariage prévue en juin',
      projectDate: '2024-06-15'
    }
  ]);

  const [newPhoto, setNewPhoto] = useState({
    title: '',
    category: 'portrait',
    description: '',
    url: ''
  });

  const [newClient, setNewClient] = useState({
    name: '',
    email: '',
    phone: '',
    status: 'Prospect' as const,
    notes: '',
    projectDate: ''
  });

  const handleAddPhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPhoto.title && newPhoto.url) {
      const photo: Photo = {
        id: Date.now(),
        ...newPhoto,
        dateAdded: new Date().toISOString().split('T')[0]
      };
      setPhotos([photo, ...photos]);
      setNewPhoto({ title: '', category: 'portrait', description: '', url: '' });
    }
  };

  const handleDeletePhoto = (id: number) => {
    setPhotos(photos.filter(p => p.id !== id));
  };

  const handleAddClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (newClient.name && newClient.email) {
      const client: Client = {
        id: Date.now().toString(),
        ...newClient
      };
      setClients([client, ...clients]);
      setNewClient({
        name: '',
        email: '',
        phone: '',
        status: 'Prospect',
        notes: '',
        projectDate: ''
      });
    }
  };

  const handleDeleteClient = (id: string) => {
    setClients(clients.filter(c => c.id !== id));
  };

  return (
    <div className="min-h-screen bg-dark">
      {/* Header */}
      <header className="bg-surface border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-serif font-bold text-primary">
              Tableau de bord administrateur
            </h1>
            <button
              onClick={onLogout}
              className="flex items-center space-x-2 px-4 py-2 bg-dark text-gray-400 hover:text-white rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Déconnexion</span>
            </button>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="border-b border-gray-800 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab('photos')}
              className={`flex items-center space-x-2 py-4 border-b-2 transition-colors ${
                activeTab === 'photos'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              <ImageIcon className="w-5 h-5" />
              <span className="font-medium">Photos</span>
            </button>
            <button
              onClick={() => setActiveTab('clients')}
              className={`flex items-center space-x-2 py-4 border-b-2 transition-colors ${
                activeTab === 'clients'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              <Users className="w-5 h-5" />
              <span className="font-medium">Clients</span>
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'photos' ? (
          <div className="space-y-8">
            {/* Add Photo Form */}
            <div className="bg-surface rounded-xl p-6 border border-gray-800">
              <h2 className="text-xl font-semibold text-white mb-4 flex items-center">
                <Upload className="w-5 h-5 mr-2 text-primary" />
                Ajouter une photo
              </h2>
              <form onSubmit={handleAddPhoto} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Titre"
                  value={newPhoto.title}
                  onChange={(e) => setNewPhoto({ ...newPhoto, title: e.target.value })}
                  className="bg-dark border border-gray-700 rounded-lg px-4 py-2 text-white"
                  required
                />
                <select
                  value={newPhoto.category}
                  onChange={(e) => setNewPhoto({ ...newPhoto, category: e.target.value })}
                  className="bg-dark border border-gray-700 rounded-lg px-4 py-2 text-white"
                >
                  <option value="portrait">Portrait</option>
                  <option value="landscape">Paysage</option>
                  <option value="urban">Urbain</option>
                  <option value="event">Événement</option>
                </select>
                <input
                  type="url"
                  placeholder="URL de l'image"
                  value={newPhoto.url}
                  onChange={(e) => setNewPhoto({ ...newPhoto, url: e.target.value })}
                  className="bg-dark border border-gray-700 rounded-lg px-4 py-2 text-white md:col-span-2"
                  required
                />
                <input
                  type="text"
                  placeholder="Description"
                  value={newPhoto.description}
                  onChange={(e) => setNewPhoto({ ...newPhoto, description: e.target.value })}
                  className="bg-dark border border-gray-700 rounded-lg px-4 py-2 text-white md:col-span-2"
                />
                <button
                  type="submit"
                  className="md:col-span-2 bg-primary text-dark py-2 rounded-lg font-semibold hover:bg-yellow-500 transition-colors"
                >
                  Ajouter
                </button>
              </form>
            </div>

            {/* Photos List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {photos.map((photo) => (
                <div key={photo.id} className="bg-surface rounded-xl overflow-hidden border border-gray-800">
                  <img src={photo.url} alt={photo.title} className="w-full h-48 object-cover" />
                  <div className="p-4">
                    <h3 className="text-white font-semibold mb-1">{photo.title}</h3>
                    <p className="text-gray-400 text-sm mb-2">{photo.category}</p>
                    <p className="text-gray-500 text-xs mb-3">{photo.description}</p>
                    <button
                      onClick={() => handleDeletePhoto(photo.id)}
                      className="flex items-center space-x-1 text-red-400 hover:text-red-300 text-sm"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>Supprimer</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Add Client Form */}
            <div className="bg-surface rounded-xl p-6 border border-gray-800">
              <h2 className="text-xl font-semibold text-white mb-4 flex items-center">
                <Users className="w-5 h-5 mr-2 text-primary" />
                Ajouter un client
              </h2>
              <form onSubmit={handleAddClient} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Nom"
                  value={newClient.name}
                  onChange={(e) => setNewClient({ ...newClient, name: e.target.value })}
                  className="bg-dark border border-gray-700 rounded-lg px-4 py-2 text-white"
                  required
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={newClient.email}
                  onChange={(e) => setNewClient({ ...newClient, email: e.target.value })}
                  className="bg-dark border border-gray-700 rounded-lg px-4 py-2 text-white"
                  required
                />
                <input
                  type="tel"
                  placeholder="Téléphone"
                  value={newClient.phone}
                  onChange={(e) => setNewClient({ ...newClient, phone: e.target.value })}
                  className="bg-dark border border-gray-700 rounded-lg px-4 py-2 text-white"
                />
                <select
                  value={newClient.status}
                  onChange={(e) => setNewClient({ ...newClient, status: e.target.value as any })}
                  className="bg-dark border border-gray-700 rounded-lg px-4 py-2 text-white"
                >
                  <option value="Prospect">Prospect</option>
                  <option value="Confirmé">Confirmé</option>
                  <option value="Terminé">Terminé</option>
                </select>
                <input
                  type="date"
                  value={newClient.projectDate}
                  onChange={(e) => setNewClient({ ...newClient, projectDate: e.target.value })}
                  className="bg-dark border border-gray-700 rounded-lg px-4 py-2 text-white"
                />
                <textarea
                  placeholder="Notes"
                  value={newClient.notes}
                  onChange={(e) => setNewClient({ ...newClient, notes: e.target.value })}
                  className="bg-dark border border-gray-700 rounded-lg px-4 py-2 text-white md:col-span-2"
                  rows={2}
                />
                <button
                  type="submit"
                  className="md:col-span-2 bg-primary text-dark py-2 rounded-lg font-semibold hover:bg-yellow-500 transition-colors"
                >
                  Ajouter
                </button>
              </form>
            </div>

            {/* Clients List */}
            <div className="space-y-4">
              {clients.map((client) => (
                <div key={client.id} className="bg-surface rounded-xl p-6 border border-gray-800">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-white font-semibold text-lg">{client.name}</h3>
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mt-2 ${
                        client.status === 'Confirmé' ? 'bg-green-500/20 text-green-400' :
                        client.status === 'Terminé' ? 'bg-blue-500/20 text-blue-400' :
                        'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {client.status}
                      </span>
                    </div>
                    <button
                      onClick={() => handleDeleteClient(client.id)}
                      className="text-red-400 hover:text-red-300"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-400">Email: <span className="text-white">{client.email}</span></p>
                      <p className="text-gray-400">Téléphone: <span className="text-white">{client.phone}</span></p>
                    </div>
                    <div>
                      <p className="text-gray-400">Date projet: <span className="text-white">{client.projectDate || 'Non définie'}</span></p>
                    </div>
                  </div>
                  {client.notes && (
                    <p className="mt-4 text-gray-300 text-sm bg-dark rounded-lg p-3">{client.notes}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
