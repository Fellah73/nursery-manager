import React, { useState } from "react";
import {
  Euro,
  TrendingUp,
  AlertTriangle,
  Calendar,
  FileText,
  Users,
} from "lucide-react";

const RapportsComptables = ({ factures, paiements, services }) => {
  const [periodeSelectionnee, setPeriodeSelectionnee] = useState("ce_mois");

  // Calculs des statistiques
  const calculerStatistiques = () => {
    const maintenant = new Date();
    const debutMois = new Date(
      maintenant.getFullYear(),
      maintenant.getMonth(),
      1
    );
    const finMois = new Date(
      maintenant.getFullYear(),
      maintenant.getMonth() + 1,
      0
    );

    // Filtrer les factures selon la période
    let facturesFiltrees = factures;
    switch (periodeSelectionnee) {
      case "ce_mois":
        facturesFiltrees = factures.filter((f) => {
          const dateCreation = new Date(f.dateCreation);
          return dateCreation >= debutMois && dateCreation <= finMois;
        });
        break;
      case "mois_dernier":
        const debutMoisDernier = new Date(
          maintenant.getFullYear(),
          maintenant.getMonth() - 1,
          1
        );
        const finMoisDernier = new Date(
          maintenant.getFullYear(),
          maintenant.getMonth(),
          0
        );
        facturesFiltrees = factures.filter((f) => {
          const dateCreation = new Date(f.dateCreation);
          return (
            dateCreation >= debutMoisDernier && dateCreation <= finMoisDernier
          );
        });
        break;
      case "trimestre":
        const debutTrimestre = new Date(
          maintenant.getFullYear(),
          Math.floor(maintenant.getMonth() / 3) * 3,
          1
        );
        facturesFiltrees = factures.filter((f) => {
          const dateCreation = new Date(f.dateCreation);
          return dateCreation >= debutTrimestre;
        });
        break;
      case "annee":
        const debutAnnee = new Date(maintenant.getFullYear(), 0, 1);
        facturesFiltrees = factures.filter((f) => {
          const dateCreation = new Date(f.dateCreation);
          return dateCreation >= debutAnnee;
        });
        break;
    }

    const chiffreAffaires = facturesFiltrees
      .filter((f) => f.statut === "payee")
      .reduce((sum, f) => sum + f.total, 0);

    const facturesImpayees = factures.filter(
      (f) => f.statut === "envoyee" || f.statut === "en_retard"
    );
    const montantImpaye = facturesImpayees.reduce((sum, f) => sum + f.total, 0);

    const facturesEnRetard = factures.filter((f) => f.statut === "en_retard");

    const tauxPaiement =
      factures.length > 0
        ? (factures.filter((f) => f.statut === "payee").length /
            factures.length) *
          100
        : 0;

    // Revenus par service
    const revenusParService = services
      .map((service) => {
        const revenus = facturesFiltrees
          .filter((f) => f.statut === "payee")
          .reduce((sum, facture) => {
            const lignesService = facture.lignes.filter(
              (l) => l.serviceId === service.id
            );
            return (
              sum +
              lignesService.reduce(
                (ligneSum, ligne) => ligneSum + ligne.total,
                0
              )
            );
          }, 0);

        return {
          service: service.nom,
          revenus,
        };
      })
      .sort((a, b) => b.revenus - a.revenus);

    return {
      chiffreAffaires,
      facturesImpayees: facturesImpayees.length,
      montantImpaye,
      facturesEnRetard: facturesEnRetard.length,
      tauxPaiement,
      revenusParService,
    };
  };

  const stats = calculerStatistiques();

  const formatMontant = (montant) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "EUR",
    }).format(montant);
  };

  const formatPourcentage = (pourcentage) => {
    return `${pourcentage.toFixed(1)}%`;
  };

  const getPeriodeLabel = (periode) => {
    switch (periode) {
      case "ce_mois":
        return "Ce mois";
      case "mois_dernier":
        return "Mois dernier";
      case "trimestre":
        return "Ce trimestre";
      case "annee":
        return "Cette année";
      default:
        return "Période sélectionnée";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Rapports comptables
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Analyse financière pour{" "}
            {getPeriodeLabel(periodeSelectionnee).toLowerCase()}
          </p>
        </div>
        <select
          value={periodeSelectionnee}
          onChange={(e) => setPeriodeSelectionnee(e.target.value)}
          className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
        >
          <option value="ce_mois">Ce mois</option>
          <option value="mois_dernier">Mois dernier</option>
          <option value="trimestre">Ce trimestre</option>
          <option value="annee">Cette année</option>
        </select>
      </div>

      {/* Cartes de statistiques principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Chiffre d'affaires
              </p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                {formatMontant(stats.chiffreAffaires)}
              </p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900 rounded-full">
              <Euro className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Factures impayées
              </p>
              <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                {stats.facturesImpayees}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {formatMontant(stats.montantImpaye)}
              </p>
            </div>
            <div className="p-3 bg-orange-100 dark:bg-orange-900 rounded-full">
              <FileText className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Taux de paiement
              </p>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {formatPourcentage(stats.tauxPaiement)}
              </p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-full">
              <TrendingUp className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Retards
              </p>
              <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                {stats.facturesEnRetard}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                factures
              </p>
            </div>
            <div className="p-3 bg-red-100 dark:bg-red-900 rounded-full">
              <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Graphique simulé du chiffre d'affaires */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Évolution du chiffre d'affaires
        </h3>
        <div className="h-64 flex items-end justify-between space-x-2">
          {/* Simulation d'un graphique en barres */}
          {[65, 78, 82, 71, 89, 95, 88, 92, 76, 84, 91, 87].map(
            (hauteur, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div
                  className="w-full bg-blue-500 dark:bg-blue-400 rounded-t"
                  style={{ height: `${hauteur}%` }}
                ></div>
                <span className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                  {index + 1}
                </span>
              </div>
            )
          )}
        </div>
        <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400 mt-4">
          <span>Jan</span>
          <span>Déc</span>
        </div>
      </div>

      {/* Top services */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Top 5 des services les plus rentables
        </h3>
        <div className="space-y-4">
          {stats.revenusParService.slice(0, 5).map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                  <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
                    {index + 1}
                  </span>
                </div>
                <span className="font-medium text-gray-900 dark:text-gray-100">
                  {item.service}
                </span>
              </div>
              <span className="font-bold text-green-600 dark:text-green-400">
                {formatMontant(item.revenus)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Factures en retard */}
      {stats.facturesEnRetard > 0 && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-6 rounded-xl">
          <div className="flex items-center space-x-3 mb-4">
            <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400" />
            <h3 className="text-lg font-semibold text-red-900 dark:text-red-100">
              Factures en retard de paiement
            </h3>
          </div>
          <p className="text-red-700 dark:text-red-300 mb-4">
            {stats.facturesEnRetard} facture
            {stats.facturesEnRetard > 1 ? "s" : ""} en retard nécessite
            {stats.facturesEnRetard > 1 ? "nt" : ""} votre attention.
          </p>
          <button className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors">
            Voir les factures en retard
          </button>
        </div>
      )}

      {/* Actions rapides */}
      <div className="grid md:grid-cols-3 gap-4">
        <button className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors">
          <Calendar className="w-8 h-8 text-blue-600 dark:text-blue-400 mb-2" />
          <h4 className="font-semibold text-blue-900 dark:text-blue-100">
            Rapport mensuel
          </h4>
          <p className="text-sm text-blue-700 dark:text-blue-300">
            Générer le rapport du mois
          </p>
        </button>

        <button className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors">
          <FileText className="w-8 h-8 text-green-600 dark:text-green-400 mb-2" />
          <h4 className="font-semibold text-green-900 dark:text-green-100">
            Export comptable
          </h4>
          <p className="text-sm text-green-700 dark:text-green-300">
            Exporter pour logiciel comptable
          </p>
        </button>

        <button className="p-4 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-xl hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors">
          <Users className="w-8 h-8 text-purple-600 dark:text-purple-400 mb-2" />
          <h4 className="font-semibold text-purple-900 dark:text-purple-100">
            Analyse clients
          </h4>
          <p className="text-sm text-purple-700 dark:text-purple-300">
            Analyser les habitudes de paiement
          </p>
        </button>
      </div>
    </div>
  );
};

export default RapportsComptables;
