import React, { useState } from 'react';
import { X, Save } from 'lucide-react';

const AddActivityModal = ({ onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    heure: '',
    activite: '',
    groupe: '',
    responsable: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-gray-900">Ajouter une activité</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Heure</label>
            <input
              type="time"
              required
              value={formData.heure}
              onChange={(e) => setFormData({...formData, heure: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Activité</label>
            <input
              type="text"
              required
              value={formData.activite}
              onChange={(e) => setFormData({...formData, activite: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="ex: Atelier musique"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Groupe</label>
            <select
              required
              value={formData.groupe}
              onChange={(e) => setFormData({...formData, groupe: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Sélectionner un groupe</option>
              <option value="Tous">Tous</option>
              <option value="Petits (0-2 ans)">Petits (0-2 ans)</option>
              <option value="Grands (2-3 ans)">Grands (2-3 ans)</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Responsable</label>
            <input
              type="text"
              required
              value={formData.responsable}
              onChange={(e) => setFormData({...formData, responsable: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="ex: Marie"
            />
          </div>
          
          <div className="flex space-x-3 pt-4">
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 flex items-center justify-center"
            >
              <Save className="w-4 h-4 mr-2" />
              Ajouter
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-400"
            >
              Annuler
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddActivityModal;

