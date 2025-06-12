import React from 'react';
import { CheckCircle } from 'lucide-react';

const AlertItem = ({ alerte, onMarkResolved }) => {
  return (
    <div className={`p-4 rounded-xl border-l-4 ${
      alerte.priorite === 'haute' ? 'bg-red-50 border-red-400' :
      alerte.priorite === 'moyenne' ? 'bg-orange-50 border-orange-400' :
      'bg-blue-50 border-blue-400'
    }`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-2">
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
              alerte.type === 'medical' ? 'bg-red-100 text-red-700' :
              alerte.type === 'parent' ? 'bg-blue-100 text-blue-700' :
              'bg-gray-100 text-gray-700'
            }`}>
              {alerte.type === 'medical' ? 'Médical' : 
               alerte.type === 'parent' ? 'Parent' : 'Personnel'}
            </span>
            <span className="text-xs text-gray-500">{alerte.heure}</span>
          </div>
          <p className="font-medium text-gray-900 mt-1">
            {alerte.enfant && `${alerte.enfant}: `}{alerte.message}
          </p>
        </div>
        <button 
          onClick={() => onMarkResolved(alerte.id)}
          className="text-gray-400 hover:text-green-600 transition-colors"
        >
          <CheckCircle className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default AlertItem;

