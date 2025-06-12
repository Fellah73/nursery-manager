import React from 'react';
import { Utensils, AlertTriangle, Users } from 'lucide-react';

const MealInfo = ({ repas }) => {
  return (
    <div className="p-4 bg-white/70 rounded-xl border border-gray-100 hover:shadow-md transition-all">
      <div className="flex items-center space-x-3 mb-2">
        <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
          <Utensils className="w-5 h-5 text-orange-600" />
        </div>
        <div>
          <h4 className="font-semibold text-gray-900">{repas.repas}</h4>
          <p className="text-sm text-gray-600">{repas.heure}</p>
        </div>
      </div>
      
      <div className="pl-13 ml-1">
        <p className="text-gray-800 font-medium">{repas.menu}</p>
        
        <div className="flex items-center space-x-4 mt-2 text-sm">
          <div className="flex items-center text-gray-600">
            <Users className="w-4 h-4 mr-1" />
            <span>{repas.participants} enfants</span>
          </div>
          
          {repas.allergies > 0 && (
            <div className="flex items-center text-orange-600">
              <AlertTriangle className="w-4 h-4 mr-1" />
              <span>{repas.allergies} allergies</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MealInfo;

