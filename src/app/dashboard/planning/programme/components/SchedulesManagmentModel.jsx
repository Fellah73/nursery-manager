import { useUser } from "@/contexts/UserContext";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  Baby,
  Calendar,
  Download,
  Eye,
  Pen,
  Trash,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";
import { CgBoy } from "react-icons/cg";
import { PiLego } from "react-icons/pi";
import { useSchedulePDF } from "../../components/SchedulePDF";
import UpdateScheduleModal from "./UpdateScheduleModal";
import ScheduleModal from "./ViewSchedule";

const formatDate = (dateString) => {
  if (!dateString) return "Non définie";
  const date = new Date(dateString);
  return date.toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

const ScheduleItem = ({
  schedule,
  currentColors,
  onView,
  onUpdate,
  onSelect,
  onDelete,
  onExport,
  index,
}) => {
  const getLeftDaysInfo = (schedule) => {
    if (!schedule.startDate || !schedule.endDate) {
      return {
        label: "Dates non définies",
        color: "text-gray-700",
        bgColor: "bg-gray-200",
      };
    }
    const now = new Date();
    const start = new Date(schedule.startDate);
    const end = new Date(schedule.endDate);

    if (now < start) {
      const diffDays = Math.ceil((start - now) / (1000 * 60 * 60 * 24));
      return {
        label: `dans ${diffDays} jour${diffDays > 1 ? "s" : ""}`,
        color: currentColors.text.primary,
        bgColor: diffDays <= 3 ? "bg-yellow-100" : currentColors.bg,
      };
    } else {
      const diffDays = Math.ceil((end - now) / (1000 * 60 * 60 * 24));
      return {
        label: `En cours - ${diffDays} jour(s) restants`,
        color: currentColors.text.success,
        bgColor: currentColors.bg,
      };
    }
  };
  const leftDays = getLeftDaysInfo(schedule);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ scale: 1.01, y: -2 }}
      onClick={() => onSelect(schedule)}
      className={`p-6 rounded-2xl border-2 transition-all duration-300 ${currentColors.card} ${currentColors.border} ${currentColors.hover} backdrop-blur-sm shadow-lg hover:shadow-xl`}
    >
      <div className="flex items-center justify-between">
        {/* Schedule Info */}
        <div className="flex items-center space-x-4 flex-1">
          {/* Schedule Details */}
          <div className="flex-1 space-y-2">
            <div className="flex items-center space-x-3">
              <h3
                className={`text-lg  tracking-widest font-bold ${currentColors.text.primary}`}
              >
                {schedule.name || `Emploi du temps #${schedule.id}`}
              </h3>

              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className={`px-3 py-2 rounded-full flex items-center justify-center text-base font-medium border ${leftDays.bgColor} ${leftDays.color}`}
              >
                {leftDays.label}
              </motion.span>
            </div>

            {/* Dates */}
            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <Calendar className={`size-5 ${currentColors.text.accent}`} />
                <span className={currentColors.text.secondary}>
                  Début: {formatDate(schedule.startDate)}
                </span>
              </div>

              <div className="flex items-center space-x-2">
                <Calendar className="size-5 text-red-500" />
                <span className={currentColors.text.secondary}>
                  Fin: {formatDate(schedule.endDate)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-3 ml-4">
          <motion.button
            whileHover={{ scale: 1.05, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onView(schedule)}
            className={`p-3 rounded-xl transition-all duration-200 ${currentColors.button.secondary} shadow-lg hover:shadow-xl`}
            title="Voir les détails"
          >
            <Eye className="w-5 h-5" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05, rotate: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onUpdate(schedule)}
            className={`p-3 rounded-xl transition-all duration-200 ${currentColors.button.secondary} shadow-lg hover:shadow-xl`}
            title="Modifier l'emploi du temps"
          >
            <Pen className="w-5 h-5" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05, rotate: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onExport(schedule)}
            className={`p-3 rounded-xl transition-all duration-200 ${currentColors.button.secondary} shadow-lg hover:shadow-xl`}
            title="Télécharger l'emploi du temps"
          >
            <Download className="w-5 h-5" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, rotate: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onDelete(schedule)}
            className={`p-3 rounded-xl transition-all duration-200 ${currentColors.button.secondary} shadow-lg hover:shadow-xl`}
            title="Supprimmer l'emploi du temps"
          >
            <Trash className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

const ScheduleManagementModal = ({
  isOpen,
  setIsUpdated,
  onClose,
  classroom,
  currentColors,
  scheduleItems,
}) => {
  const { user } = useUser();
  const { generatePDF } = useSchedulePDF();

  const [schedules, setSchedules] = useState(scheduleItems || []);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedSchedule, setSelectedSchedule] = useState(null);
  const [selectedScheduleDetails, setSelectedScheduleDetails] = useState(null);

  const fetchSelectedSchedule = async (scheduleId) => {
    if (!scheduleId || !user) return;

    try {
      const response = await fetch(
        `http://localhost:3001/schedules/period/${scheduleId}?admin_id=${user.id}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch schedule");
      }

      const data = await response.json();
      if (!data.success) {
        console.error("Failed to fetch schedule", data.message);
      } else {
        setSelectedScheduleDetails(data.weeklySchedule);
      }
    } catch (error) {
      console.error("Error fetching schedule:", error);
    }
  };

  const handleExportPDF = async (scheduleId) => {
    if (!selectedScheduleDetails || selectedScheduleDetails.id !== scheduleId) {
      console.error("No schedule details available for PDF generation.");
      return;
    }
    const result = await generatePDF(selectedScheduleDetails);
    if (result.success) {
      console.log(`PDF généré: ${result.fileName}`);
    } else {
      console.error("Erreur:", result.error);
    }
  };


  const handleClose = () => {
    setError(null);
    onClose();
  };

  const handleDeleteSchedule = async (scheduleId) => {
    try {
      const response = await fetch(
        `http://localhost:3001/schedules/classroom/period/${scheduleId}?admin_id=${user.id}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (!response.ok) {
        throw new Error("Erreur lors de la suppression de l'emploi du temps.");
      }
      const data = await response.json();
      if (data.success) {
        setIsUpdated(true);
        setSelectedSchedule(null);
        setSchedules((prev) =>
          prev.filter((schedule) => schedule.id !== scheduleId)
        );
      } else {
        throw new Error(
          data.message || "Erreur lors de la suppression de l'emploi du temps."
        );
      }
    } catch (error) {
      setError(error.message);
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case "BEBE":
        return Baby;
      case "PETIT":
        return PiLego;
      case "MOYEN":
        return CgBoy;
      case "GRAND":
        return GiGraduateCap;
      default:
        return Users;
    }
  };

  const CategoryIcon = getCategoryIcon(classroom?.category);

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 50 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        duration: 0.5,
        bounce: 0.3,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.9,
      y: 50,
      transition: {
        duration: 0.3,
      },
    },
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={handleClose}
          >
            <motion.div
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className={`relative w-full max-w-xl lg:max-w-2xl max-h-[90vh] overflow-hidden rounded-3xl shadow-2xl ${currentColors.bg} ${currentColors.border} border`}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div
                className={`relative p-6 border-b ${currentColors.border} overflow-hidden`}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-blue-500/10 to-purple-500/10 animate-pulse"></div>
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      className={`p-4 rounded-2xl ${
                        currentColors.category[classroom?.category]
                      } shadow-lg`}
                    >
                      <CategoryIcon className="w-8 h-8" />
                    </motion.div>
                    <div>
                      <h2
                        className={`text-2xl font-bold ${currentColors.text.primary} flex items-center gap-2`}
                      >
                        Emplois du Temps Programmés
                      </h2>
                      <p
                        className={`text-lg tracking-widest ${currentColors.text.secondary}`}
                      >
                        {classroom?.name}
                      </p>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleClose}
                    className={`p-3 rounded-2xl transition-all duration-200 ${currentColors.button.secondary}`}
                  >
                    <X className="w-6 h-6" />
                  </motion.button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
                {isLoading ? (
                  <div className="flex items-center justify-center py-12">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    >
                      <Calendar
                        className={`w-12 h-12 ${currentColors.text.accent}`}
                      />
                    </motion.div>
                    <span
                      className={`ml-4 text-lg font-medium ${currentColors.text.primary}`}
                    >
                      Chargement des emplois du temps...
                    </span>
                  </div>
                ) : error ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={`p-6 rounded-2xl ${currentColors.button.danger} border-2 border-red-300 text-center opacity-80`}
                  >
                    <AlertCircle className="w-12 h-12 text-white mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-white mb-2">
                      Erreur de Chargement
                    </h3>
                    <p className="text-white">{error}</p>
                  </motion.div>
                ) : schedules.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={`p-8 rounded-2xl text-center ${currentColors.card} ${currentColors.border} border`}
                  >
                    <Calendar
                      className={`w-16 h-16 mx-auto mb-4 ${currentColors.text.secondary} opacity-50`}
                    />
                    <h3
                      className={`text-xl font-bold mb-2 ${currentColors.text.primary}`}
                    >
                      Aucun emploi du temps trouvé
                    </h3>
                    <p className={currentColors.text.secondary}>
                      Cette classe n'a pas encore d'emplois du temps programmés.
                    </p>
                  </motion.div>
                ) : (
                  <div className="space-y-4">
                    {schedules.map((schedule, index) => (
                      <ScheduleItem
                        key={schedule.id}
                        schedule={schedule}
                        currentColors={currentColors}
                        onSelect={() => setSelectedSchedule(schedule)}
                        onView={() => {
                          setShowViewModal(true);
                          setSelectedSchedule(schedule);
                        }}
                        onUpdate={() => {
                          setShowUpdateModal(true);
                          setSelectedSchedule(schedule);
                        }}
                        onDelete={async () => {
                          setIsUpdated(false);
                          await handleDeleteSchedule(schedule.id);
                        }}
                        onExport={async () => {
                          await fetchSelectedSchedule(schedule.id);
                          setTimeout(() => handleExportPDF(schedule.id), 500);
                        }}
                        index={index}
                      />
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* View Schedule Modal */}
      {showViewModal && selectedSchedule && (
        <ScheduleModal
          currentColors={currentColors}
          isOpen={showViewModal}
          onClose={() => setShowViewModal(false)}
          classroom={classroom}
          schedule={selectedSchedule}
        />
      )}
      {showUpdateModal && selectedSchedule && (
        <UpdateScheduleModal
          currentColors={currentColors}
          isOpen={showUpdateModal}
          onClose={() => setShowUpdateModal(false)}
          classroom={classroom}
          schedule={selectedSchedule}
          setIsUpdated={setIsUpdated}
          type="update"
        />
      )}
    </>
  );
};

export default ScheduleManagementModal;
