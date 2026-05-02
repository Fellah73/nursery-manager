import { Check, RefreshCcw, Syringe, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useUser } from "@/contexts/UserContext";
import config from "@/config/environment";

const VaccinationStatusSection = ({ childData, setChildData, theme }) => {
  const { user } = useUser();
  const [isEditing, setIsEditing] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState(
    childData.vaccination_status
  );

  const statusOptions = [
    {
      value: "UNKNOWN",
      label: "Inconnu",
      icon: "?",
      color: theme === "dark" ? "text-gray-400" : "text-gray-500",
      bgColor: theme === "dark" ? "bg-gray-700/50" : "bg-gray-50",
    },
    {
      value: "COMPLETE",
      label: "Complet",
      icon: Check,
      color: theme === "dark" ? "text-green-400" : "text-green-600",
      bgColor: theme === "dark" ? "bg-green-900/30" : "bg-green-50",
    },
    {
      value: "INCOMPLETE",
      label: "Incomplet",
      icon: X,
      color: theme === "dark" ? "text-red-400" : "text-red-600",
      bgColor: theme === "dark" ? "bg-red-900/30" : "bg-red-50",
    },
  ];

  const getCurrentStatus = () => {
    return (
      statusOptions.find((option) => option.value === selectedStatus) ||
      statusOptions[0]
    );
  };

  const updateStatus = async (newStatus) => {
    try {
      const response = await fetch(
        `${config.apiUrl}/children/${childData.id}/vaccination_status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            type: "vaccination_status",
            vaccination_status: newStatus,
          }),
        }
      );

      if (!response.ok) {
        // full debug info
        const errorText = await response.text();
        console.error("Error updating vaccination status:", errorText);
        return;
      }

      const updatedData = await response.json();
      if (updatedData.success) {
        setChildData((prevData) => ({
          ...prevData,
          vaccination_status: selectedStatus.value,
        }));
      }
    } catch (error) {
      console.error("Error updating vaccination status:", error);
    }
  };

  const handleStatusChange = async (newStatus) => {
    setIsEditing(false);

    setSelectedStatus(newStatus);
    await updateStatus(newStatus);
  };

  const handleRefreshClick = () => {
    setIsEditing(!isEditing);
  };

  const currentStatus = getCurrentStatus();

  return (
    <div className={`p-3 rounded-lg`}>
      {/* Header */}
      <div className="flex flex-row items-center gap-x-4 mb-1 px-4">
        <Syringe
          className={`size-6 ${
            theme === "dark" ? "text-slate-300" : "text-slate-500"
          }`}
        />
        <span
          className={`text-base tracking-wide font-medium ${
            theme === "dark" ? "text-slate-300" : "text-slate-500"
          }`}
        >
          VACCINATION
        </span>

        <button
          onClick={handleRefreshClick}
          className={`ml-auto p-1 rounded-lg transition-all duration-200 ${
            isEditing
              ? theme === "dark"
                ? "bg-blue-900/40 text-blue-400"
                : "bg-blue-100 text-blue-600"
              : theme === "dark"
              ? "text-slate-300 hover:scale-105"
              : "text-slate-500 hover:scale-105"
          } hover:cursor-pointer`}
        >
          <RefreshCcw
            className={`size-6 transition-transform duration-200 ${
              isEditing ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {/* Display & Select modes */}
      <div className="px-6 pt-2">
        {!isEditing ? (
          // Display Mode
          <div className="flex flex-row items-center gap-x-4 px-2">
            {currentStatus.value === "COMPLETE" ? (
              <Check className={`size-6 ${currentStatus.color}`} />
            ) : currentStatus.value === "INCOMPLETE" ? (
              <X className={`size-6 ${currentStatus.color}`} />
            ) : (
              <span className={`text-xl font-semibold ${currentStatus.color}`}>
                ?
              </span>
            )}
            <span
              className={`font-semibold tracking-widest ${
                theme === "dark" ? "text-slate-200" : "text-slate-700"
              }`}
            >
              {currentStatus.label}
            </span>
          </div>
        ) : (
          // Select Mode
          <div className="space-y-2">
            <div
              className={`text-base tracking-wider font-medium mb-3 ${
                theme === "dark" ? "text-white" : "text-slate-600"
              }`}
            >
              Changez le statut :
            </div>
            <div className="space-y-2">
              {statusOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleStatusChange(option.value)}
                  className={`w-full flex flex-row items-center gap-x-5 py-3 px-5 rounded-lg border-2 transition-all duration-200 ${
                    selectedStatus === option.value
                      ? theme === "dark"
                        ? "border-blue-500 bg-blue-900/30 text-blue-300"
                        : "border-blue-500 bg-blue-50 text-blue-700"
                      : theme === "dark"
                      ? "border-slate-600 bg-slate-800/50 hover:bg-slate-700/50 text-slate-300"
                      : "border-gray-200 bg-white hover:bg-gray-50 text-gray-700"
                  } hover:shadow-sm`}
                >
                  {/* Icon */}
                  <div className="flex-shrink-0">
                    {option.value === "COMPLETE" ? (
                      <Check className={`size-5 ${option.color}`} />
                    ) : option.value === "INCOMPLETE" ? (
                      <X className={`size-5 ${option.color}`} />
                    ) : (
                      <span className={`text-lg font-semibold ${option.color}`}>
                        ?
                      </span>
                    )}
                  </div>

                  {/* Label and Status */}
                  <div className="flex-1 text-left">
                    <div className="font-semibold tracking-wider">
                      {option.label}
                    </div>
                  </div>

                  {/* Selected Indicator */}
                  {selectedStatus === option.value && (
                    <div
                      className={`flex-shrink-0 w-2 h-2 rounded-full ${
                        theme === "dark" ? "bg-blue-400" : "bg-blue-500"
                      }`}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VaccinationStatusSection;
