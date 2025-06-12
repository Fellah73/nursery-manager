import React, { useState } from 'react';
import { Search, Filter, Plus, Calendar } from 'lucide-react';
import FactureCard from './FactureCard';

const FacturesList = ({ factures, onVoirFacture, onImprimerFacture, onEmailFacture, onMarquerPayee, onNouvelleFacture }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filtreStatut, setFiltreStatut] = useState('tous');
  const [filtrePeriode, setFiltrePeriode] = useState('tous');

  const filtrerFactures = () => {
    return factures.filter(facture => {
      const matchSearch = facture.numero.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         facture.enfantNom.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         facture.parentNom.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchStatut = filtreStatut === 'tous' || facture.statut === filtreStatut;
      
      // Filtre période (simplifié pour la démo)
      const matchPeriode = filtrePeriode === 'tous' || true; // À implémenter selon les besoins
      
      return matchSearch && matchStatut && matchPeriode;
    });
  };

  const facturesFiltrees = filtrerFactures();

  const getStatutStats = () => {
    const stats = {
      total: factures.length,
      brouillon: factures.filter(f => f.statut === 'brouillon').length,
      envoyee: factures.filter(f => f.statut === 'envoyee').length,
      payee: factures.filter(f => f.statut === 'payee').length,
      en_retard: factures.filter(f => f.statut === 'en_retard').length,
    };
    return stats;
  };

  const stats = getStatutStats();

  return (
    <div className="space-y-6">
      {/* Header avec bouton nouvelle facture */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Factures</h2>
          <p className="text-gray-600 dark:text-gray-400">
            {facturesFiltrees.length} facture{facturesFiltrees.length > 1 ? 's' : ''} trouvée{facturesFiltrees.length > 1 ? 's' : ''}
          </p>
        </div>
        <button
          onClick={onNouvelleFacture}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>Nouvelle facture</span>
        </button>
      </div>

      {/* Statistiques rapides */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700">
          <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stats.total}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Total</div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700">
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.payee}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Payées</div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700">
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{stats.envoyee}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Envoyées</div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700">
          <div className="text-2xl font-bold text-red-600 dark:text-red-400">{stats.en_retard}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">En retard</div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700">
          <div className="text-2xl font-bold text-gray-600 dark:text-gray-400">{stats.brouillon}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Brouillons</div>
        </div>
      </div>

      {/* Filtres et recherche */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Rechercher par numéro, enfant ou parent..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
            />
          </div>
          
          <select
            value={filtreStatut}
            onChange={(e) => setFiltreStatut(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
          >
            <option value="tous">Tous les statuts</option>
            <option value="brouillon">Brouillons</option>
            <option value="envoyee">Envoyées</option>
            <option value="payee">Payées</option>
            <option value="en_retard">En retard</option>
            <option value="annulee">Annulées</option>
          </select>
          
          <select
            value={filtrePeriode}
            onChange={(e) => setFiltrePeriode(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
          >
            <option value="tous">Toutes les périodes</option>
            <option value="ce_mois">Ce mois</option>
            <option value="mois_dernier">Mois dernier</option>
            <option value="trimestre">Ce trimestre</option>
            <option value="annee">Cette année</option>
          </select>
        </div>
      </div>

      {/* Liste des factures */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {facturesFiltrees.map(facture => (
          <FactureCard
            key={facture.id}
            facture={facture}
            onVoir={onVoirFacture}
            onImprimer={onImprimerFacture}
            onEmail={onEmailFacture}
            onMarquerPayee={onMarquerPayee}
          />
        ))}
      </div>

      {facturesFiltrees.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 dark:text-gray-500 text-lg mb-2">Aucune facture trouvée</div>
          <p className="text-gray-600 dark:text-gray-400">
            Essayez de modifier vos critères de recherche ou créez une nouvelle facture.
          </p>
        </div>
      )}
    </div>
  );
};

export default FacturesList;

