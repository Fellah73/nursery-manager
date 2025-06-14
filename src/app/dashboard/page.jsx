"use client";

import { useState } from "react";

// Pages
import { children, globalActivities, globalAlerts } from "@/data/staticData";
import Activites from "../pages/Activities";
import Communication from "../pages/Communication";
import Dashboard from "../pages/Dashboard";
import Enfants from "../pages/Enfants";
import Facturation from "../pages/Facturation";
import Parametres from "../pages/Parametres";
import Personnel from "../pages/Personnel";
import Planning from "../pages/Planning";
import Presence from "../pages/Presence";
import Rapports from "../pages/Rapport";
import Repas from "../pages/Repas";

function App() {
  const [activeTab, setActiveTab] = useState("enfants");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentTime, setCurrentTime] = useState(new Date());
  const [notifications, setNotifications] = useState(3);
  const [showAddChild, setShowAddChild] = useState(false);
  const [showAddActivity, setShowAddActivity] = useState(false);

  // États pour les données
  const [enfants, setEnfants] = useState(children);

  const [activites, setActivites] = useState(globalActivities);

  const [alertes, setAlertes] = useState(globalAlerts);

  // Calcul des statistiques
  const stats = {
    enfantsPresents: enfants.filter((e) => e.statut === "present").length,
    totalEnfants: enfants.length,
    personnelPresent: 8,
    totalPersonnel: 10,
    activitesJour: activites.length,
    alertesActives: alertes.filter((a) => !a.traite).length,
  };

  // Fonctions opérationnelles
  const togglePresence = (enfantId) => {
    setEnfants(
      enfants.map((enfant) =>
        enfant.id === enfantId
          ? {
              ...enfant,
              statut: enfant.statut === "present" ? "absent" : "present",
            }
          : enfant
      )
    );
  };

  const marquerAlerteTraitee = (alerteId) => {
    setAlertes(
      alertes.map((alerte) =>
        alerte.id === alerteId ? { ...alerte, traite: true } : alerte
      )
    );
    setNotifications((prev) => Math.max(0, prev - 1));
  };

  const ajouterEnfant = (nouvelEnfant) => {
    const id = Math.max(...enfants.map((e) => e.id)) + 1;
    setEnfants([...enfants, { id, ...nouvelEnfant }]);
    setShowAddChild(false);
  };

  const ajouterActivite = (nouvelleActivite) => {
    const id = Math.max(...activites.map((a) => a.id)) + 1;
    setActivites([
      ...activites,
      { id, ...nouvelleActivite, statut: "planifie" },
    ]);
    setShowAddActivity(false);
  };

  const changerStatutActivite = (activiteId, nouveauStatut) => {
    setActivites(
      activites.map((activite) =>
        activite.id === activiteId
          ? { ...activite, statut: nouveauStatut }
          : activite
      )
    );
  };

  const enfantsFiltres = enfants.filter((enfant) =>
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
    currentTime,
  };

  // Rendu de la page active

  // const renderActivePage = () => {
  //   switch (activeTab) {
  //     case "dashboard":
  //       return <Dashboard context={appContext} />;
  //     case "enfants":
  //       return <Enfants context={appContext} />;
  //     case "presence":
  //       return <Presence context={appContext} />;
  //     case "activites":
  //       return <Activites context={appContext} />;
  //     case "repas":
  //       return <Repas context={appContext} />;
  //     case "planning":
  //       return <Planning context={appContext} />;
  //     case "personnel":
  //       return <Personnel context={appContext} />;
  //     case "parents":
  //       return <Communication context={appContext} />;
  //     case "facturation":
  //       return <Facturation context={appContext} />;
  //     case "rapports":
  //       return <Rapports context={appContext} />;
  //     case "parametres":
  //       return <Parametres context={appContext} />;
  //     default:
  //       return <Dashboard context={appContext} />;
  //   }
  // };

  return <Enfants context={appContext} />;
}

export default App;
