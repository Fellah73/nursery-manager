import React from 'react';

const ChildListItem = ({ enfant, onTogglePresence }) => {
  return (
    <div className="flex items-center space-x-4 p-4 hover:bg-white/50 rounded-xl transition-colors">
      <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold ${
        enfant.statut === 'present' ? 'bg-green-400' : 'bg-gray-400'
      }`}>
        {enfant.nom.split(' ').map(n => n[0]).join('')}
      </div>
      <div className="flex-1">
        <div className="flex items-center space-x-2">
          <p className="font-semibold text-gray-900">{enfant.nom}</p>
          <span className="text-sm text-gray-500">({enfant.age})</span>
          <button
            onClick={() => onTogglePresence(enfant.id)}
            className={`px-2 py-1 rounded-full text-xs font-medium transition-colors ${
              enfant.statut === 'present' 
                ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                : 'bg-red-100 text-red-700 hover:bg-red-200'
            }`}
          >
            {enfant.statut === 'present' ? 'Présent' : 'Absent'}
          </button>
        </div>
        <div className="flex items-center mt-1 text-sm text-gray-600">
          <span className="mr-4">Arrivée: {enfant.arrivee}</span>
          <span>{enfant.activite}</span>
        </div>
        {enfant.allergies.length > 0 && (
          <div className="mt-1">
            <span className="text-xs px-2 py-1 bg-red-50 text-red-600 rounded-full">
              Allergies: {enfant.allergies.join(', ')}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChildListItem;

