import React, { useState } from 'react';
import { Settings, User, Shield, Bell, Moon, Sun, Save, Building, Mail, Phone, Globe } from 'lucide-react';

const Parametres = () => {
  const [activeTab, setActiveTab] = useState('general'); // general, utilisateurs, notifications, apparence
  const [darkMode, setDarkMode] = useState(false);

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center">
          <Settings className="w-7 h-7 text-gray-500 mr-2" />
          Paramètres
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Menu des paramètres */}
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-4">
          <nav className="space-y-1">
            <button
              onClick={() => setActiveTab('general')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                activeTab === 'general'
                  ? 'bg-gray-100 text-gray-900 font-medium'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <Settings className="w-5 h-5" />
              <span>Général</span>
            </button>
            
            <button
              onClick={() => setActiveTab('utilisateurs')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                activeTab === 'utilisateurs'
                  ? 'bg-gray-100 text-gray-900 font-medium'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <User className="w-5 h-5" />
              <span>Utilisateurs</span>
            </button>
            
            <button
              onClick={() => setActiveTab('securite')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                activeTab === 'securite'
                  ? 'bg-gray-100 text-gray-900 font-medium'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <Shield className="w-5 h-5" />
              <span>Sécurité</span>
            </button>
            
            <button
              onClick={() => setActiveTab('notifications')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                activeTab === 'notifications'
                  ? 'bg-gray-100 text-gray-900 font-medium'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <Bell className="w-5 h-5" />
              <span>Notifications</span>
            </button>
            
            <button
              onClick={() => setActiveTab('apparence')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                activeTab === 'apparence'
                  ? 'bg-gray-100 text-gray-900 font-medium'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              {darkMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              <span>Apparence</span>
            </button>
          </nav>
          
          <div className="mt-8 pt-4 border-t border-gray-200">
            <div className="px-4 py-2">
              <p className="text-xs text-gray-500">Version de l'application</p>
              <p className="text-sm font-medium text-gray-900">v1.0.0</p>
            </div>
          </div>
        </div>
        
        {/* Contenu des paramètres */}
        <div className="lg:col-span-3 bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6">
          {activeTab === 'general' && (
            <>
              <h3 className="text-xl font-bold text-gray-900 mb-6">Paramètres généraux</h3>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Informations de la crèche</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Nom de la crèche</label>
                      <input
                        type="text"
                        defaultValue="Crèche Les Petits Anges"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Directeur/Directrice</label>
                      <input
                        type="text"
                        defaultValue="Marie Dupont"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                          type="email"
                          defaultValue="contact@creche-petitsanges.fr"
                          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                          type="tel"
                          defaultValue="01 23 45 67 89"
                          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Adresse</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Adresse</label>
                      <div className="relative">
                        <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                          type="text"
                          defaultValue="123 Rue des Enfants"
                          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Code postal</label>
                      <input
                        type="text"
                        defaultValue="75001"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Ville</label>
                      <input
                        type="text"
                        defaultValue="Paris"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Pays</label>
                      <input
                        type="text"
                        defaultValue="France"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Site web</label>
                      <div className="relative">
                        <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                          type="url"
                          defaultValue="https://creche-petitsanges.fr"
                          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Horaires d'ouverture</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Heure d'ouverture</label>
                      <input
                        type="time"
                        defaultValue="08:00"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Heure de fermeture</label>
                      <input
                        type="time"
                        defaultValue="18:00"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  
                  <div className="mt-4 grid grid-cols-2 gap-4">
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="lundi"
                        defaultChecked
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <label htmlFor="lundi" className="ml-2 text-sm text-gray-700">Lundi</label>
                    </div>
                    
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="mardi"
                        defaultChecked
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <label htmlFor="mardi" className="ml-2 text-sm text-gray-700">Mardi</label>
                    </div>
                    
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="mercredi"
                        defaultChecked
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <label htmlFor="mercredi" className="ml-2 text-sm text-gray-700">Mercredi</label>
                    </div>
                    
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="jeudi"
                        defaultChecked
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <label htmlFor="jeudi" className="ml-2 text-sm text-gray-700">Jeudi</label>
                    </div>
                    
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="vendredi"
                        defaultChecked
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <label htmlFor="vendredi" className="ml-2 text-sm text-gray-700">Vendredi</label>
                    </div>
                    
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="samedi"
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <label htmlFor="samedi" className="ml-2 text-sm text-gray-700">Samedi</label>
                    </div>
                    
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="dimanche"
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <label htmlFor="dimanche" className="ml-2 text-sm text-gray-700">Dimanche</label>
                    </div>
                  </div>
                </div>
                
                <div className="pt-4">
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-700">
                    <Save className="w-4 h-4 mr-2" />
                    Enregistrer les modifications
                  </button>
                </div>
              </div>
            </>
          )}
          
          {activeTab === 'utilisateurs' && (
            <>
              <h3 className="text-xl font-bold text-gray-900 mb-6">Gestion des utilisateurs</h3>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Nom</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Email</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Rôle</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Statut</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {[
                      { nom: 'Marie Dupont', email: 'marie@creche.fr', role: 'Administrateur', statut: 'Actif' },
                      { nom: 'Sophie Martin', email: 'sophie@creche.fr', role: 'Éducateur', statut: 'Actif' },
                      { nom: 'Julie Bernard', email: 'julie@creche.fr', role: 'Auxiliaire', statut: 'Actif' },
                      { nom: 'Thomas Petit', email: 'thomas@creche.fr', role: 'Auxiliaire', statut: 'Actif' },
                      { nom: 'Léa Moreau', email: 'lea@creche.fr', role: 'Auxiliaire', statut: 'Inactif' }
                    ].map((user, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-4 py-4 text-sm font-medium text-gray-900">{user.nom}</td>
                        <td className="px-4 py-4 text-sm text-gray-600">{user.email}</td>
                        <td className="px-4 py-4 text-sm text-gray-600">{user.role}</td>
                        <td className="px-4 py-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            user.statut === 'Actif' 
                              ? 'bg-green-100 text-green-700' 
                              : 'bg-red-100 text-red-700'
                          }`}>
                            {user.statut}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex space-x-2">
                            <button className="text-blue-600 hover:text-blue-700 text-xs font-medium bg-blue-50 px-2 py-1 rounded-lg">
                              Modifier
                            </button>
                            <button className="text-red-600 hover:text-red-700 text-xs font-medium bg-red-50 px-2 py-1 rounded-lg">
                              Désactiver
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <div className="mt-6">
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-700">
                  <User className="w-4 h-4 mr-2" />
                  Ajouter un utilisateur
                </button>
              </div>
            </>
          )}
          
          {activeTab === 'securite' && (
            <>
              <h3 className="text-xl font-bold text-gray-900 mb-6">Paramètres de sécurité</h3>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Mot de passe</h4>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Mot de passe actuel</label>
                      <input
                        type="password"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Nouveau mot de passe</label>
                      <input
                        type="password"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Confirmer le mot de passe</label>
                      <input
                        type="password"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-700">
                      <Save className="w-4 h-4 mr-2" />
                      Changer le mot de passe
                    </button>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Authentification à deux facteurs</h4>
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">Activer l'authentification à deux facteurs</p>
                      <p className="text-sm text-gray-600 mt-1">Renforce la sécurité de votre compte</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Sessions actives</h4>
                  <div className="space-y-3">
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900">Session actuelle</p>
                          <p className="text-sm text-gray-600 mt-1">Navigateur: Chrome • Appareil: Windows</p>
                          <p className="text-xs text-gray-500 mt-1">Dernière activité: Il y a 2 minutes</p>
                        </div>
                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                          Actif
                        </span>
                      </div>
                    </div>
                    
                    <button className="text-red-600 hover:text-red-700 text-sm font-medium bg-red-50 px-4 py-2 rounded-lg">
                      Déconnecter toutes les autres sessions
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
          
          {activeTab === 'notifications' && (
            <>
              <h3 className="text-xl font-bold text-gray-900 mb-6">Paramètres de notifications</h3>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Notifications par email</h4>
                  <div className="space-y-3">
                    {[
                      { id: 'email_presence', label: 'Alertes de présence', description: 'Notifications pour les absences non justifiées' },
                      { id: 'email_activite', label: 'Activités', description: 'Notifications pour les nouvelles activités' },
                      { id: 'email_message', label: 'Messages', description: 'Notifications pour les nouveaux messages des parents' },
                      { id: 'email_rapport', label: 'Rapports', description: 'Notifications pour les rapports générés' }
                    ].map((notif) => (
                      <div key={notif.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium text-gray-900">{notif.label}</p>
                          <p className="text-sm text-gray-600 mt-1">{notif.description}</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" className="sr-only peer" defaultChecked />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Notifications dans l'application</h4>
                  <div className="space-y-3">
                    {[
                      { id: 'app_presence', label: 'Alertes de présence', description: 'Notifications pour les absences non justifiées' },
                      { id: 'app_activite', label: 'Activités', description: 'Notifications pour les nouvelles activités' },
                      { id: 'app_message', label: 'Messages', description: 'Notifications pour les nouveaux messages des parents' },
                      { id: 'app_rapport', label: 'Rapports', description: 'Notifications pour les rapports générés' }
                    ].map((notif) => (
                      <div key={notif.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium text-gray-900">{notif.label}</p>
                          <p className="text-sm text-gray-600 mt-1">{notif.description}</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" className="sr-only peer" defaultChecked />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="pt-4">
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-700">
                    <Save className="w-4 h-4 mr-2" />
                    Enregistrer les préférences
                  </button>
                </div>
              </div>
            </>
          )}
          
          {activeTab === 'apparence' && (
            <>
              <h3 className="text-xl font-bold text-gray-900 mb-6">Paramètres d'apparence</h3>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Thème</h4>
                  <div className="flex space-x-4">
                    <div 
                      onClick={() => setDarkMode(false)}
                      className={`w-40 h-24 rounded-lg border-2 cursor-pointer ${
                        !darkMode ? 'border-blue-500' : 'border-gray-200'
                      }`}
                    >
                      <div className="h-full bg-white rounded-lg p-3 flex flex-col">
                        <div className="w-full h-4 bg-gray-200 rounded mb-2"></div>
                        <div className="flex-1 flex space-x-1">
                          <div className="w-1/3 bg-gray-100 rounded"></div>
                          <div className="w-2/3 bg-gray-50 rounded"></div>
                        </div>
                        <div className="mt-2 flex justify-center">
                          <Sun className="w-4 h-4 text-gray-600" />
                        </div>
                      </div>
                    </div>
                    
                    <div 
                      onClick={() => setDarkMode(true)}
                      className={`w-40 h-24 rounded-lg border-2 cursor-pointer ${
                        darkMode ? 'border-blue-500' : 'border-gray-200'
                      }`}
                    >
                      <div className="h-full bg-gray-800 rounded-lg p-3 flex flex-col">
                        <div className="w-full h-4 bg-gray-700 rounded mb-2"></div>
                        <div className="flex-1 flex space-x-1">
                          <div className="w-1/3 bg-gray-700 rounded"></div>
                          <div className="w-2/3 bg-gray-600 rounded"></div>
                        </div>
                        <div className="mt-2 flex justify-center">
                          <Moon className="w-4 h-4 text-gray-400" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Couleurs</h4>
                  <div className="grid grid-cols-6 gap-2">
                    {['bg-blue-500', 'bg-purple-500', 'bg-pink-500', 'bg-red-500', 'bg-orange-500', 'bg-green-500'].map((color, index) => (
                      <div 
                        key={index}
                        className={`w-10 h-10 rounded-full ${color} cursor-pointer ${
                          index === 0 ? 'ring-2 ring-offset-2 ring-blue-500' : ''
                        }`}
                      ></div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="text-lg font-medium text-gray-900 mb-4">Disposition</h4>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <input
                        type="radio"
                        id="layout_default"
                        name="layout"
                        defaultChecked
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <label htmlFor="layout_default" className="ml-2 text-sm text-gray-700">Disposition par défaut</label>
                    </div>
                    
                    <div className="flex items-center">
                      <input
                        type="radio"
                        id="layout_compact"
                        name="layout"
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <label htmlFor="layout_compact" className="ml-2 text-sm text-gray-700">Disposition compacte</label>
                    </div>
                    
                    <div className="flex items-center">
                      <input
                        type="radio"
                        id="layout_large"
                        name="layout"
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <label htmlFor="layout_large" className="ml-2 text-sm text-gray-700">Disposition large</label>
                    </div>
                  </div>
                </div>
                
                <div className="pt-4">
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-700">
                    <Save className="w-4 h-4 mr-2" />
                    Enregistrer les préférences
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default Parametres;

