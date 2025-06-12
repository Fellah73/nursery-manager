import React from 'react';
import { Eye, Printer, Mail, CreditCard, AlertTriangle } from 'lucide-react';
import FactureStatusBadge from './FactureStatusBadge';

const FactureCard = ({ facture, onVoir, onImprimer, onEmail, onMarquerPayee }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('fr-FR');
  };

  const formatMontant = (montant) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR'
    }).format(montant);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Facture #{facture.numero}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {facture.enfantNom} • {formatDate(facture.periode.debut)} - {formatDate(facture.periode.fin)}
          </p>
        </div>
        <FactureStatusBadge statut={facture.statut} />
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600 dark:text-gray-400">Total:</span>
          <span className="text-lg font-bold text-gray-900 dark:text-gray-100">
            {formatMontant(facture.total)}
          </span>
        </div>
        
        {facture.statut === 'payee' && facture.datePaiement && (
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600 dark:text-gray-400">Payée le:</span>
            <span className="text-sm text-green-600 dark:text-green-400">
              {formatDate(facture.datePaiement)}
            </span>
          </div>
        )}
        
        {facture.statut !== 'payee' && (
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600 dark:text-gray-400">Échéance:</span>
            <span className={`text-sm ${
              facture.statut === 'en_retard' 
                ? 'text-red-600 dark:text-red-400' 
                : 'text-gray-900 dark:text-gray-100'
            }`}>
              {formatDate(facture.dateEcheance)}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onVoir(facture)}
          className="flex items-center space-x-1 px-3 py-1.5 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors text-sm"
        >
          <Eye className="w-4 h-4" />
          <span>Voir</span>
        </button>
        
        <button
          onClick={() => onImprimer(facture)}
          className="flex items-center space-x-1 px-3 py-1.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-sm"
        >
          <Printer className="w-4 h-4" />
          <span>Imprimer</span>
        </button>
        
        <button
          onClick={() => onEmail(facture)}
          className="flex items-center space-x-1 px-3 py-1.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-sm"
        >
          <Mail className="w-4 h-4" />
          <span>Email</span>
        </button>
        
        {facture.statut !== 'payee' && facture.statut !== 'annulee' && (
          <button
            onClick={() => onMarquerPayee(facture)}
            className="flex items-center space-x-1 px-3 py-1.5 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 rounded-lg hover:bg-green-200 dark:hover:bg-green-800 transition-colors text-sm"
          >
            <CreditCard className="w-4 h-4" />
            <span>Marquer payée</span>
          </button>
        )}
        
        {facture.statut === 'en_retard' && (
          <button
            className="flex items-center space-x-1 px-3 py-1.5 bg-orange-100 dark:bg-orange-900 text-orange-700 dark:text-orange-300 rounded-lg hover:bg-orange-200 dark:hover:bg-orange-800 transition-colors text-sm"
          >
            <AlertTriangle className="w-4 h-4" />
            <span>Relancer</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default FactureCard;

