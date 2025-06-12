import React, { useState } from 'react';
import { Euro, FileText, CreditCard, TrendingUp, Plus } from 'lucide-react';
import FacturesList from '../components/facturation/FacturesList';
import CreateFacture from '../components/facturation/CreateFacture';
import RapportsComptables from '../components/facturation/RapportsComptables';

const Facturation = ({ context }) => {
  const [activeTab, setActiveTab] = useState('factures');
  const [showCreateFacture, setShowCreateFacture] = useState(false);
  const [factureToEdit, setFactureToEdit] = useState(null);

  // Données simulées pour la facturation
  const [services] = useState([
    { id: 1, nom: "Garde journalière", description: "Garde d'enfant pour une journée complète", prix: 45.00, type: "garde", unite: "jour", actif: true },
    { id: 2, nom: "Garde demi-journée", description: "Garde d'enfant pour une demi-journée", prix: 25.00, type: "garde", unite: "demi-jour", actif: true },
    { id: 3, nom: "Repas", description: "Repas complet (entrée, plat, dessert)", prix: 8.50, type: "repas", unite: "repas", actif: true },
    { id: 4, nom: "Goûter", description: "Collation de l'après-midi", prix: 3.00, type: "repas", unite: "gouter", actif: true },
    { id: 5, nom: "Activité spéciale", description: "Sortie ou activité exceptionnelle", prix: 15.00, type: "activite", unite: "activite", actif: true }
  ]);

  const [factures, setFactures] = useState([
    {
      id: 1,
      numero: "FAC-2024-001",
      enfantId: 1,
      enfantNom: "Emma Dubois",
      parentNom: "Mme Dubois",
      parentEmail: "dubois@email.com",
      dateCreation: "2024-01-15T00:00:00Z",
      dateEcheance: "2024-02-15T00:00:00Z",
      periode: {
        debut: "2024-01-01",
        fin: "2024-01-31"
      },
      lignes: [
        { serviceId: 1, serviceNom: "Garde journalière", quantite: 20, prixUnitaire: 45.00, total: 900.00 },
        { serviceId: 3, serviceNom: "Repas", quantite: 18, prixUnitaire: 8.50, total: 153.00 }
      ],
      sousTotal: 1053.00,
      tva: 0,
      total: 1053.00,
      statut: "payee",
      datePaiement: "2024-02-05T00:00:00Z",
      notes: ""
    },
    {
      id: 2,
      numero: "FAC-2024-002",
      enfantId: 2,
      enfantNom: "Lucas Martin",
      parentNom: "M. Martin",
      parentEmail: "martin@email.com",
      dateCreation: "2024-02-01T00:00:00Z",
      dateEcheance: "2024-03-01T00:00:00Z",
      periode: {
        debut: "2024-02-01",
        fin: "2024-02-29"
      },
      lignes: [
        { serviceId: 2, serviceNom: "Garde demi-journée", quantite: 15, prixUnitaire: 25.00, total: 375.00 },
        { serviceId: 3, serviceNom: "Repas", quantite: 12, prixUnitaire: 8.50, total: 102.00 }
      ],
      sousTotal: 477.00,
      tva: 0,
      total: 477.00,
      statut: "en_retard",
      datePaiement: null,
      notes: "Allergie aux arachides"
    },
    {
      id: 3,
      numero: "FAC-2024-003",
      enfantId: 3,
      enfantNom: "Chloé Bernard",
      parentNom: "Mme Bernard",
      parentEmail: "bernard@email.com",
      dateCreation: "2024-02-15T00:00:00Z",
      dateEcheance: "2024-03-15T00:00:00Z",
      periode: {
        debut: "2024-02-01",
        fin: "2024-02-29"
      },
      lignes: [
        { serviceId: 1, serviceNom: "Garde journalière", quantite: 22, prixUnitaire: 45.00, total: 990.00 },
        { serviceId: 3, serviceNom: "Repas", quantite: 20, prixUnitaire: 8.50, total: 170.00 },
        { serviceId: 5, serviceNom: "Activité spéciale", quantite: 2, prixUnitaire: 15.00, total: 30.00 }
      ],
      sousTotal: 1190.00,
      tva: 0,
      total: 1190.00,
      statut: "envoyee",
      datePaiement: null,
      notes: ""
    }
  ]);

  const [paiements] = useState([
    {
      id: 1,
      factureId: 1,
      montant: 1053.00,
      datePaiement: "2024-02-05T00:00:00Z",
      methodePaiement: "virement",
      reference: "VIR-20240205-001",
      notes: ""
    }
  ]);

  const handleNouvelleFacture = () => {
    setFactureToEdit(null);
    setShowCreateFacture(true);
  };

  const handleVoirFacture = (facture) => {
    // Ici on pourrait ouvrir un modal de détail de facture
    console.log('Voir facture:', facture);
  };

  const handleImprimerFacture = (facture) => {
    // Ici on pourrait générer un PDF
    console.log('Imprimer facture:', facture);
    alert(`Impression de la facture ${facture.numero} (fonctionnalité à implémenter)`);
  };

  const handleEmailFacture = (facture) => {
    // Ici on pourrait envoyer un email
    console.log('Envoyer facture par email:', facture);
    alert(`Envoi de la facture ${facture.numero} par email (fonctionnalité à implémenter)`);
  };

  const handleMarquerPayee = (facture) => {
    setFactures(prev => prev.map(f => 
      f.id === facture.id 
        ? { ...f, statut: 'payee', datePaiement: new Date().toISOString() }
        : f
    ));
  };

  const handleSaveFacture = (nouvelleFacture) => {
    if (factureToEdit) {
      // Modification
      setFactures(prev => prev.map(f => 
        f.id === factureToEdit.id 
          ? { ...nouvelleFacture, id: factureToEdit.id, numero: factureToEdit.numero }
          : f
      ));
    } else {
      // Création
      const id = Math.max(...factures.map(f => f.id)) + 1;
      const numero = `FAC-2024-${String(id).padStart(3, '0')}`;
      setFactures(prev => [...prev, { ...nouvelleFacture, id, numero }]);
    }
    setShowCreateFacture(false);
    setFactureToEdit(null);
  };

  const tabs = [
    { id: 'factures', label: 'Factures', icon: FileText },
    { id: 'paiements', label: 'Paiements', icon: CreditCard },
    { id: 'services', label: 'Services', icon: Euro },
    { id: 'rapports', label: 'Rapports', icon: TrendingUp }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'factures':
        return (
          <FacturesList
            factures={factures}
            onVoirFacture={handleVoirFacture}
            onImprimerFacture={handleImprimerFacture}
            onEmailFacture={handleEmailFacture}
            onMarquerPayee={handleMarquerPayee}
            onNouvelleFacture={handleNouvelleFacture}
          />
        );
      case 'paiements':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Paiements</h2>
              <button className="flex items-center space-x-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-xl transition-colors">
                <Plus className="w-5 h-5" />
                <span>Enregistrer un paiement</span>
              </button>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
              <p className="text-gray-600 dark:text-gray-400">
                Fonctionnalité de gestion des paiements en cours de développement.
              </p>
            </div>
          </div>
        );
      case 'services':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Services</h2>
              <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-colors">
                <Plus className="w-5 h-5" />
                <span>Nouveau service</span>
              </button>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {services.map(service => (
                <div key={service.id} className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{service.nom}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      service.actif 
                        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' 
                        : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                    }`}>
                      {service.actif ? 'Actif' : 'Inactif'}
                    </span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">{service.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                      {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(service.prix)}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">/ {service.unite}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'rapports':
        return (
          <RapportsComptables
            factures={factures}
            paiements={paiements}
            services={services}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Facturation</h1>
          <p className="text-gray-600 dark:text-gray-400">Gestion de la facturation et de la comptabilité</p>
        </div>
      </div>

      {/* Onglets */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Contenu de l'onglet */}
      <div className="animate-fadeIn">
        {renderTabContent()}
      </div>

      {/* Modal de création/édition de facture */}
      {showCreateFacture && (
        <CreateFacture
          enfants={context.enfants}
          services={services}
          onSave={handleSaveFacture}
          onCancel={() => {
            setShowCreateFacture(false);
            setFactureToEdit(null);
          }}
          factureToEdit={factureToEdit}
        />
      )}
    </div>
  );
};

export default Facturation;

