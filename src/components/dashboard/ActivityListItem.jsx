import React from 'react';
import { Check, Clock, Play } from 'lucide-react';

const ActivityListItem = ({ activite, onChangeStatus }) => {
  const getStatusInfo = () => {
    switch (activite.statut) {
      case 'termine':
        return {
          icon: Check,
          bgColor: 'bg-green-100',
          textColor: 'text-green-700',
          label: 'Terminée'
        };
      case 'en_cours':
        return {
          icon: Play,
          bgColor: 'bg-blue-100',
          textColor: 'text-blue-700',
          label: 'En cours'
        };
      case 'planifie':
      default:
        return {
          icon: Clock,
          bgColor: 'bg-gray-100',
          textColor: 'text-gray-700',
          label: 'Planifiée'
        };
    }
  };

  const { icon: StatusIcon, bgColor, textColor, label } = getStatusInfo();

  return (
    <div className="p-4 bg-white/70 rounded-xl border border-gray-100 hover:shadow-md transition-all">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="text-lg font-semibold text-gray-700">{activite.heure}</div>
          <div>
            <p className="font-medium text-gray-900">{activite.activite}</p>
            <p className="text-sm text-gray-600">{activite.groupe} • {activite.responsable}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <span className={`flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-medium ${bgColor} ${textColor}`}>
            <StatusIcon className="w-3 h-3" />
            <span>{label}</span>
          </span>
          <div className="flex space-x-1">
            {activite.statut === 'planifie' && (
              <button 
                onClick={() => onChangeStatus(activite.id, 'en_cours')}
                className="p-1 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100"
              >
                <Play className="w-4 h-4" />
              </button>
            )}
            {activite.statut === 'en_cours' && (
              <button 
                onClick={() => onChangeStatus(activite.id, 'termine')}
                className="p-1 bg-green-50 text-green-600 rounded-lg hover:bg-green-100"
              >
                <Check className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityListItem;

