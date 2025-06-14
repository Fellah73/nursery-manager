import { AlertTriangle, Baby, BookOpen, Users } from "lucide-react";

// Composants du tableau de bord
import StatCard from "@/components/dashboard/StatCard";

// Composants modaux
import { children, globalActivities, globalAlerts } from "@/data/staticData";

const Dashboard = ({ context }) => {
  const {} = context;

  const stats = {
    enfantsPresents: children.filter((e) => e.statut === "present").length,
    totalEnfants: children.length,
    personnelPresent: 8,
    totalPersonnel: 10,
    activitesJour: globalActivities.length,
    alertesActives: globalAlerts.filter((a) => !a.traite).length,
  };

  const statsCards = [
    {
      title: "Enfants présents",
      value: `${stats.enfantsPresents}/${stats.totalEnfants}`,
      subtitle: `${Math.round(
        (stats.enfantsPresents / stats.totalEnfants) * 100
      )}% de présence`,
      change: "+2 depuis hier",
      changeType: "positive",
      icon: Baby,
      color: "bg-pink-500",
    },
    {
      title: "Personnel présent",
      value: `${stats.personnelPresent}/${stats.totalPersonnel}`,
      subtitle: "Équipe complète",
      change: "2 en congé",
      changeType: "neutral",
      icon: Users,
      color: "bg-blue-500",
    },
    {
      title: "Activités du jour",
      value: stats.activitesJour.toString(),
      subtitle: "Planifiées",
      change: "Toutes prêtes",
      changeType: "positive",
      icon: BookOpen,
      color: "bg-green-500",
    },
    {
      title: "Alertes",
      value: stats.alertesActives.toString(),
      subtitle: "À traiter",
      change: "1 médical",
      changeType: "warning",
      icon: AlertTriangle,
      color: "bg-orange-500",
    },
  ];

  return (
    <>
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>
    </>
  );
};

export default Dashboard;
