import React, { useState } from 'react';
import { FileText, Download, Filter, Calendar, BarChart2, PieChart, LineChart } from 'lucide-react';

const Rapports = ({ context }) => {
  const { enfants, activites } = context;
  const [reportType, setReportType] = useState('presence'); // presence, activites, repas
  const [periodType, setPeriodType] = useState('semaine'); // jour, semaine, mois

  // Données simulées pour les graphiques
  const presenceData = {
    labels: ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'],
    values: [18, 20, 15, 22, 19]
  };

  const activitesData = {
    labels: ['Jeux libres', 'Activités créatives', 'Motricité', 'Lecture', 'Musique'],
    values: [30, 25, 15, 20, 10]
  };

  const repasData = {
    labels: ['Petit-déjeuner', 'Déjeuner', 'Goûter'],
    values: [80, 95, 85]
  };

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center">
          <FileText className="w-7 h-7 text-teal-500 mr-2" />
          Rapports et statistiques
        </h2>
        <div className="flex space-x-2">
          <button className="bg-teal-600 text-white px-4 py-2 rounded-xl flex items-center hover:bg-teal-700">
            <Download className="w-4 h-4 mr-1" />
            Exporter
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Panneau de configuration */}
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Configuration</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Type de rapport</label>
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
              >
                <option value="presence">Présences</option>
                <option value="activites">Activités</option>
                <option value="repas">Repas</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Période</label>
              <div className="flex space-x-2">
                <button 
                  onClick={() => setPeriodType('jour')}
                  className={`flex-1 px-3 py-2 rounded-lg text-sm ${
                    periodType === 'jour' 
                      ? 'bg-teal-600 text-white' 
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Jour
                </button>
                <button 
                  onClick={() => setPeriodType('semaine')}
                  className={`flex-1 px-3 py-2 rounded-lg text-sm ${
                    periodType === 'semaine' 
                      ? 'bg-teal-600 text-white' 
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Semaine
                </button>
                <button 
                  onClick={() => setPeriodType('mois')}
                  className={`flex-1 px-3 py-2 rounded-lg text-sm ${
                    periodType === 'mois' 
                      ? 'bg-teal-600 text-white' 
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Mois
                </button>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="date"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Filtres</label>
              <button className="w-full flex items-center justify-center px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-100">
                <Filter className="w-4 h-4 mr-1" />
                <span>Ajouter des filtres</span>
              </button>
            </div>
            
            <div className="pt-4">
              <button className="w-full bg-teal-600 text-white py-2 px-4 rounded-lg hover:bg-teal-700">
                Générer le rapport
              </button>
            </div>
          </div>
        </div>
        
        {/* Zone de rapport */}
        <div className="lg:col-span-3 bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900">
              {reportType === 'presence' ? 'Rapport de présences' : 
               reportType === 'activites' ? 'Rapport d\'activités' : 'Rapport de repas'}
            </h3>
            <div className="flex space-x-2">
              <button className="p-2 border border-gray-300 rounded-xl hover:bg-gray-100">
                <BarChart2 className="w-5 h-5 text-gray-600" />
              </button>
              <button className="p-2 border border-gray-300 rounded-xl hover:bg-gray-100">
                <LineChart className="w-5 h-5 text-gray-600" />
              </button>
              <button className="p-2 border border-gray-300 rounded-xl hover:bg-gray-100">
                <PieChart className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
          
          {/* Graphique */}
          <div className="h-64 bg-white rounded-xl border border-gray-200 p-4 mb-6">
            {reportType === 'presence' && (
              <div className="h-full flex items-end justify-around">
                {presenceData.labels.map((label, index) => (
                  <div key={index} className="flex flex-col items-center">
                    <div 
                      className="w-12 bg-teal-500 rounded-t-lg"
                      style={{ height: `${(presenceData.values[index] / 25) * 100}%` }}
                    ></div>
                    <p className="text-xs font-medium text-gray-600 mt-2">{label}</p>
                  </div>
                ))}
              </div>
            )}
            
            {reportType === 'activites' && (
              <div className="h-full flex items-end justify-around">
                {activitesData.labels.map((label, index) => (
                  <div key={index} className="flex flex-col items-center">
                    <div 
                      className="w-12 bg-blue-500 rounded-t-lg"
                      style={{ height: `${(activitesData.values[index] / 30) * 100}%` }}
                    ></div>
                    <p className="text-xs font-medium text-gray-600 mt-2">{label.split(' ')[0]}</p>
                  </div>
                ))}
              </div>
            )}
            
            {reportType === 'repas' && (
              <div className="h-full flex items-end justify-around">
                {repasData.labels.map((label, index) => (
                  <div key={index} className="flex flex-col items-center">
                    <div 
                      className="w-12 bg-orange-500 rounded-t-lg"
                      style={{ height: `${repasData.values[index]}%` }}
                    ></div>
                    <p className="text-xs font-medium text-gray-600 mt-2">{label.split('-')[0]}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          {/* Données */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                    {reportType === 'presence' ? 'Jour' : 
                     reportType === 'activites' ? 'Activité' : 'Repas'}
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                    {reportType === 'presence' ? 'Nombre d\'enfants' : 
                     reportType === 'activites' ? 'Participation' : 'Participation'}
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">
                    {reportType === 'presence' ? 'Taux de présence' : 
                     reportType === 'activites' ? 'Pourcentage' : 'Pourcentage'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {reportType === 'presence' && presenceData.labels.map((label, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">{label}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{presenceData.values[index]}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {Math.round((presenceData.values[index] / enfants.length) * 100)}%
                    </td>
                  </tr>
                ))}
                
                {reportType === 'activites' && activitesData.labels.map((label, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">{label}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{activitesData.values[index]}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {Math.round((activitesData.values[index] / 100) * 100)}%
                    </td>
                  </tr>
                ))}
                
                {reportType === 'repas' && repasData.labels.map((label, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">{label}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {Math.round((repasData.values[index] / 100) * enfants.length)}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {repasData.values[index]}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Rapports récents</h3>
          <div className="space-y-3">
            {['Présences hebdomadaires', 'Activités du mois', 'Repas du trimestre'].map((rapport, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                <div className="flex items-center">
                  <FileText className="w-5 h-5 text-teal-500 mr-2" />
                  <span className="text-sm font-medium text-gray-900">{rapport}</span>
                </div>
                <button className="p-1 text-gray-500 hover:text-teal-600 hover:bg-teal-50 rounded-full">
                  <Download className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Statistiques globales</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Taux de présence moyen</span>
              <span className="font-semibold text-teal-600">85%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-teal-500 h-2 rounded-full" style={{ width: '85%' }}></div>
            </div>
            
            <div className="flex justify-between items-center mt-4">
              <span className="text-sm text-gray-600">Participation aux activités</span>
              <span className="font-semibold text-blue-600">72%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: '72%' }}></div>
            </div>
            
            <div className="flex justify-between items-center mt-4">
              <span className="text-sm text-gray-600">Consommation des repas</span>
              <span className="font-semibold text-orange-600">93%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-orange-500 h-2 rounded-full" style={{ width: '93%' }}></div>
            </div>
          </div>
        </div>
        
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Rapports programmés</h3>
          <div className="space-y-3">
            {[
              { nom: 'Rapport hebdomadaire', frequence: 'Tous les lundis', prochain: '14/06/2025' },
              { nom: 'Bilan mensuel', frequence: 'Fin de mois', prochain: '30/06/2025' }
            ].map((rapport, index) => (
              <div key={index} className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-gray-900">{rapport.nom}</span>
                  <span className="text-xs bg-teal-100 text-teal-800 px-2 py-1 rounded-full">
                    Automatique
                  </span>
                </div>
                <div className="text-xs text-gray-600">
                  <p>Fréquence: {rapport.frequence}</p>
                  <p>Prochain: {rapport.prochain}</p>
                </div>
              </div>
            ))}
            <button className="w-full mt-2 text-teal-600 hover:text-teal-700 text-sm font-medium bg-teal-50 px-3 py-2 rounded-lg">
              Configurer un rapport automatique
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Rapports;

