import React from 'react';
import { Utensils, AlertTriangle, Calendar, Plus, Edit } from 'lucide-react';
import MealInfo from '../components/dashboard/MealInfo';

const Repas = ({ context }) => {
  const { enfants } = context;

  const repasInfo = [
    { 
      repas: 'Petit-déjeuner', 
      heure: '08:30-09:30', 
      menu: 'Pain, confiture, lait',
      participants: 12,
      allergies: 2
    },
    { 
      repas: 'Déjeuner', 
      heure: '11:30-12:30', 
      menu: 'Purée carottes, jambon, yaourt',
      participants: 25,
      allergies: 3
    },
    { 
      repas: 'Goûter', 
      heure: '15:30-16:00', 
      menu: 'Compote pomme, biscuit',
      participants: 20,
      allergies: 1
    }
  ];

  // Récupérer les allergies de tous les enfants
  const allergies = enfants
    .flatMap(enfant => enfant.allergies)
    .filter((allergie, index, self) => self.indexOf(allergie) === index);

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center">
          <Utensils className="w-7 h-7 text-orange-500 mr-2" />
          Repas & Santé
        </h2>
        <div className="flex space-x-2">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-xl flex items-center hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-1" />
            Ajouter un menu
          </button>
        </div>
      </div>

      {/* Menu du jour */}
      <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <h3 className="text-xl font-bold text-gray-900 flex items-center">
              <Calendar className="w-5 h-5 text-blue-500 mr-2" />
              Menu du jour
            </h3>
          </div>
          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium bg-blue-50 px-4 py-2 rounded-xl flex items-center">
            <Edit className="w-4 h-4 mr-1" />
            Modifier
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {repasInfo.map((repas, index) => (
            <MealInfo key={index} repas={repas} />
          ))}
        </div>
      </div>

      {/* Allergies */}
      <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6 mb-6">
        <div className="flex items-center space-x-2 mb-6">
          <AlertTriangle className="w-6 h-6 text-red-500" />
          <h3 className="text-xl font-bold text-gray-900">Allergies à surveiller</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {allergies.length > 0 ? (
            allergies.map((allergie, index) => (
              <div key={index} className="p-4 bg-red-50 rounded-xl border border-red-100">
                <h4 className="font-semibold text-red-700 mb-2">Allergie: {allergie}</h4>
                <p className="text-sm text-gray-700 mb-3">Enfants concernés:</p>
                <div className="space-y-2">
                  {enfants
                    .filter(enfant => enfant.allergies.includes(allergie))
                    .map(enfant => (
                      <div key={enfant.id} className="flex items-center space-x-2">
                        <div className="w-8 h-8 rounded-full bg-red-200 flex items-center justify-center text-red-700 font-bold">
                          {enfant.nom.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="text-sm font-medium text-gray-900">{enfant.nom}</span>
                      </div>
                    ))
                  }
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-2 text-center py-8 text-gray-500">
              Aucune allergie enregistrée
            </div>
          )}
        </div>
      </div>

      {/* Planning des repas */}
      <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900">Planning des repas de la semaine</h3>
          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium bg-blue-50 px-4 py-2 rounded-xl">
            Voir tout
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Jour</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Petit-déjeuner</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Déjeuner</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Goûter</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'].map((jour) => (
                <tr key={jour} className="hover:bg-gray-50">
                  <td className="px-4 py-4 text-sm font-medium text-gray-900">{jour}</td>
                  <td className="px-4 py-4 text-sm text-gray-600">Pain, confiture, lait</td>
                  <td className="px-4 py-4 text-sm text-gray-600">
                    {jour === 'Lundi' ? 'Purée carottes, jambon, yaourt' : 
                     jour === 'Mardi' ? 'Pâtes, sauce tomate, fromage' : 
                     jour === 'Mercredi' ? 'Poisson, riz, légumes verts' : 
                     jour === 'Jeudi' ? 'Poulet, purée de pommes de terre' : 
                     'Pizza maison, salade, fruit'}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-600">
                    {jour === 'Lundi' ? 'Compote pomme, biscuit' : 
                     jour === 'Mardi' ? 'Yaourt, fruit frais' : 
                     jour === 'Mercredi' ? 'Gâteau fait maison' : 
                     jour === 'Jeudi' ? 'Fromage, pain' : 
                     'Fruit et laitage'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default Repas;

