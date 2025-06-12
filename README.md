# Application de Gestion de Crèche "Les Petits Anges"

Cette application web React permet la gestion complète d'une crèche, incluant le suivi des enfants, des activités, des présences, des repas, du personnel et de la communication avec les parents.

## Structure de l'application

L'application est organisée en plusieurs pages principales :

1. **Tableau de bord** - Vue d'ensemble de l'activité de la crèche
2. **Enfants** - Gestion des enfants inscrits
3. **Présences** - Suivi des présences quotidiennes
4. **Activités** - Planification et suivi des activités
5. **Repas & Santé** - Gestion des repas et informations de santé
6. **Planning** - Planification des journées et du personnel
7. **Personnel** - Gestion de l'équipe
8. **Communication** - Communication avec les parents
9. **Rapports** - Génération de rapports et statistiques
10. **Paramètres** - Configuration de l'application

## Technologies utilisées

- React (avec Hooks)
- Tailwind CSS pour le styling
- Lucide React pour les icônes

## Installation

```bash
# Cloner le dépôt
git clone [URL_DU_REPO]

# Accéder au répertoire du projet
cd creche-app

# Installer les dépendances
pnpm install

# Lancer l'application en mode développement
pnpm run dev
```

## Structure des fichiers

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

## Fonctionnalités principales

### Tableau de bord
- Affichage des statistiques clés (enfants présents, personnel présent, activités, alertes)
- Liste des alertes importantes
- Liste des enfants présents avec possibilité de marquer les présences/absences
- Planning des activités du jour
- Informations sur les repas

### Gestion des enfants
- Liste complète des enfants
- Ajout de nouveaux enfants
- Gestion des présences
- Suivi des allergies

### Gestion des présences
- Marquage des présences/absences
- Vue par jour/semaine/mois
- Suivi des heures d'arrivée/départ

### Gestion des activités
- Planning des activités
- Ajout de nouvelles activités
- Suivi de l'état des activités (planifiée, en cours, terminée)

### Repas & Santé
- Menu du jour
- Planning des repas de la semaine
- Gestion des allergies

### Planning
- Vue calendrier des activités et événements
- Planning du personnel

### Gestion du personnel
- Liste des membres du personnel
- Informations détaillées sur chaque membre
- Suivi des présences du personnel

### Communication
- Messagerie avec les parents
- Gestion des annonces
- Journal de bord

### Rapports
- Génération de rapports personnalisés
- Visualisation graphique des données
- Export des rapports

### Paramètres
- Configuration générale de la crèche
- Gestion des utilisateurs
- Paramètres de sécurité
- Paramètres de notifications
- Personnalisation de l'apparence

## Données de démonstration

L'application inclut des données de démonstration pour illustrer son fonctionnement :
- 4 enfants avec leurs informations
- 4 activités planifiées
- 3 alertes importantes
- Informations sur les repas du jour

## Personnalisation

L'application peut être personnalisée en modifiant :
- Les couleurs et le thème dans `App.css`
- Les données initiales dans `App.jsx`
- La structure de navigation dans le composant `Sidebar.jsx`

## Développement futur

Fonctionnalités prévues pour les versions futures :
- Authentification et gestion des rôles
- Intégration avec une API backend
- Application mobile pour les parents
- Notifications push
- Génération de rapports PDF

