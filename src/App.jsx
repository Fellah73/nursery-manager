import { useState } from 'react';
import { 
  Baby, 
  Users, 
  Calendar, 
  UserCheck, 
  Heart, 
  BookOpen, 
  Search,
  Bell,
  Settings,
  Home,
  FileText,
  Clock,
  Phone,
  AlertTriangle,
  CheckCircle,
  User,
  Utensils,
  MessageCircle,
  MapPin,
  Shield,
  Plus,
  Edit,
  Trash2,
  Save,
  X,
  Check,
  Euro
} from 'lucide-react';
import './App.css';

// Contexte du thème
import { ThemeProvider } from './contexts/ThemeContext';

// Composants de mise en page
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';

// Pages
import Dashboard from './pages/Dashboard';
import Enfants from './pages/Enfants';
import Presence from './pages/Presence';
import Activites from './pages/Activites';
import Repas from './pages/Repas';
import Planning from './pages/Planning';
import Personnel from './pages/Personnel';
import Communication from './pages/Communication';
import Rapports from './pages/Rapports';
import Parametres from './pages/Parametres';
import Facturation from './pages/Facturation';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [notifications, setNotifications] = useState(3);
  const [showAddChild, setShowAddChild] = useState(false);
  const [showAddActivity, setShowAddActivity] = useState(false);

  // États pour les données
  const [enfants, setEnfants] = useState([
    { 
      id: 1,
      nom: 'Emma Dubois', 
      age: '2 ans', 
      statut: 'present', 
      arrivee: '08:30',
      activite: 'Jeu libre',
      parent: 'Maman: 06.12.34.56.78',
      allergies: []
    },
    { 
      id: 2,
      nom: 'Lucas Martin', 
      age: '18 mois', 
      statut: 'present', 
      arrivee: '08:45',
      activite: 'Sieste',
      parent: 'Papa: 06.23.45.67.89',
      allergies: ['arachides']
    },
    { 
      id: 3,
      nom: 'Chloé Bernard', 
      age: '3 ans', 
      statut: 'present', 
      arrivee: '09:00',
      activite: 'Atelier peinture',
      parent: 'Maman: 06.34.56.78.90',
      allergies: []
    },
    { 
      id: 4,
      nom: 'Noah Petit', 
      age: '2.5 ans', 
      statut: 'absent', 
      arrivee: '-',
      activite: 'Absent (maladie)',
      parent: 'Papa: 06.45.67.89.01',
      allergies: ['lactose']
    }
  ]);

  const [activites, setActivites] = useState([
    { 
      id: 1,
      heure: '09:00', 
      activite: 'Accueil et jeu libre', 
      groupe: 'Tous', 
      responsable: 'Marie',
      statut: 'termine'
    },
    { 
      id: 2,
      heure: '09:30', 
      activite: 'Atelier peinture', 
      groupe: 'Grands (2-3 ans)', 
      responsable: 'Sophie',
      statut: 'en_cours'
    },
    { 
      id: 3,
      heure: '10:00', 
      activite: 'Motricité', 
      groupe: 'Petits (0-2 ans)', 
      responsable: 'Julie',
      statut: 'planifie'
    },
    { 
      id: 4,
      heure: '11:30', 
      activite: 'Préparation repas', 
      groupe: 'Tous', 
      responsable: 'Équipe',
      statut: 'planifie'
    }
  ]);

  const [alertes, setAlertes] = useState([
    {
      id: 1,
      type: 'medical',
      enfant: 'Lucas Martin',
      message: 'Allergie aux arachides - Attention au goûter',
      heure: '08:45',
      priorite: 'haute',
      traite: false
    },
    {
      id: 2,
      type: 'parent',
      enfant: 'Emma Dubois',
      message: 'Récupération exceptionnelle par grand-mère à 16h',
      heure: '08:30',
      priorite: 'moyenne',
      traite: false
    },
    {
      id: 3,
      type: 'personnel',
      message: 'Marie en retard de 15min - trafic',
      heure: '08:15',
      priorite: 'faible',
      traite: false
    }
  ]);

  // Mise à jour de l'heure
  useState(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Calcul des statistiques
  const stats = {
    enfantsPresents: enfants.filter(e => e.statut === 'present').length,
    totalEnfants: enfants.length,
    personnelPresent: 8,
    totalPersonnel: 10,
    activitesJour: activites.length,
    alertesActives: alertes.filter(a => !a.traite).length
  };

  const sidebarItems = [
    { id: 'dashboard', label: 'Tableau de bord', icon: Home },
    { id: 'enfants', label: 'Enfants', icon: Baby },
    { id: 'presence', label: 'Présences', icon: UserCheck },
    { id: 'activites', label: 'Activités', icon: BookOpen },
    { id: 'repas', label: 'Repas & Santé', icon: Utensils },
    { id: 'planning', label: 'Planning', icon: Calendar },
    { id: 'personnel', label: 'Personnel', icon: Users },
    { id: 'parents', label: 'Communication', icon: MessageCircle },
    { id: 'facturation', label: 'Facturation', icon: Euro },
    { id: 'rapports', label: 'Rapports', icon: FileText },
    { id: 'parametres', label: 'Paramètres', icon: Settings }
  ];

  // Fonctions opérationnelles
  const togglePresence = (enfantId) => {
    setEnfants(enfants.map(enfant => 
      enfant.id === enfantId 
        ? { ...enfant, statut: enfant.statut === 'present' ? 'absent' : 'present' }
        : enfant
    ));
  };

  const marquerAlerteTraitee = (alerteId) => {
    setAlertes(alertes.map(alerte => 
      alerte.id === alerteId 
        ? { ...alerte, traite: true }
        : alerte
    ));
    setNotifications(prev => Math.max(0, prev - 1));
  };

  const ajouterEnfant = (nouvelEnfant) => {
    const id = Math.max(...enfants.map(e => e.id)) + 1;
    setEnfants([...enfants, { id, ...nouvelEnfant }]);
    setShowAddChild(false);
  };

  const ajouterActivite = (nouvelleActivite) => {
    const id = Math.max(...activites.map(a => a.id)) + 1;
    setActivites([...activites, { id, ...nouvelleActivite, statut: 'planifie' }]);
    setShowAddActivity(false);
  };

  const changerStatutActivite = (activiteId, nouveauStatut) => {
    setActivites(activites.map(activite => 
      activite.id === activiteId 
        ? { ...activite, statut: nouveauStatut }
        : activite
    ));
  };

  const enfantsFiltres = enfants.filter(enfant => 
    enfant.nom.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Contexte de l'application
  const appContext = {
    enfants,
    setEnfants,
    activites,
    setActivites,
    alertes,
    setAlertes,
    stats,
    togglePresence,
    marquerAlerteTraitee,
    ajouterEnfant,
    ajouterActivite,
    changerStatutActivite,
    enfantsFiltres,
    searchTerm,
    setSearchTerm,
    notifications,
    setNotifications,
    showAddChild,
    setShowAddChild,
    showAddActivity,
    setShowAddActivity,
    currentTime
  };

  // Rendu de la page active
  const renderActivePage = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard context={appContext} />;
      case 'enfants':
        return <Enfants context={appContext} />;
      case 'presence':
        return <Presence context={appContext} />;
      case 'activites':
        return <Activites context={appContext} />;
      case 'repas':
        return <Repas context={appContext} />;
      case 'planning':
        return <Planning context={appContext} />;
      case 'personnel':
        return <Personnel context={appContext} />;
      case 'parents':
        return <Communication context={appContext} />;
      case 'facturation':
        return <Facturation context={appContext} />;
      case 'rapports':
        return <Rapports context={appContext} />;
      case 'parametres':
        return <Parametres context={appContext} />;
      default:
        return <Dashboard context={appContext} />;
    }
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-pink-50 dark:from-gray-900 dark:to-gray-800 flex transition-colors duration-300">
        <Sidebar 
          items={sidebarItems} 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
        />
        <div className="flex-1 flex flex-col">
          <Header 
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            currentTime={currentTime}
            notifications={notifications}
          />
          <main className="flex-1 p-6 space-y-6">
            {renderActivePage()}
          </main>
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;

