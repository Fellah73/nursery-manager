import React, { useState } from 'react';
import { UserCheck, Calendar, ChevronLeft, ChevronRight, Check, X } from 'lucide-react';

const Presence = ({ context }) => {
  const { enfants, togglePresence } = context;
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState('jour'); // jour, semaine, mois

  // Fonction pour formater la date
  const formatDate = (date) => {
    return date.toLocaleDateString('fr-FR', { 
      weekday: 'long', 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
  };

  // Navigation dans les dates
  const navigateDate = (direction) => {
    const newDate = new Date(currentDate);
    
    if (viewMode === 'jour') {
      newDate.setDate(newDate.getDate() + direction);
    } else if (viewMode === 'semaine') {
      newDate.setDate(newDate.getDate() + (direction * 7));
    } else if (viewMode === 'mois') {
      newDate.setMonth(newDate.getMonth() + direction);
    }
    
    setCurrentDate(newDate);
  };

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center">
          <UserCheck className="w-7 h-7 text-blue-500 mr-2" />
          Gestion des présences
        </h2>
        <div className="flex space-x-2">
          <button 
            onClick={() => setViewMode('jour')}
            className={`px-4 py-2 rounded-xl ${
              viewMode === 'jour' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Jour
          </button>
          <button 
            onClick={() => setViewMode('semaine')}
            className={`px-4 py-2 rounded-xl ${
              viewMode === 'semaine' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Semaine
          </button>
          <button 
            onClick={() => setViewMode('mois')}
            className={`px-4 py-2 rounded-xl ${
              viewMode === 'mois' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Mois
          </button>
        </div>
      </div>

      <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => navigateDate(-1)}
              className="p-2 rounded-full hover:bg-gray-100"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-blue-500" />
              <h3 className="text-xl font-bold text-gray-900">
                {formatDate(currentDate)}
              </h3>
            </div>
            <button 
              onClick={() => navigateDate(1)}
              className="p-2 rounded-full hover:bg-gray-100"
            >
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>
          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium bg-blue-50 px-4 py-2 rounded-xl">
            Exporter
          </button>
        </div>
        
        {viewMode === 'jour' && (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Nom</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Âge</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Statut</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Arrivée</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Départ</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {enfants.map((enfant) => (
                  <tr key={enfant.id} className="hover:bg-gray-50">
                    <td className="px-4 py-4 text-sm font-medium text-gray-900">{enfant.nom}</td>
                    <td className="px-4 py-4 text-sm text-gray-600">{enfant.age}</td>
                    <td className="px-4 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        enfant.statut === 'present' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {enfant.statut === 'present' ? 'Présent' : 'Absent'}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-600">{enfant.arrivee}</td>
                    <td className="px-4 py-4 text-sm text-gray-600">-</td>
                    <td className="px-4 py-4">
                      <div className="flex space-x-2">
                        <button 
                          onClick={() => togglePresence(enfant.id)}
                          className={`p-1 rounded-lg ${
                            enfant.statut === 'present' 
                              ? 'bg-red-50 text-red-600 hover:bg-red-100' 
                              : 'bg-green-50 text-green-600 hover:bg-green-100'
                          }`}
                        >
                          {enfant.statut === 'present' ? <X className="w-4 h-4" /> : <Check className="w-4 h-4" />}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        
        {viewMode === 'semaine' && (
          <div className="text-center py-10 text-gray-500">
            Vue semaine - En développement
          </div>
        )}
        
        {viewMode === 'mois' && (
          <div className="text-center py-10 text-gray-500">
            Vue mois - En développement
          </div>
        )}
      </div>
    </>
  );
};

export default Presence;

