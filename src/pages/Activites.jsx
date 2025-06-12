import React from 'react';
import { BookOpen, Plus, Filter, Calendar, List } from 'lucide-react';
import ActivityListItem from '../components/dashboard/ActivityListItem';
import AddActivityModal from '../components/modals/AddActivityModal';

const Activites = ({ context }) => {
  const { 
    activites, 
    changerStatutActivite, 
    ajouterActivite,
    showAddActivity,
    setShowAddActivity
  } = context;

  const [viewMode, setViewMode] = React.useState('liste'); // liste, calendrier

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center">
          <BookOpen className="w-7 h-7 text-green-500 mr-2" />
          Gestion des activités
        </h2>
        <div className="flex space-x-2">
          <button 
            onClick={() => setShowAddActivity(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-xl flex items-center hover:bg-blue-700"
          >
            <Plus className="w-4 h-4 mr-1" />
            Ajouter une activité
          </button>
        </div>
      </div>

      <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <h3 className="text-xl font-bold text-gray-900">Activités planifiées</h3>
            <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
              {activites.length} activités
            </span>
          </div>
          <div className="flex space-x-2">
            <button 
              onClick={() => setViewMode('liste')}
              className={`p-2 border rounded-xl flex items-center ${
                viewMode === 'liste' 
                  ? 'border-blue-500 bg-blue-50 text-blue-600' 
                  : 'border-gray-300 hover:bg-gray-100 text-gray-600'
              }`}
            >
              <List className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setViewMode('calendrier')}
              className={`p-2 border rounded-xl flex items-center ${
                viewMode === 'calendrier' 
                  ? 'border-blue-500 bg-blue-50 text-blue-600' 
                  : 'border-gray-300 hover:bg-gray-100 text-gray-600'
              }`}
            >
              <Calendar className="w-5 h-5" />
            </button>
            <button className="p-2 border border-gray-300 rounded-xl hover:bg-gray-100">
              <Filter className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
        
        {viewMode === 'liste' && (
          <div className="space-y-3">
            {activites.map((activite) => (
              <ActivityListItem 
                key={activite.id} 
                activite={activite} 
                onChangeStatus={changerStatutActivite} 
              />
            ))}
          </div>
        )}
        
        {viewMode === 'calendrier' && (
          <div className="text-center py-10 text-gray-500">
            Vue calendrier - En développement
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Activités planifiées</h3>
          <div className="text-3xl font-bold text-blue-600">
            {activites.filter(a => a.statut === 'planifie').length}
          </div>
          <p className="text-sm text-gray-600 mt-1">Activités à venir</p>
        </div>
        
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Activités en cours</h3>
          <div className="text-3xl font-bold text-green-600">
            {activites.filter(a => a.statut === 'en_cours').length}
          </div>
          <p className="text-sm text-gray-600 mt-1">Activités en cours</p>
        </div>
        
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Activités terminées</h3>
          <div className="text-3xl font-bold text-gray-600">
            {activites.filter(a => a.statut === 'termine').length}
          </div>
          <p className="text-sm text-gray-600 mt-1">Activités terminées</p>
        </div>
      </div>

      {showAddActivity && (
        <AddActivityModal 
          onClose={() => setShowAddActivity(false)} 
          onAdd={ajouterActivite} 
        />
      )}
    </>
  );
};

export default Activites;

