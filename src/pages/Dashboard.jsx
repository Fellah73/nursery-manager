import React from 'react';
import { 
  Baby, 
  Users, 
  BookOpen, 
  AlertTriangle,
  Plus
} from 'lucide-react';

// Composants du tableau de bord
import StatCard from '../components/dashboard/StatCard';
import AlertItem from '../components/dashboard/AlertItem';
import ChildListItem from '../components/dashboard/ChildListItem';
import ActivityListItem from '../components/dashboard/ActivityListItem';
import MealInfo from '../components/dashboard/MealInfo';

// Composants modaux
import AddChildModal from '../components/modals/AddChildModal';
import AddActivityModal from '../components/modals/AddActivityModal';

const Dashboard = ({ context }) => {
  const { 
    enfants, 
    activites, 
    alertes, 
    stats, 
    togglePresence, 
    marquerAlerteTraitee, 
    ajouterEnfant, 
    ajouterActivite, 
    changerStatutActivite, 
    enfantsFiltres,
    showAddChild,
    setShowAddChild,
    showAddActivity,
    setShowAddActivity
  } = context;

  const statsCards = [
    {
      title: 'Enfants présents',
      value: `${stats.enfantsPresents}/${stats.totalEnfants}`,
      subtitle: `${Math.round((stats.enfantsPresents/stats.totalEnfants)*100)}% de présence`,
      change: '+2 depuis hier',
      changeType: 'positive',
      icon: Baby,
      color: 'bg-pink-500'
    },
    {
      title: 'Personnel présent',
      value: `${stats.personnelPresent}/${stats.totalPersonnel}`,
      subtitle: 'Équipe complète',
      change: '2 en congé',
      changeType: 'neutral',
      icon: Users,
      color: 'bg-blue-500'
    },
    {
      title: 'Activités du jour',
      value: stats.activitesJour.toString(),
      subtitle: 'Planifiées',
      change: 'Toutes prêtes',
      changeType: 'positive',
      icon: BookOpen,
      color: 'bg-green-500'
    },
    {
      title: 'Alertes',
      value: stats.alertesActives.toString(),
      subtitle: 'À traiter',
      change: '1 médical',
      changeType: 'warning',
      icon: AlertTriangle,
      color: 'bg-orange-500'
    }
  ];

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

  return (
    <>
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {/* Alertes importantes */}
      <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900 flex items-center">
            <AlertTriangle className="w-6 h-6 text-orange-500 mr-2" />
            Alertes importantes
          </h3>
          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium bg-blue-50 px-4 py-2 rounded-xl">
            Voir toutes
          </button>
        </div>
        
        <div className="space-y-3">
          {alertes.filter(a => !a.traite).map((alerte) => (
            <AlertItem 
              key={alerte.id} 
              alerte={alerte} 
              onMarkResolved={marquerAlerteTraitee} 
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Enfants présents */}
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900 flex items-center">
              <Baby className="w-6 h-6 text-pink-500 mr-2" />
              Enfants aujourd'hui
            </h3>
            <div className="flex space-x-2">
              <button 
                onClick={() => setShowAddChild(true)}
                className="text-green-600 hover:text-green-700 text-sm font-medium bg-green-50 px-4 py-2 rounded-xl flex items-center"
              >
                <Plus className="w-4 h-4 mr-1" />
                Ajouter
              </button>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium bg-blue-50 px-4 py-2 rounded-xl">
                Gérer présences
              </button>
            </div>
          </div>
          
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {enfantsFiltres.map((enfant) => (
              <ChildListItem 
                key={enfant.id} 
                enfant={enfant} 
                onTogglePresence={togglePresence} 
              />
            ))}
          </div>
        </div>

        {/* Activités du jour */}
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900 flex items-center">
              <BookOpen className="w-6 h-6 text-blue-500 mr-2" />
              Activités du jour
            </h3>
            <button 
              onClick={() => setShowAddActivity(true)}
              className="text-green-600 hover:text-green-700 text-sm font-medium bg-green-50 px-4 py-2 rounded-xl flex items-center"
            >
              <Plus className="w-4 h-4 mr-1" />
              Ajouter
            </button>
          </div>
          
          <div className="space-y-3">
            {activites.map((activite) => (
              <ActivityListItem 
                key={activite.id} 
                activite={activite} 
                onChangeStatus={changerStatutActivite} 
              />
            ))}
          </div>
        </div>
      </div>

      {/* Repas */}
      <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900 flex items-center">
            <Baby className="w-6 h-6 text-orange-500 mr-2" />
            Repas du jour
          </h3>
          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium bg-blue-50 px-4 py-2 rounded-xl">
            Planning complet
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {repasInfo.map((repas, index) => (
            <MealInfo key={index} repas={repas} />
          ))}
        </div>
      </div>

      {/* Modals */}
      {showAddChild && (
        <AddChildModal 
          onClose={() => setShowAddChild(false)} 
          onAdd={ajouterEnfant} 
        />
      )}
      
      {showAddActivity && (
        <AddActivityModal 
          onClose={() => setShowAddActivity(false)} 
          onAdd={ajouterActivite} 
        />
      )}
    </>
  );
};

export default Dashboard;

