import React from 'react';
import { Baby, Plus, Search, Filter } from 'lucide-react';
import ChildListItem from '../components/dashboard/ChildListItem';
import AddChildModal from '../components/modals/AddChildModal';

const Enfants = ({ context }) => {
  const { 
    enfantsFiltres, 
    togglePresence, 
    ajouterEnfant,
    showAddChild,
    setShowAddChild
  } = context;

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center">
          <Baby className="w-7 h-7 text-pink-500 mr-2" />
          Gestion des enfants
        </h2>
        <div className="flex space-x-2">
          <button 
            onClick={() => setShowAddChild(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-xl flex items-center hover:bg-blue-700"
          >
            <Plus className="w-4 h-4 mr-1" />
            Ajouter un enfant
          </button>
        </div>
      </div>

      <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <h3 className="text-xl font-bold text-gray-900">Liste des enfants</h3>
            <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
              {enfantsFiltres.length} enfants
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
        
        <div className="space-y-4">
          {enfantsFiltres.map((enfant) => (
            <ChildListItem 
              key={enfant.id} 
              enfant={enfant} 
              onTogglePresence={togglePresence} 
            />
          ))}
        </div>
      </div>

      {showAddChild && (
        <AddChildModal 
          onClose={() => setShowAddChild(false)} 
          onAdd={ajouterEnfant} 
        />
      )}
    </>
  );
};

export default Enfants;

