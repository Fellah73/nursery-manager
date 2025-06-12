import React, { useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight, Plus } from 'lucide-react';

const Planning = ({ context }) => {
  const { activites } = context;
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState('semaine'); // jour, semaine, mois

  // Fonction pour formater la date
  const formatDate = (date) => {
    return date.toLocaleDateString('fr-FR', { 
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

  // Générer les jours de la semaine
  const getWeekDays = () => {
    const days = [];
    const startOfWeek = new Date(currentDate);
    const day = currentDate.getDay();
    const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1); // Ajuster pour commencer le lundi
    
    startOfWeek.setDate(diff);
    
    for (let i = 0; i < 5; i++) { // Lundi à vendredi (5 jours)
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);
      days.push(date);
    }
    
    return days;
  };

  // Heures de la journée
  const hours = Array.from({ length: 11 }, (_, i) => i + 8); // 8h à 18h

  // Jours de la semaine
  const weekDays = getWeekDays();

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center">
          <Calendar className="w-7 h-7 text-purple-500 mr-2" />
          Planning
        </h2>
        <div className="flex space-x-2">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-xl flex items-center hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-1" />
            Ajouter un événement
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
              <Calendar className="w-5 h-5 text-purple-500" />
              <h3 className="text-xl font-bold text-gray-900">
                Semaine du {formatDate(weekDays[0])} au {formatDate(weekDays[4])}
              </h3>
            </div>
            <button 
              onClick={() => navigateDate(1)}
              className="p-2 rounded-full hover:bg-gray-100"
            >
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>
          <div className="flex space-x-2">
            <button 
              onClick={() => setViewMode('jour')}
              className={`px-4 py-2 rounded-xl ${
                viewMode === 'jour' 
                  ? 'bg-purple-600 text-white' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Jour
            </button>
            <button 
              onClick={() => setViewMode('semaine')}
              className={`px-4 py-2 rounded-xl ${
                viewMode === 'semaine' 
                  ? 'bg-purple-600 text-white' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Semaine
            </button>
            <button 
              onClick={() => setViewMode('mois')}
              className={`px-4 py-2 rounded-xl ${
                viewMode === 'mois' 
                  ? 'bg-purple-600 text-white' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Mois
            </button>
          </div>
        </div>
        
        {viewMode === 'semaine' && (
          <div className="overflow-x-auto">
            <div className="min-w-[800px]">
              {/* En-têtes des jours */}
              <div className="grid grid-cols-6 gap-2">
                <div className="h-16"></div> {/* Cellule vide pour l'heure */}
                {weekDays.map((date, index) => (
                  <div 
                    key={index} 
                    className="h-16 flex flex-col items-center justify-center border-b border-gray-200"
                  >
                    <p className="text-sm font-medium text-gray-600">
                      {date.toLocaleDateString('fr-FR', { weekday: 'long' })}
                    </p>
                    <p className="text-lg font-bold text-gray-900">
                      {date.getDate()}
                    </p>
                  </div>
                ))}
              </div>
              
              {/* Grille des heures */}
              {hours.map((hour) => (
                <div key={hour} className="grid grid-cols-6 gap-2">
                  {/* Colonne des heures */}
                  <div className="h-20 flex items-center justify-center border-r border-gray-200">
                    <span className="text-sm font-medium text-gray-600">{hour}:00</span>
                  </div>
                  
                  {/* Cellules pour chaque jour */}
                  {weekDays.map((date, dayIndex) => (
                    <div 
                      key={dayIndex} 
                      className="h-20 border-b border-gray-200 relative"
                    >
                      {/* Activités pour cette heure et ce jour */}
                      {activites
                        .filter(act => {
                          const [actHour] = act.heure.split(':').map(Number);
                          return actHour === hour;
                        })
                        .map((act, actIndex) => (
                          <div 
                            key={actIndex}
                            className="absolute inset-1 rounded-lg bg-blue-100 border-l-4 border-blue-500 p-2 overflow-hidden"
                          >
                            <p className="text-xs font-bold text-blue-800">{act.heure} - {act.activite}</p>
                            <p className="text-xs text-blue-600 truncate">{act.groupe}</p>
                          </div>
                        ))
                      }
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}
        
        {viewMode === 'jour' && (
          <div className="text-center py-10 text-gray-500">
            Vue jour - En développement
          </div>
        )}
        
        {viewMode === 'mois' && (
          <div className="text-center py-10 text-gray-500">
            Vue mois - En développement
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Événements à venir</h3>
          <div className="space-y-3">
            {activites.slice(0, 3).map((activite) => (
              <div key={activite.id} className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">{activite.activite}</p>
                    <p className="text-sm text-gray-600">{activite.heure} • {activite.groupe}</p>
                  </div>
                  <span className="text-xs font-medium text-purple-600 bg-purple-100 px-2 py-1 rounded-full">
                    Aujourd'hui
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Personnel de service</h3>
          <div className="space-y-3">
            {['Marie (Directrice)', 'Sophie (Éducatrice)', 'Julie (Auxiliaire)', 'Thomas (Auxiliaire)'].map((personne, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg border border-gray-100">
                <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold">
                  {personne.charAt(0)}
                </div>
                <div>
                  <p className="font-medium text-gray-900">{personne}</p>
                  <p className="text-sm text-gray-600">8h00 - 18h00</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Planning;

