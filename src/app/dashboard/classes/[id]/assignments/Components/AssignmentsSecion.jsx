import { AnimatePresence, motion } from "framer-motion";
import {
    ArrowRight,
    BarChart3,
    Download,
    Filter,
    History,
    Plus,
    Search,
    Settings,
    Users,
    X
} from "lucide-react";
import { useState } from "react";

const ClassAssignmentsPage = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchAvailable, setSearchAvailable] = useState("");
  const [selectedChildren, setSelectedChildren] = useState([]);
  const [activeTab, setActiveTab] = useState("history");
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [transferChild, setTransferChild] = useState(null);
  const [deleteChild, setDeleteChild] = useState(null);

  // Données simulées pour la classe
  const classInfo = {
    id: 1,
    name: "Classe des Petits Lions",
    category: "PETIT",
    ageRange: "2-4 ans",
    teacher: {
      name: "Marie Dubois",
      photo:
        "https://images.unsplash.com/photo-1494790108755-2616b9dc3d56?w=150&h=150&fit=crop&crop=face",
    },
    capacity: 20,
    currentCount: 12,
    period: "2024-2025",
  };

  // Enfants actuellement dans la classe
  const [assignedChildren, setAssignedChildren] = useState([
    {
      id: 1,
      name: "Emma Martin",
      age: 3,
      photo:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
      dateJoined: "2024-01-15",
      status: "Actif",
    },
    {
      id: 2,
      name: "Lucas Petit",
      age: 4,
      photo:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      dateJoined: "2024-02-01",
      status: "Actif",
    },
    {
      id: 3,
      name: "Sophie Bernard",
      age: 3,
      photo:
        "https://images.unsplash.com/photo-1554151228-14d9def656e4?w=150&h=150&fit=crop&crop=face",
      dateJoined: "2024-01-20",
      status: "Actif",
    },
  ]);

  // Enfants disponibles pour assignement
  const [availableChildren] = useState([
    {
      id: 4,
      name: "Thomas Moreau",
      age: 3,
      photo:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      currentClass: null,
      status: "Non assigné",
    },
    {
      id: 5,
      name: "Léa Rousseau",
      age: 4,
      photo:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      currentClass: "Classe des Oursons",
      status: "Dans autre classe",
    },
    {
      id: 6,
      name: "Hugo Lambert",
      age: 2,
      photo:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
      currentClass: null,
      status: "Non assigné",
    },
  ]);

  const categoryColors = {
    BEBE: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
    PETIT: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    MOYEN: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    GRAND:
      "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
  };

  const filteredAssignedChildren = assignedChildren.filter((child) =>
    child.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredAvailableChildren = availableChildren.filter((child) =>
    child.name.toLowerCase().includes(searchAvailable.toLowerCase())
  );

  const handleAddChild = (child) => {
    if (assignedChildren.length >= classInfo.capacity) {
      alert("Capacité maximale atteinte!");
      return;
    }

    const newChild = {
      ...child,
      dateJoined: new Date().toISOString().split("T")[0],
      status: "Actif",
    };

    setAssignedChildren([...assignedChildren, newChild]);
  };

  const handleTransferChild = (child) => {
    setTransferChild(child);
    setShowTransferModal(true);
  };

  const handleDeleteChild = (child) => {
    setDeleteChild(child);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    setAssignedChildren(
      assignedChildren.filter((child) => child.id !== deleteChild.id)
    );
    setShowDeleteModal(false);
    setDeleteChild(null);
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode ? "dark bg-gray-900" : "bg-pink-50"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Titre principal */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Gestion des enfants - {classInfo.name}
          </h1>
        </div>

        {/* Informations de la classe */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700"
        >
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-center">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl flex items-center justify-center">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                    {classInfo.name}
                  </h2>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                      categoryColors[classInfo.category]
                    }`}
                  >
                    {classInfo.category}
                  </span>
                </div>
              </div>
            </div>

            <div className="text-center">
              <div className="text-sm text-gray-500 dark:text-gray-400">
                Tranche d'âge
              </div>
              <div className="font-semibold text-gray-900 dark:text-white">
                {classInfo.ageRange}
              </div>
            </div>

            <div className="text-center">
              <div className="text-sm text-gray-500 dark:text-gray-400">
                Enseignant
              </div>
              <div className="flex items-center justify-center space-x-2">
                <img
                  src={classInfo.teacher.photo}
                  alt={classInfo.teacher.name}
                  className="w-8 h-8 rounded-full"
                />
                <span className="font-semibold text-gray-900 dark:text-white text-sm">
                  {classInfo.teacher.name}
                </span>
              </div>
            </div>

            <div className="text-center">
              <div className="text-sm text-gray-500 dark:text-gray-400">
                Capacité
              </div>
              <div className="font-semibold text-gray-900 dark:text-white">
                {assignedChildren.length}/{classInfo.capacity}
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-2">
                <div
                  className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full transition-all duration-300"
                  style={{
                    width: `${
                      (assignedChildren.length / classInfo.capacity) * 100
                    }%`,
                  }}
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Layout principal en 2 colonnes */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Colonne gauche - Enfants dans la classe */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700"
            >
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Enfants dans cette classe ({assignedChildren.length}/
                    {classInfo.capacity})
                  </h3>
                  <div className="flex space-x-2">
                    <button className="p-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                      <Download className="w-5 h-5" />
                    </button>
                    <button className="p-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                      <Settings className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Barre de recherche */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Rechercher un enfant..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="p-6">
                {filteredAssignedChildren.length === 0 ? (
                  <div className="text-center py-12">
                    <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500 dark:text-gray-400">
                      {searchTerm
                        ? "Aucun enfant trouvé"
                        : "Aucun enfant assigné à cette classe"}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredAssignedChildren.map((child) => (
                      <motion.div
                        key={child.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                      >
                        <img
                          src={child.photo}
                          alt={child.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900 dark:text-white">
                            {child.name}
                          </h4>
                          <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                            <span>{child.age} ans</span>
                            <span>•</span>
                            <span>Depuis le {child.dateJoined}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="px-2 py-1 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 rounded-full text-xs">
                            {child.status}
                          </span>
                          <button
                            onClick={() => handleTransferChild(child)}
                            className="p-2 text-blue-500 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900 rounded-lg transition-colors"
                          >
                            <ArrowRight className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteChild(child)}
                            className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900 rounded-lg transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          {/* Colonne droite - Ajouter des enfants */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700"
            >
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Ajouter des enfants
                </h3>

                {/* Barre de recherche pour enfants disponibles */}
                <div className="relative mb-4">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Rechercher un enfant disponible..."
                    value={searchAvailable}
                    onChange={(e) => setSearchAvailable(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                {/* Filtres */}
                <div className="flex space-x-2">
                  <button className="flex items-center space-x-1 px-3 py-1 text-sm bg-gray-100 dark:bg-gray-700 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                    <Filter className="w-4 h-4" />
                    <span>Âge compatible</span>
                  </button>
                  <button className="flex items-center space-x-1 px-3 py-1 text-sm bg-gray-100 dark:bg-gray-700 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                    <span>Non assigné</span>
                  </button>
                </div>
              </div>

              <div className="p-6">
                {filteredAvailableChildren.length === 0 ? (
                  <div className="text-center py-8">
                    <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500 dark:text-gray-400 text-sm">
                      Aucun enfant disponible
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {filteredAvailableChildren.map((child) => (
                      <motion.div
                        key={child.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                      >
                        <img
                          src={child.photo}
                          alt={child.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div className="flex-1">
                          <h5 className="font-medium text-gray-900 dark:text-white text-sm">
                            {child.name}
                          </h5>
                          <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-gray-400">
                            <span>{child.age} ans</span>
                            {child.currentClass && (
                              <>
                                <span>•</span>
                                <span className="px-2 py-0.5 bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 rounded">
                                  {child.currentClass}
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                        <button
                          onClick={() => handleAddChild(child)}
                          disabled={
                            assignedChildren.length >= classInfo.capacity
                          }
                          className="p-2 text-green-500 hover:text-green-700 hover:bg-green-50 dark:hover:bg-green-900 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Section onglets */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700"
        >
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="flex space-x-8 px-6">
              {[
                { id: "history", label: "Historique", icon: History },
                { id: "stats", label: "Statistiques", icon: BarChart3 },
                { id: "actions", label: "Actions en masse", icon: Settings },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? "border-blue-500 text-blue-600 dark:text-blue-400"
                      : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === "history" && (
              <div className="text-center py-12">
                <History className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400">
                  L'historique des assignements sera affiché ici
                </p>
              </div>
            )}
            {activeTab === "stats" && (
              <div className="text-center py-12">
                <BarChart3 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400">
                  Les statistiques de la classe seront affichées ici
                </p>
              </div>
            )}
            {activeTab === "actions" && (
              <div className="text-center py-12">
                <Settings className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400">
                  Les actions en masse seront disponibles ici
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Modal de transfert */}
      <AnimatePresence>
        {showTransferModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 w-full max-w-md"
            >
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Transférer {transferChild?.name}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Sélectionnez la nouvelle classe pour cet enfant.
              </p>
              <div className="flex space-x-4">
                <button
                  onClick={() => setShowTransferModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  Annuler
                </button>
                <button
                  onClick={() => {
                    setShowTransferModal(false);
                    setTransferChild(null);
                  }}
                  className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  Confirmer
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal de suppression */}
      <AnimatePresence>
        {showDeleteModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 w-full max-w-md"
            >
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Retirer {deleteChild?.name}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Êtes-vous sûr de vouloir retirer cet enfant de la classe ? Cette
                action peut être annulée.
              </p>
              <div className="flex space-x-4">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  Annuler
                </button>
                <button
                  onClick={confirmDelete}
                  className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                >
                  Confirmer
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ClassAssignmentsPage;
