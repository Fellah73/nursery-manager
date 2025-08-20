import { useUser } from "@/contexts/UserContext";
import { ArrowRight, Download, Plus, Search, Users, X } from "lucide-react";
import { useEffect, useState } from "react";
import { CgBoy } from "react-icons/cg";

const ChildrenAssignmentsSection = ({
  classRoomInfo,
  currentColors,
  searchTerm,
  setSearchTerm,
  theme,
  setIsUpdated,
}) => {
  const [assignedChildren, setAssignedChildren] = useState([]);
  const [searchAvailable, setSearchAvailable] = useState("");
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [transferChild, setTransferChild] = useState(null);
  const [deleteChild, setDeleteChild] = useState(null);
  const [availableChildren, setAvailableChildren] = useState([]);

  const { user: currentUser } = useUser();
  useEffect(() => {
    if (!classRoomInfo || !currentUser) return;
    const fetchAssignedChildren = async () => {
      try {
        const response = await fetch(
          `http://localhost:3001/assignments/classes/${classRoomInfo.id}?admin_id=${currentUser.id}`
        );
        if (!response.ok) {
          throw new Error("Failed to fetch assigned children");
        }
        const data = await response.json();
        if (data.success) {
          setAssignedChildren(data.assignments);
        } else {
          console.error("Error fetching assigned children:", data.message);
        }
      } catch (error) {
        console.error("Error fetching assigned children:", error);
      }
    };
    fetchAssignedChildren();
  }, [classRoomInfo, currentUser]);

  useEffect(() => {
    if (!classRoomInfo || !currentUser) return;
    const fetchNotAssignedChildren = async () => {
      try {
        const response = await fetch(
          `http://localhost:3001/assignments/children/not-assigned?admin_id=${currentUser.id}&category=${classRoomInfo.category}`
        );
        if (!response.ok) {
          throw new Error("Failed to fetch not assigned children");
        }
        const data = await response.json();
        if (data.success) {
          setAvailableChildren(data.children);
        } else {
          console.error("Error fetching not assigned children:", data.message);
        }
      } catch (error) {
        console.error("Error fetching not assigned children:", error);
      }
    };
    fetchNotAssignedChildren();
  }, [classRoomInfo, currentUser]);

  const handleAddAssignment = async (child) => {
    if (assignedChildren.length >= classRoomInfo.capacity) {
      alert("Capacité maximale atteinte!");
      return;
    }

    const response = await fetch(
      `http://localhost:3001/assignments?admin_id=${currentUser.id}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          classroomId: classRoomInfo.id,
          childId: child.id,
        }),
      }
    );

    if (!response.ok) {
      alert("Erreur lors de l'ajout de l'enfant.");
      return;
    }

    const data = await response.json();
    if (data.success) {
      const newChild = {
        child: {
          ...child,
        },
      };

      setAssignedChildren([...assignedChildren, newChild]);
      setAvailableChildren(availableChildren.filter((c) => c.id !== child.id));
      setIsUpdated(true);
    } else {
      alert("Erreur lors de l'ajout de l'enfant.");
    }
  };
  const handleAddChild = async (child) => {
    if (assignedChildren.length >= classRoomInfo.capacity) {
      alert("Capacité maximale atteinte!");
      return;
    }
    await handleAddAssignment(child);
  };

  const handleDeleteChild = (child) => {
    setDeleteChild(child);
    setShowDeleteModal(true);
  };

  const handleTransferChild = (child) => {
    setTransferChild(child);
    setShowTransferModal(true);
  };

  const confirmDelete = () => {
    setAssignedChildren(
      assignedChildren.filter((child) => child.id !== deleteChild.id)
    );
    setShowDeleteModal(false);
    setDeleteChild(null);
  };

  const getAge = (birthDate) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birth.getDate())
    ) {
      age--;
    }
    return age;
  };

  return (
    <>
      {/* Layout principal en 2 colonnes */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-8">
        {/* Colonne gauche - Enfants dans la classe */}
        <div className="lg:col-span-3">
          <div
            className={`${currentColors.card} ${currentColors.border} border rounded-2xl shadow-lg`}
          >
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h3
                  className={`text-xl font-semibold ${currentColors.text.primary} tracking-wider`}
                >
                  Enfants dans cette classe ({classRoomInfo._count.assignments}/
                  {classRoomInfo.capacity})
                </h3>
                <div className="flex space-x-2">
                  <button
                    className={`p-2 rounded-lg ${currentColors.button.secondary} transition-all duration-200 hover:scale-105`}
                  >
                    <Download className="w-5 h-5" />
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
                  className={`w-full pl-10 pr-4 py-3 rounded-xl ${currentColors.input} border focus:ring-2 focus:ring-opacity-50 transition-all duration-200`}
                />
              </div>
            </div>

            <div className="p-6">
              {assignedChildren && assignedChildren.length === 0 ? (
                <div className="text-center py-12">
                  <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className={`${currentColors.text.secondary} text-lg`}>
                    {searchTerm
                      ? "Aucun enfant trouvé"
                      : "Aucun enfant assigné à cette classe"}
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead
                      className={`text-base tracking-wider ${
                        theme === "dark" ? "bg-gray-700/50" : "bg-gray-50/50"
                      } border-b ${
                        theme === "dark" ? "border-gray-600" : "border-pink-300"
                      }`}
                    >
                      <tr>
                        <th
                          className={`px-6 py-4 text-left font-semibold ${currentColors.text.primary}`}
                        >
                          Enfant
                        </th>
                        <th
                          className={`px-6 py-4 text-left font-semibold ${currentColors.text.primary}`}
                        >
                          Informations
                        </th>
                        <th
                          className={`px-6 py-4 text-right font-semibold ${currentColors.text.primary}`}
                        >
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody
                      className={`divide-y ${
                        theme === "dark" ? "divide-gray-600" : "divide-pink-200"
                      }`}
                    >
                      {assignedChildren &&
                        assignedChildren.length > 0 &&
                        assignedChildren.map((child, index) => (
                          <tr
                            key={index}
                            className={`${currentColors.hover} transition-all duration-200`}
                          >
                            <td className="px-6 py-4">
                              <div className="flex items-center space-x-4">
                                <div className="relative">
                                  {child.child.profile_picture ? (
                                    <img
                                      src={child.child.profile_picture}
                                      alt={child.child.full_name}
                                      className="w-12 h-12 rounded-full object-cover ring-2 ring-white shadow-lg"
                                    />
                                  ) : (
                                    <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center">
                                      <CgBoy className="w-8 h-8 text-gray-500" />
                                    </div>
                                  )}
                                  <div
                                    className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                                      child.child.gender === "H"
                                        ? "bg-blue-500"
                                        : "bg-pink-500"
                                    }`}
                                  />
                                </div>
                                <div>
                                  <p
                                    className={`font-semibold ${currentColors.text.primary}`}
                                  >
                                    {child.child.full_name}
                                  </p>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex flex-col items-start justify-start space-y-1">
                                <p
                                  className={`text-base font-bold ${currentColors.text.secondary}`}
                                >
                                  {getAge(child.child.birth_date)} ans
                                </p>
                                <p
                                  className={`text-base tracking-wider ${currentColors.text.secondary}`}
                                >
                                  Depuis le{" "}
                                  {child.child.entry_date || "01/01/2023"}
                                </p>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center justify-end space-x-2">
                                <button
                                  onClick={() => handleTransferChild(child)}
                                  className={`p-2 rounded-lg ${currentColors.button.secondary} transition-all duration-200 hover:scale-110`}
                                  title="Transférer"
                                >
                                  <ArrowRight className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => handleDeleteChild(child)}
                                  className="p-2 rounded-lg bg-red-100 hover:bg-red-200 text-red-600 dark:bg-red-900 dark:hover:bg-red-800 dark:text-red-300 transition-all duration-200 hover:scale-110"
                                  title="Retirer"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Colonne droite - Ajouter des enfants */}
        <div className="lg:col-span-2">
          <div
            className={`${currentColors.card} ${currentColors.border} border rounded-2xl shadow-lg`}
          >
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <h3
                className={`text-xl font-semibold ${currentColors.text.primary} tracking-wider mb-4`}
              >
                Ajouter des enfants
              </h3>

              {/* Barre de recherche pour enfants disponibles */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Rechercher un enfant disponible..."
                  value={searchAvailable}
                  onChange={(e) => setSearchAvailable(e.target.value)}
                  className={`w-full pl-10 pr-4 py-3 rounded-xl ${currentColors.input} border focus:ring-2 focus:ring-opacity-50 transition-all duration-200`}
                />
              </div>
            </div>

            <div className="p-6">
              {classRoomInfo._count.assignments >= classRoomInfo.capacity ? (
                <div className="text-center py-8">
                  <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className={`${currentColors.text.secondary} text-sm`}>
                    La classe est pleine. Vous ne pouvez pas ajouter
                  </p>
                </div>
              ) : availableChildren.length === 0 ? (
                <div className="text-center py-8">
                  <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className={`${currentColors.text.secondary} text-sm`}>
                    Aucun enfant disponible
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {availableChildren.map((child) => (
                    <div
                      key={child.id}
                      className={`flex items-center space-x-3 p-4 ${
                        theme === "dark" ? "bg-gray-700" : "bg-gray-50"
                      } rounded-xl hover:${
                        theme === "dark" ? "bg-gray-600" : "bg-gray-100"
                      } transition-colors`}
                    >
                      <div className="relative">
                        {child.profile_picture ? (
                          <img
                            src={child.profile_picture}
                            alt={child.full_name}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center">
                            <Users className="w-6 h-6 text-gray-500" />
                          </div>
                        )}
                        <div
                          className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border border-white ${
                            child.gender === "M" ? "bg-blue-500" : "bg-pink-500"
                          }`}
                        />
                      </div>
                      <div className="flex-1">
                        <h5
                          className={`font-medium ${currentColors.text.primary} text-sm`}
                        >
                          {child.full_name}
                        </h5>
                        <div
                          className={`flex items-center space-x-2 text-xs ${currentColors.text.secondary}`}
                        >
                          <span>{getAge(child.birth_date)} ans</span>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          setIsUpdated(false);
                          handleAddChild(child);
                        }}
                        disabled={
                          (assignedChildren && assignedChildren.length) >=
                          classRoomInfo.capacity
                        }
                        className={`p-2 rounded-lg ${currentColors.button.primary} disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:scale-110 disabled:hover:scale-100`}
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      {/* Modal de transfert */}
      {showTransferModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div
            className={`${currentColors.card} rounded-2xl p-6 w-full max-w-md shadow-2xl`}
          >
            <div className="flex items-center justify-between mb-4">
              <h3
                className={`text-lg font-semibold ${currentColors.text.primary}`}
              >
                Transférer {transferChild?.name}
              </h3>
              <button
                onClick={() => setShowTransferModal(false)}
                className={`p-2 rounded-lg ${currentColors.button.secondary}`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className={`${currentColors.text.secondary} mb-4`}>
              Sélectionnez la classe de destination pour {transferChild?.name}{" "}
              {transferChild?.familyName}.
            </p>
            <div className="space-y-3 mb-6">
              {[
                "Classe des Oursons",
                "Classe des Moyens",
                "Classe des Grands",
              ].map((className) => (
                <button
                  key={className}
                  className={`w-full p-3 text-left rounded-lg ${currentColors.button.secondary} hover:shadow-md transition-all duration-200`}
                >
                  {className}
                </button>
              ))}
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowTransferModal(false)}
                className={`flex-1 p-3 rounded-lg ${currentColors.button.secondary}`}
              >
                Annuler
              </button>
              <button
                onClick={() => {
                  // Logique de transfert ici
                  setShowTransferModal(false);
                  setTransferChild(null);
                }}
                className={`flex-1 p-3 rounded-lg ${currentColors.button.primary}`}
              >
                Transférer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de suppression */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div
            className={`${currentColors.card} rounded-2xl p-6 w-full max-w-md shadow-2xl`}
          >
            <div className="flex items-center justify-between mb-4">
              <h3
                className={`text-lg font-semibold ${currentColors.text.primary}`}
              >
                Retirer {deleteChild?.name}
              </h3>
              <button
                onClick={() => setShowDeleteModal(false)}
                className={`p-2 rounded-lg ${currentColors.button.secondary}`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className={`${currentColors.text.secondary} mb-6`}>
              Êtes-vous sûr de vouloir retirer {deleteChild?.name}{" "}
              {deleteChild?.familyName} de cette classe ? Cette action peut être
              annulée en réassignant l'enfant.
            </p>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className={`flex-1 p-3 rounded-lg ${currentColors.button.secondary}`}
              >
                Annuler
              </button>
              <button
                onClick={confirmDelete}
                className={`flex-1 p-3 rounded-lg ${currentColors.button.danger}`}
              >
                Retirer
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ChildrenAssignmentsSection;
