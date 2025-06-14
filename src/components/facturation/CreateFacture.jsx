import React, { useState } from "react";
import { X, Plus, Save, Trash2, Calendar } from "lucide-react";

const CreateFacture = ({
  enfants,
  services,
  onSave,
  onCancel,
  factureToEdit = null,
}) => {
  const [formData, setFormData] = useState({
    enfantId: factureToEdit?.enfantId || "",
    periode: {
      debut: factureToEdit?.periode.debut || "",
      fin: factureToEdit?.periode.fin || "",
    },
    lignes: factureToEdit?.lignes || [],
    notes: factureToEdit?.notes || "",
  });

  const [nouvelleLigne, setNouvelleLigne] = useState({
    serviceId: "",
    quantite: 1,
    prixUnitaire: 0,
  });

  const enfantSelectionne = enfants.find(
    (e) => e.id === parseInt(formData.enfantId)
  );

  const ajouterLigne = () => {
    if (!nouvelleLigne.serviceId) return;

    const service = services.find(
      (s) => s.id === parseInt(nouvelleLigne.serviceId)
    );
    if (!service) return;

    const ligne = {
      serviceId: service.id,
      serviceNom: service.nom,
      quantite: nouvelleLigne.quantite,
      prixUnitaire: nouvelleLigne.prixUnitaire || service.prix,
      total:
        nouvelleLigne.quantite * (nouvelleLigne.prixUnitaire || service.prix),
    };

    setFormData((prev) => ({
      ...prev,
      lignes: [...prev.lignes, ligne],
    }));

    setNouvelleLigne({
      serviceId: "",
      quantite: 1,
      prixUnitaire: 0,
    });
  };

  const supprimerLigne = (index) => {
    setFormData((prev) => ({
      ...prev,
      lignes: prev.lignes.filter((_, i) => i !== index),
    }));
  };

  const modifierLigne = (index, champ, valeur) => {
    setFormData((prev) => ({
      ...prev,
      lignes: prev.lignes.map((ligne, i) => {
        if (i === index) {
          const nouvelleLigne = { ...ligne, [champ]: valeur };
          if (champ === "quantite" || champ === "prixUnitaire") {
            nouvelleLigne.total =
              nouvelleLigne.quantite * nouvelleLigne.prixUnitaire;
          }
          return nouvelleLigne;
        }
        return ligne;
      }),
    }));
  };

  const calculerTotaux = () => {
    const sousTotal = formData.lignes.reduce(
      (sum, ligne) => sum + ligne.total,
      0
    );
    const tva = 0; // Pas de TVA pour les crèches généralement
    const total = sousTotal + tva;

    return { sousTotal, tva, total };
  };

  const { sousTotal, tva, total } = calculerTotaux();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.enfantId ||
      !formData.periode.debut ||
      !formData.periode.fin ||
      formData.lignes.length === 0
    ) {
      alert(
        "Veuillez remplir tous les champs obligatoires et ajouter au moins une ligne."
      );
      return;
    }

    const facture = {
      ...formData,
      enfantId: parseInt(formData.enfantId),
      enfantNom: enfantSelectionne?.nom || "",
      parentNom: `Parent de ${enfantSelectionne?.nom || ""}`,
      parentEmail: `parent.${enfantSelectionne?.nom
        .toLowerCase()
        .replace(" ", ".")}@email.com`,
      sousTotal,
      tva,
      total,
      statut: "brouillon",
      dateCreation: new Date().toISOString(),
      dateEcheance: new Date(
        Date.now() + 30 * 24 * 60 * 60 * 1000
      ).toISOString(), // 30 jours
    };

    onSave(facture);
  };

  const formatMontant = (montant) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "EUR",
    }).format(montant);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            {factureToEdit ? "Modifier la facture" : "Nouvelle facture"}
          </h2>
          <button
            onClick={onCancel}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Informations client */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Enfant *
              </label>
              <select
                value={formData.enfantId}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, enfantId: e.target.value }))
                }
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                required
              >
                <option value="">Sélectionner un enfant</option>
                {enfants.map((enfant) => (
                  <option key={enfant.id} value={enfant.id}>
                    {enfant.nom}
                  </option>
                ))}
              </select>
            </div>

            {enfantSelectionne && (
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-2">
                  Informations client
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Parent: Parent de {enfantSelectionne.nom}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Email: parent.
                  {enfantSelectionne.nom.toLowerCase().replace(" ", ".")}
                  @email.com
                </p>
              </div>
            )}
          </div>

          {/* Période */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Date de début *
              </label>
              <input
                type="date"
                value={formData.periode.debut}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    periode: { ...prev.periode, debut: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Date de fin *
              </label>
              <input
                type="date"
                value={formData.periode.fin}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    periode: { ...prev.periode, fin: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                required
              />
            </div>
          </div>

          {/* Lignes de facturation */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Lignes de facturation
            </h3>

            {/* Ajouter une ligne */}
            <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg mb-4">
              <div className="grid md:grid-cols-4 gap-4">
                <div>
                  <select
                    value={nouvelleLigne.serviceId}
                    onChange={(e) => {
                      const service = services.find(
                        (s) => s.id === parseInt(e.target.value)
                      );
                      setNouvelleLigne((prev) => ({
                        ...prev,
                        serviceId: e.target.value,
                        prixUnitaire: service ? service.prix : 0,
                      }));
                    }}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                  >
                    <option value="">Sélectionner un service</option>
                    {services
                      .filter((s) => s.actif)
                      .map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.nom} - {formatMontant(service.prix)}
                        </option>
                      ))}
                  </select>
                </div>
                <div>
                  <input
                    type="number"
                    min="1"
                    value={nouvelleLigne.quantite}
                    onChange={(e) =>
                      setNouvelleLigne((prev) => ({
                        ...prev,
                        quantite: parseInt(e.target.value) || 1,
                      }))
                    }
                    placeholder="Quantité"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                  />
                </div>
                <div>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={nouvelleLigne.prixUnitaire}
                    onChange={(e) =>
                      setNouvelleLigne((prev) => ({
                        ...prev,
                        prixUnitaire: parseFloat(e.target.value) || 0,
                      }))
                    }
                    placeholder="Prix unitaire"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                  />
                </div>
                <div>
                  <button
                    type="button"
                    onClick={ajouterLigne}
                    className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Ajouter</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Liste des lignes */}
            {formData.lignes.length > 0 && (
              <div className="border border-gray-200 dark:border-gray-600 rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-700">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-300">
                        Service
                      </th>
                      <th className="px-4 py-3 text-center text-sm font-medium text-gray-700 dark:text-gray-300">
                        Qté
                      </th>
                      <th className="px-4 py-3 text-right text-sm font-medium text-gray-700 dark:text-gray-300">
                        Prix unit.
                      </th>
                      <th className="px-4 py-3 text-right text-sm font-medium text-gray-700 dark:text-gray-300">
                        Total
                      </th>
                      <th className="px-4 py-3 text-center text-sm font-medium text-gray-700 dark:text-gray-300">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-600">
                    {formData.lignes.map((ligne, index) => (
                      <tr key={index}>
                        <td className="px-4 py-3 text-sm text-gray-900 dark:text-gray-100">
                          {ligne.serviceNom}
                        </td>
                        <td className="px-4 py-3 text-center">
                          <input
                            type="number"
                            min="1"
                            value={ligne.quantite}
                            onChange={(e) =>
                              modifierLigne(
                                index,
                                "quantite",
                                parseInt(e.target.value) || 1
                              )
                            }
                            className="w-16 px-2 py-1 text-center border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                          />
                        </td>
                        <td className="px-4 py-3 text-right">
                          <input
                            type="number"
                            step="0.01"
                            min="0"
                            value={ligne.prixUnitaire}
                            onChange={(e) =>
                              modifierLigne(
                                index,
                                "prixUnitaire",
                                parseFloat(e.target.value) || 0
                              )
                            }
                            className="w-20 px-2 py-1 text-right border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                          />
                        </td>
                        <td className="px-4 py-3 text-right text-sm font-medium text-gray-900 dark:text-gray-100">
                          {formatMontant(ligne.total)}
                        </td>
                        <td className="px-4 py-3 text-center">
                          <button
                            type="button"
                            onClick={() => supprimerLigne(index)}
                            className="p-1 text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-gray-50 dark:bg-gray-700">
                    <tr>
                      <td
                        colSpan="3"
                        className="px-4 py-3 text-right text-sm font-medium text-gray-700 dark:text-gray-300"
                      >
                        Sous-total:
                      </td>
                      <td className="px-4 py-3 text-right text-sm font-bold text-gray-900 dark:text-gray-100">
                        {formatMontant(sousTotal)}
                      </td>
                      <td></td>
                    </tr>
                    <tr>
                      <td
                        colSpan="3"
                        className="px-4 py-3 text-right text-sm font-medium text-gray-700 dark:text-gray-300"
                      >
                        TVA:
                      </td>
                      <td className="px-4 py-3 text-right text-sm font-bold text-gray-900 dark:text-gray-100">
                        {formatMontant(tva)}
                      </td>
                      <td></td>
                    </tr>
                    <tr>
                      <td
                        colSpan="3"
                        className="px-4 py-3 text-right text-lg font-bold text-gray-900 dark:text-gray-100"
                      >
                        Total:
                      </td>
                      <td className="px-4 py-3 text-right text-lg font-bold text-blue-600 dark:text-blue-400">
                        {formatMontant(total)}
                      </td>
                      <td></td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            )}
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Notes (optionnel)
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, notes: e.target.value }))
              }
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              placeholder="Notes additionnelles..."
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200 dark:border-gray-700">
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="flex items-center space-x-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              <Save className="w-4 h-4" />
              <span>{factureToEdit ? "Modifier" : "Créer"} la facture</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateFacture;
