# Documentation Technique - Application de Gestion de Crèche "Les Petits Anges"

Cette documentation technique est destinée aux développeurs qui travailleront sur l'application de gestion de crèche "Les Petits Anges".

## Architecture de l'application

L'application est construite avec React et utilise une architecture basée sur les composants fonctionnels avec Hooks pour la gestion de l'état.

### Structure des fichiers

```
src/
├── components/
│   ├── layout/
│   │   ├── Sidebar.jsx - Barre latérale de navigation
│   │   └── Header.jsx - En-tête de l'application
│   ├── dashboard/
│   │   ├── StatCard.jsx - Cartes de statistiques
│   │   ├── AlertItem.jsx - Éléments d'alerte
│   │   ├── ChildListItem.jsx - Éléments de liste d'enfants
│   │   ├── ActivityListItem.jsx - Éléments de liste d'activités
│   │   └── MealInfo.jsx - Informations sur les repas
│   └── modals/
│       ├── AddChildModal.jsx - Modal pour ajouter un enfant
│       └── AddActivityModal.jsx - Modal pour ajouter une activité
├── pages/
│   ├── Dashboard.jsx - Page tableau de bord
│   ├── Enfants.jsx - Page de gestion des enfants
│   ├── Presence.jsx - Page de gestion des présences
│   ├── Activites.jsx - Page de gestion des activités
│   ├── Repas.jsx - Page de gestion des repas et de la santé
│   ├── Planning.jsx - Page de planning
│   ├── Personnel.jsx - Page de gestion du personnel
│   ├── Communication.jsx - Page de communication avec les parents
│   ├── Rapports.jsx - Page de rapports et statistiques
│   └── Parametres.jsx - Page de paramètres
├── App.jsx - Composant principal de l'application
└── main.jsx - Point d'entrée de l'application
```

## Gestion de l'état

L'application utilise les Hooks React pour la gestion de l'état :

### État global

L'état global de l'application est géré dans le composant `App.jsx` et transmis aux composants enfants via un objet de contexte. Cet objet contient :

- `enfants` : Liste des enfants inscrits
- `activites` : Liste des activités planifiées
- `alertes` : Liste des alertes actives
- `stats` : Statistiques calculées
- Diverses fonctions pour manipuler ces données

```jsx
// Exemple de l'objet de contexte dans App.jsx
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
```

### État local

Chaque composant gère son propre état local pour les fonctionnalités spécifiques à ce composant, comme :

- État des formulaires
- Filtres et options d'affichage
- États temporaires (modals ouverts/fermés)

## Composants principaux

### Layout

#### Sidebar.jsx
```jsx
// Barre latérale de navigation
const Sidebar = ({ items, activeTab, setActiveTab }) => {
  // Affiche les éléments de navigation et gère le changement d'onglet actif
};
```

#### Header.jsx
```jsx
// En-tête de l'application
const Header = ({ searchTerm, setSearchTerm, currentTime, notifications }) => {
  // Affiche la barre de recherche, l'heure, les notifications et le profil utilisateur
};
```

### Dashboard

#### StatCard.jsx
```jsx
// Carte de statistiques
const StatCard = ({ title, value, subtitle, change, changeType, icon: Icon, color }) => {
  // Affiche une carte de statistique avec icône et indicateur de changement
};
```

#### AlertItem.jsx
```jsx
// Élément d'alerte
const AlertItem = ({ alerte, onMarkResolved }) => {
  // Affiche une alerte avec son type, priorité et bouton pour la marquer comme traitée
};
```

#### ChildListItem.jsx
```jsx
// Élément de liste d'enfants
const ChildListItem = ({ enfant, onTogglePresence }) => {
  // Affiche les informations d'un enfant avec bouton pour basculer sa présence
};
```

#### ActivityListItem.jsx
```jsx
// Élément de liste d'activités
const ActivityListItem = ({ activite, onChangeStatus }) => {
  // Affiche une activité avec son statut et boutons pour changer ce statut
};
```

#### MealInfo.jsx
```jsx
// Informations sur les repas
const MealInfo = ({ repas }) => {
  // Affiche les informations sur un repas (menu, participants, allergies)
};
```

### Modals

#### AddChildModal.jsx
```jsx
// Modal pour ajouter un enfant
const AddChildModal = ({ onClose, onAdd }) => {
  // Formulaire pour ajouter un nouvel enfant
};
```

#### AddActivityModal.jsx
```jsx
// Modal pour ajouter une activité
const AddActivityModal = ({ onClose, onAdd }) => {
  // Formulaire pour ajouter une nouvelle activité
};
```

## Pages

Chaque page est un composant React qui reçoit le contexte de l'application et affiche les informations correspondantes.

### Dashboard.jsx
```jsx
// Page tableau de bord
const Dashboard = ({ context }) => {
  // Affiche les statistiques, alertes, enfants présents, activités et repas
};
```

### Enfants.jsx
```jsx
// Page de gestion des enfants
const Enfants = ({ context }) => {
  // Affiche la liste des enfants avec options de filtrage et ajout
};
```

Et ainsi de suite pour les autres pages...

## Fonctions principales

### togglePresence
```jsx
// Basculer la présence d'un enfant
const togglePresence = (enfantId) => {
  setEnfants(enfants.map(enfant => 
    enfant.id === enfantId 
      ? { ...enfant, statut: enfant.statut === 'present' ? 'absent' : 'present' }
      : enfant
  ));
};
```

### marquerAlerteTraitee
```jsx
// Marquer une alerte comme traitée
const marquerAlerteTraitee = (alerteId) => {
  setAlertes(alertes.map(alerte => 
    alerte.id === alerteId 
      ? { ...alerte, traite: true }
      : alerte
  ));
  setNotifications(prev => Math.max(0, prev - 1));
};
```

### ajouterEnfant
```jsx
// Ajouter un nouvel enfant
const ajouterEnfant = (nouvelEnfant) => {
  const id = Math.max(...enfants.map(e => e.id)) + 1;
  setEnfants([...enfants, { id, ...nouvelEnfant }]);
  setShowAddChild(false);
};
```

### ajouterActivite
```jsx
// Ajouter une nouvelle activité
const ajouterActivite = (nouvelleActivite) => {
  const id = Math.max(...activites.map(a => a.id)) + 1;
  setActivites([...activites, { id, ...nouvelleActivite, statut: 'planifie' }]);
  setShowAddActivity(false);
};
```

### changerStatutActivite
```jsx
// Changer le statut d'une activité
const changerStatutActivite = (activiteId, nouveauStatut) => {
  setActivites(activites.map(activite => 
    activite.id === activiteId 
      ? { ...activite, statut: nouveauStatut }
      : activite
  ));
};
```

## Modèles de données

### Enfant
```js
{
  id: Number,           // Identifiant unique
  nom: String,          // Nom complet
  age: String,          // Âge (ex: "2 ans")
  statut: String,       // "present" ou "absent"
  arrivee: String,      // Heure d'arrivée (ex: "08:30")
  activite: String,     // Activité actuelle
  parent: String,       // Contact parent
  allergies: Array      // Liste des allergies
}
```

### Activité
```js
{
  id: Number,           // Identifiant unique
  heure: String,        // Heure de l'activité (ex: "09:00")
  activite: String,     // Nom de l'activité
  groupe: String,       // Groupe concerné
  responsable: String,  // Responsable de l'activité
  statut: String        // "planifie", "en_cours" ou "termine"
}
```

### Alerte
```js
{
  id: Number,           // Identifiant unique
  type: String,         // "medical", "parent" ou "personnel"
  enfant: String,       // Nom de l'enfant concerné (optionnel)
  message: String,      // Message de l'alerte
  heure: String,        // Heure de l'alerte
  priorite: String,     // "haute", "moyenne" ou "faible"
  traite: Boolean       // Indique si l'alerte a été traitée
}
```

### Repas
```js
{
  repas: String,        // Nom du repas
  heure: String,        // Plage horaire
  menu: String,         // Description du menu
  participants: Number, // Nombre de participants
  allergies: Number     // Nombre d'allergies à surveiller
}
```

## Styles

L'application utilise Tailwind CSS pour le styling. Les classes principales sont :

- Conteneurs : `bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 p-6`
- Boutons principaux : `bg-blue-600 text-white px-4 py-2 rounded-xl flex items-center hover:bg-blue-700`
- Boutons secondaires : `text-blue-600 hover:text-blue-700 text-sm font-medium bg-blue-50 px-4 py-2 rounded-xl`
- Badges de statut : `px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700`
- Titres : `text-2xl font-bold text-gray-900 flex items-center`
- Sous-titres : `text-xl font-bold text-gray-900 mb-6`

## Intégration future avec un backend

Pour intégrer l'application avec un backend, il faudra :

1. Créer un service API pour chaque entité (enfants, activités, alertes, etc.)
2. Remplacer les états locaux par des appels API
3. Implémenter l'authentification et la gestion des sessions
4. Ajouter la gestion des erreurs et des chargements

Exemple de service API pour les enfants :

```jsx
// services/enfantsService.js
import axios from 'axios';

const API_URL = 'https://api.creche-petitsanges.fr/api';

export const getEnfants = async () => {
  const response = await axios.get(`${API_URL}/enfants`);
  return response.data;
};

export const getEnfant = async (id) => {
  const response = await axios.get(`${API_URL}/enfants/${id}`);
  return response.data;
};

export const createEnfant = async (enfant) => {
  const response = await axios.post(`${API_URL}/enfants`, enfant);
  return response.data;
};

export const updateEnfant = async (id, enfant) => {
  const response = await axios.put(`${API_URL}/enfants/${id}`, enfant);
  return response.data;
};

export const deleteEnfant = async (id) => {
  const response = await axios.delete(`${API_URL}/enfants/${id}`);
  return response.data;
};

export const togglePresence = async (id) => {
  const response = await axios.patch(`${API_URL}/enfants/${id}/toggle-presence`);
  return response.data;
};
```

## Tests

Pour tester l'application, il est recommandé d'utiliser :

- Jest pour les tests unitaires
- React Testing Library pour les tests de composants
- Cypress pour les tests end-to-end

Exemple de test unitaire pour la fonction `togglePresence` :

```jsx
// __tests__/togglePresence.test.js
import { togglePresence } from '../src/utils/enfantsUtils';

describe('togglePresence', () => {
  it('should toggle presence status from present to absent', () => {
    const enfants = [
      { id: 1, nom: 'Test', statut: 'present' }
    ];
    const setEnfants = jest.fn();
    
    togglePresence(1, enfants, setEnfants);
    
    expect(setEnfants).toHaveBeenCalledWith([
      { id: 1, nom: 'Test', statut: 'absent' }
    ]);
  });
  
  it('should toggle presence status from absent to present', () => {
    const enfants = [
      { id: 1, nom: 'Test', statut: 'absent' }
    ];
    const setEnfants = jest.fn();
    
    togglePresence(1, enfants, setEnfants);
    
    expect(setEnfants).toHaveBeenCalledWith([
      { id: 1, nom: 'Test', statut: 'present' }
    ]);
  });
});
```

## Déploiement

L'application peut être déployée sur différentes plateformes :

### Build de production

```bash
pnpm run build
```

Cette commande génère les fichiers de production dans le dossier `dist`.

### Déploiement sur un serveur web

Copiez le contenu du dossier `dist` sur votre serveur web.

### Déploiement sur Netlify/Vercel

1. Connectez votre dépôt Git à Netlify ou Vercel
2. Configurez la commande de build : `pnpm run build`
3. Configurez le dossier de publication : `dist`

## Maintenance et évolution

### Ajout d'une nouvelle page

1. Créer un nouveau fichier dans le dossier `pages/`
2. Ajouter la page au menu de navigation dans `App.jsx`
3. Ajouter la logique de rendu dans la fonction `renderActivePage`

### Ajout d'une nouvelle fonctionnalité

1. Identifier les composants concernés
2. Ajouter les états et fonctions nécessaires
3. Mettre à jour les composants pour utiliser la nouvelle fonctionnalité
4. Tester la fonctionnalité

### Mise à jour des dépendances

```bash
pnpm update
```

## Bonnes pratiques

- Utiliser des composants fonctionnels avec Hooks
- Séparer la logique métier de la présentation
- Utiliser des noms de variables et fonctions explicites
- Commenter le code complexe
- Tester les fonctionnalités critiques
- Optimiser les performances (React.memo, useMemo, useCallback)
- Suivre les principes d'accessibilité web

