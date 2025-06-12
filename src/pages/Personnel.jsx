import React from 'react';
import { Users, Plus, Search, Filter, Phone, Mail, Calendar } from 'lucide-react';

const Personnel = () => {
  const personnel = [
    {
      id: 1,
      nom: 'Marie Dupont',
      poste: 'Directrice',
      statut: 'present',
      contact: '06.12.34.56.78',
      email: 'marie@creche.fr',
      horaires: '8h00 - 18h00',
      specialite: 'Gestion, Pédagogie'
    },
    {
      id: 2,
      nom: 'Sophie Martin',
      poste: 'Éducatrice',
      statut: 'present',
      contact: '06.23.45.67.89',
      email: 'sophie@creche.fr',
      horaires: '8h30 - 17h30',
      specialite: 'Activités créatives, Éveil musical'
    },
    {
      id: 3,
      nom: 'Julie Bernard',
      poste: 'Auxiliaire',
      statut: 'present',
      contact: '06.34.56.78.90',
      email: 'julie@creche.fr',
      horaires: '9h00 - 18h00',
      specialite: 'Soins, Alimentation'
    },
    {
      id: 4,
      nom: 'Thomas Petit',
      poste: 'Auxiliaire',
      statut: 'present',
      contact: '06.45.67.89.01',
      email: 'thomas@creche.fr',
      horaires: '8h00 - 17h00',
      specialite: 'Activités motrices, Jeux extérieurs'
    },
    {
      id: 5,
      nom: 'Léa Moreau',
      poste: 'Auxiliaire',
      statut: 'absent',
      contact: '06.56.78.90.12',
      email: 'lea@creche.fr',
      horaires: '9h00 - 18h00',
      specialite: 'Éveil sensoriel, Lecture'
    }
  ];

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center">
          <Users className="w-7 h-7 text-blue-500 mr-2" />
          Gestion du personnel
        </h2>
        <div className="flex space-x-2">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-xl flex items-center hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-1" />
            Ajouter un membre
          </button>
        </div>
      </div>

      <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <h3 className="text-xl font-bold text-gray-900">Équipe</h3>
            <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
              {personnel.length} membres
            </span>
          </div>
          <div className="flex space-x-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Rechercher..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/70"
              />
            </div>
            <button className="p-2 border border-gray-300 rounded-xl hover:bg-gray-100">
              <Filter className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {personnel.map((membre) => (
            <div 
              key={membre.id} 
              className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow p-5"
            >
              <div className="flex items-center space-x-4">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center text-white text-xl font-bold ${
                  membre.statut === 'present' ? 'bg-blue-500' : 'bg-gray-400'
                }`}>
                  {membre.nom.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">{membre.nom}</h4>
                  <p className="text-sm text-gray-600">{membre.poste}</p>
                  <span className={`inline-block mt-1 px-2 py-1 rounded-full text-xs font-medium ${
                    membre.statut === 'present' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-red-100 text-red-700'
                  }`}>
                    {membre.statut === 'present' ? 'Présent' : 'Absent'}
                  </span>
                </div>
              </div>
              
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex items-center text-gray-600">
                  <Phone className="w-4 h-4 mr-2" />
                  <span>{membre.contact}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Mail className="w-4 h-4 mr-2" />
                  <span>{membre.email}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span>{membre.horaires}</span>
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-gray-100">
                <p className="text-xs font-medium text-gray-500">Spécialités</p>
                <div className="mt-1 flex flex-wrap gap-1">
                  {membre.specialite.split(', ').map((spec, index) => (
                    <span 
                      key={index}
                      className="px-2 py-1 bg-blue-50 text-blue-700 rounded-full text-xs"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="mt-4 flex space-x-2">
                <button className="flex-1 text-blue-600 hover:text-blue-700 text-sm font-medium bg-blue-50 px-3 py-2 rounded-lg">
                  Voir profil
                </button>
                <button className="flex-1 text-gray-600 hover:text-gray-700 text-sm font-medium bg-gray-100 px-3 py-2 rounded-lg">
                  Planning
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Personnel présent</h3>
          <div className="text-3xl font-bold text-green-600">
            {personnel.filter(p => p.statut === 'present').length}
          </div>
          <p className="text-sm text-gray-600 mt-1">sur {personnel.length} membres</p>
        </div>
        
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Taux d'encadrement</h3>
          <div className="text-3xl font-bold text-blue-600">
            1:4
          </div>
          <p className="text-sm text-gray-600 mt-1">Ratio personnel/enfants</p>
        </div>
        
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Absences prévues</h3>
          <div className="text-3xl font-bold text-orange-600">
            2
          </div>
          <p className="text-sm text-gray-600 mt-1">pour la semaine prochaine</p>
        </div>
      </div>
    </>
  );
};

export default Personnel;

