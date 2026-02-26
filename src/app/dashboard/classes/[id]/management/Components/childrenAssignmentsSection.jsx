import { useUser } from "@/contexts/UserContext";
import { ArrowRightLeft, Download, Plus, Trash, Users, X } from "lucide-react";
import { useEffect, useState } from "react";
import { CgBoy, CgGirl } from "react-icons/cg";
import { MdWarning } from "react-icons/md";
import { useChildrenListPDF } from "./ChildrenListPDF";
import TransfertChildModal from "./TransfertModal";
import config from "@/config/environment";

const ChildrenAssignmentsSection = ({
  classRoomInfo,
  currentColors,
  theme,
  setIsUpdated,
}) => {
  const [assignedChildren, setAssignedChildren] = useState([]);
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [transferChild, setTransferChild] = useState(null);
  const [deleteChild, setDeleteChild] = useState(null);
  const [availableChildren, setAvailableChildren] = useState([]);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

  const { generatePDF } = useChildrenListPDF();

  const { user: currentUser, nurseryProfile } = useUser();

  // assigned children
  useEffect(() => {
    if (!classRoomInfo || !currentUser) return;
    const fetchAssignedChildren = async () => {
      try {
        const response = await fetch(
          `${config.apiUrl}/assignments/classes/${classRoomInfo.id}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
            credentials: "include",
          }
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

  // not assigned children
  useEffect(() => {
    if (!classRoomInfo || !currentUser) return;
    const fetchNotAssignedChildren = async () => {
      try {
        const response = await fetch(
          `${config.apiUrl}/assignments/children/not-assigned?category=${classRoomInfo.category}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
            credentials: "include",
          }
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

    const response = await fetch(`${config.apiUrl}/assignments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        classroomId: classRoomInfo.id,
        childId: child.id,
      }),
    });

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

  const handleDeleteAssignment = async (assignment) => {
    try {
      const response = await fetch(
        `${config.apiUrl}/assignments/${assignment.id}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete assignment");
      }

      const data = await response.json();
      if (data.success) {
        setAssignedChildren(
          assignedChildren.filter((c) => c.id !== assignment.child.id)
        );
        setAvailableChildren([...availableChildren, assignment.child]);
        setIsUpdated(true);
        setTimeout(() => {
          setShowDeleteModal(false);
        }, 200);
      } else {
        console.error("Error deleting assignment:", data.message);
      }
    } catch (error) {
      console.error("Error deleting assignment:", error);
    }
  };

  const handleTransferChild = (child) => {
    setTransferChild(child);
    setShowTransferModal(true);
    setIsUpdated(false);
  };

  const confirmDelete = async () => {
    await handleDeleteAssignment(deleteChild);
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

  const handleDownloadPDF = async () => {
    if (!classRoomInfo || !assignedChildren) {
      alert("Aucune donnée disponible pour le téléchargement");
      return;
    }

    setIsGeneratingPDF(true);

    try {
      const result = await generatePDF(
        classRoomInfo,
        assignedChildren,
        nurseryProfile
      );

      if (!result.success) {
        alert("Erreur lors de la génération du PDF: " + result.error);
      }
    } catch (error) {
      console.error("Erreur:", error);
      alert("Erreur lors de la génération du PDF");
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  return (
    <>
      {/* Assigned Children Section */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-8">
        {/* Transfer , Delete , Generate PDF Assigned Children Card */}
        <div className="lg:col-span-3">
          <div
            className={`${currentColors.card} ${currentColors.border} border rounded-2xl shadow-lg`}
          >
            <div className="p-6">
              <div className="flex items-center justify-between">
                <h3
                  className={`text-xl font-semibold ${currentColors.text.primary} tracking-wider`}
                >
                  Enfants dans cette classe ({classRoomInfo._count.assignments}/
                  {classRoomInfo.capacity})
                </h3>
                {/* PDF download button */}
                <div className="flex space-x-2">
                  <button
                    onClick={handleDownloadPDF}
                    disabled={
                      isGeneratingPDF ||
                      !assignedChildren ||
                      assignedChildren.length === 0
                    }
                    className={`p-2 rounded-lg ${
                      isGeneratingPDF
                        ? "bg-gray-300 cursor-not-allowed"
                        : currentColors.button.secondary
                    } transition-all duration-200 hover:scale-105 disabled:hover:scale-100 relative group`}
                    title={
                      assignedChildren?.length === 0
                        ? "Aucun enfant à exporter"
                        : isGeneratingPDF
                        ? "Génération en cours..."
                        : "Télécharger la liste PDF"
                    }
                  >
                    {isGeneratingPDF ? (
                      <div className="w-5 h-5 border-2 border-gray-400 border-t-blue-600 rounded-full animate-spin"></div>
                    ) : (
                      <Download className="w-5 h-5" />
                    )}

                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1 text-xs text-white bg-gray-800 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
                      {assignedChildren?.length === 0
                        ? "Aucun enfant à exporter"
                        : isGeneratingPDF
                        ? "Génération PDF..."
                        : "Exporter en PDF"}
                    </div>
                  </button>
                </div>
              </div>
            </div>

            {/* Assigned Children */}
            <div className="p-6">
              {assignedChildren && assignedChildren.length === 0 ? (
                <div className="text-center py-12">
                  <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className={`${currentColors.text.secondary} text-lg`}>
                    Aucun enfant assigné à cette classe
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto overflow-y-auto max-h-[420px]">
                  {/* children table */}
                  <table className="w-full">
                    {/* Table Header */}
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

                    {/* Table Body */}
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
                                    <div
                                      className={`w-12 h-12 rounded-full flex items-center justify-center ${
                                        child.child.gender === "H"
                                          ? "bg-blue-400"
                                          : "bg-pink-300"
                                      } ring-2 ring-white shadow-lg`}
                                    >
                                      {child.child.gender === "H" ? (
                                        <CgBoy
                                          className={`w-6 h-6 text-white`}
                                        />
                                      ) : (
                                        <CgGirl
                                          className={`w-6 h-6 text-white`}
                                        />
                                      )}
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
                                  onClick={() =>
                                    handleTransferChild(child.child)
                                  }
                                  className={`p-2 rounded-lg ${currentColors.button.secondary} transition-all duration-200 hover:scale-110`}
                                  title="Transférer"
                                >
                                  <ArrowRightLeft className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => {
                                    setShowDeleteModal(true);
                                    setDeleteChild(child);
                                    setIsUpdated(false);
                                  }}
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

        {/* Available Children Card */}
        <div className="lg:col-span-2">
          <div
            className={`${currentColors.card} ${currentColors.border} border rounded-2xl shadow-lg`}
          >
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <h3
                className={`text-xl font-semibold ${currentColors.text.primary} tracking-wider mb-4`}
              >
                {assignedChildren &&
                assignedChildren.length >= classRoomInfo.capacity
                  ? "Capacité Maximale Atteinte"
                  : "Ajouter des enfants"}
              </h3>
            </div>

            <div className="p-6">
              {availableChildren.length === 0 ? (
                <div className="text-center py-8">
                  <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className={`${currentColors.text.secondary} text-sm`}>
                    Aucun enfant disponible
                  </p>
                </div>
              ) : (
                <div className="space-y-3 max-h-[400px] overflow-y-auto">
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
                          <div
                            className={`w-12 h-12 rounded-full flex items-center justify-center ${
                              child.gender === "H"
                                ? "bg-blue-400"
                                : "bg-pink-300"
                            } ring-2 ring-white shadow-lg`}
                          >
                            {child.gender === "H" ? (
                              <CgBoy className={`w-6 h-6 text-white`} />
                            ) : (
                              <CgGirl className={`w-6 h-6 text-white`} />
                            )}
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
                      {assignedChildren &&
                        assignedChildren.length < classRoomInfo.capacity && (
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
                        )}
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
        <TransfertChildModal
          isOpen={showTransferModal}
          onClose={() => setShowTransferModal(false)}
          setIsUpdated={setIsUpdated}
          assignment={assignedChildren.find(
            (c) => c.child.id === transferChild.id
          )}
          classRoomInfo={classRoomInfo}
          setAssignedChildren={setAssignedChildren}
          currentColors={currentColors}
        />
      )}

      {/* Modal de suppression */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop avec blur */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowDeleteModal(false)}
          />

          {/* Contenu du modal */}
          <div
            className={`relative w-full max-w-md mx-4 ${currentColors.card} ${currentColors.border} border rounded-2xl shadow-2xl transform transition-all duration-300 ease-out scale-100`}
          >
            {/* En-tête avec icône d'alerte */}
            <div className="flex items-center gap-3 p-6 pb-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-amber-600 to-orange-600 rounded-full flex items-center justify-center">
                <MdWarning
                  className={`w-8 h-8 ${
                    theme === "dark" ? "text-gray-900" : "text-white"
                  }`}
                />
              </div>
              <div>
                <h3
                  className={`text-lg font-semibold tracking-wider ${currentColors.text.primary}`}
                >
                  {" "}
                  Retier{" "}
                  {deleteChild.child.full_name.includes("_")
                    ? deleteChild.child.full_name.split("_").join(" ")
                    : deleteChild.child.full_name}
                </h3>
              </div>

              {/* Bouton fermer */}
              <button
                onClick={() => setShowDeleteModal(false)}
                className={`ml-auto p-2 rounded-lg ${currentColors.button.secondary} hover:scale-105 transition-transform`}
              >
                <X className="w-6 h-6 text-red-600" />
              </button>
            </div>
            {/* Corps du message */}
            <div className="px-6 pb-6 flex items-center justify-center">
              <div
                className={`p-4 rounded-lg ${currentColors.bg} ${currentColors.border} border`}
              >
                <p
                  className={`${currentColors.text.primary} leading-relaxed tracking-wide font-semibold`}
                >
                  Êtes-vous sûr de vouloir retirer{" "}
                  <span
                    className={`font-semibold ${
                      theme === "dark" ? "text-orange-400" : "text-red-600"
                    }`}
                  >
                    {deleteChild.child.full_name.includes("_")
                      ? deleteChild.child.full_name.split("_").join(" ")
                      : deleteChild.child.full_name}
                    {"  "}
                  </span>
                  <br />
                  de cette classe ?
                </p>
              </div>
            </div>
            {/* Actions */}
            <div className="flex gap-3 p-6 pt-0">
              <button
                onClick={() => setShowDeleteModal(false)}
                className={`flex-1 p-3 rounded-xl font-medium ${currentColors.button.secondary} hover:scale-105 transform transition-all duration-200 ${currentColors.hover}`}
              >
                <span className="flex items-center justify-center gap-2">
                  <X className="size-7 mr-3" />
                  Annuler
                </span>
              </button>

              <button
                onClick={confirmDelete}
                className={`flex-1 p-3 rounded-xl font-medium ${currentColors.button.warning} hover:scale-105 transform transition-all duration-200 shadow-lg hover:shadow-xl`}
              >
                <span className="flex items-center justify-center gap-2">
                  <Trash className="size-6 mr-3" />
                  Retirer
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ChildrenAssignmentsSection;
