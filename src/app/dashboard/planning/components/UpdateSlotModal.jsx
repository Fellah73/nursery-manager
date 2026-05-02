import { Calendar, FolderPen, MapPin, Save, Trash2, X } from "lucide-react";
import React, { useEffect, useState } from "react";
import { categories, dayLabels } from "./planningStaticData";

const UpdateSlotModal = ({
  isOpen,
  onClose,
  slot,
  onUpdate,
  currentColors,
  timesSlots,
}) => {
  const [formData, setFormData] = useState({
    subject: "",
    location: "",
    category: "ART",
  });

  useEffect(() => {
    if (slot) {
      setFormData({
        subject: slot.subject || "",
        location: slot.location || "",
        category: slot.category || "ART",
      });
    }
  }, [slot]);

  const handleSubmit = () => {
    if (!formData.subject.trim()) {
      alert("Veuillez saisir le nom de l'activité");
      return;
    }

    const updatedSlot = {
      day: slot.day,
      slot: slot.slot,
      subject: formData.subject,
      location: formData.location,
      category: formData.category,
      id: slot.id,
      startTime: timesSlots.find((s) => s.slot === slot.slot).startTime,
      endTime: timesSlots.find((s) => s.slot === slot.slot).endTime,
    };

    onUpdate(updatedSlot);
  };

  const handleDelete = () => {
    onUpdate({
      day: slot.day,
      slot: slot.slot,
      subject: "",
      location: "",
      category: "",
      id: slot.id,
    });
  };

  if (!isOpen || !slot) return null;

  const selectedCategory = categories.find(
    (cat) => cat.value === formData.category
  );

  return (
    <div className="fixed inset-0 z-[60] overflow-hidden">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-all duration-300"
        onClick={onClose}
      />

      <div className="flex items-center justify-center min-h-screen p-4">
        <div
          className={`relative ${currentColors.bg} rounded-2xl shadow-2xl w-full max-w-md transform transition-all duration-300 scale-100 ${currentColors.border} border-2`}
        >
          {/* Header */}
          <div
            className={`flex items-center justify-between p-6 border-b ${currentColors.border} border-opacity-30`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 bg-gradient-to-br ${
                  selectedCategory?.color || "from-blue-500 to-purple-600"
                } rounded-xl flex items-center justify-center shadow-lg`}
              >
                {selectedCategory &&
                  React.createElement(selectedCategory.icon, {
                    className: "w-5 h-5 text-white",
                  })}
              </div>
              <div>
                <h3
                  className={`text-xl tracking-wider font-bold ${currentColors.text.primary}`}
                >
                  Modifier le créneau
                </h3>
                <p className={`text-base tracking-wider font-semibold ${currentColors.text.secondary}`}>
                  {dayLabels[slot.day]}{" "}
                  {timesSlots.find((s) => s.slot === slot.slot).startTime}
                  {" - "}
                  {timesSlots.find((s) => s.slot === slot.slot).endTime}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className={`w-8 h-8 ${currentColors.button.secondary} rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-105`}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Form */}
          <div className="p-6 space-y-6">
            {/* Category Selection */}
            <div className="space-y-3">
              <label
                className={`block text-base tracking-wider flex-row font-medium ${currentColors.text.secondary}`}
              >
                <Calendar className="size-5 inline mr-2 mb-1" />
                Catégorie d'activité
              </label>
              <div className="grid grid-cols-3 gap-5">
                {categories.map((category) => {
                  const IconComponent = category.icon;
                  const isSelected = formData.category === category.value;

                  return (
                    <button
                      key={category.value}
                      onClick={() =>
                        setFormData((prev) => ({
                          ...prev,
                          category: category.value,
                        }))
                      }
                      className={`relative group p-3 rounded-2xl transition-all duration-300 transform ${
                        isSelected
                          ? `bg-gradient-to-br ${category.color} text-white shadow-xl scale-105 ring-2 ring-white/30`
                          : `${currentColors.button.secondary} ${currentColors.text.secondary} hover:scale-110 hover:shadow-lg hover:ring-1 hover:ring-white/20 active:scale-95`
                      }`}
                    >
                      <div className="flex flex-col items-center gap-2">
                        <div
                          className={`p-3 rounded-xl transition-all duration-300 ${
                            isSelected
                              ? "bg-white/20 scale-110"
                              : "bg-white/5 group-hover:bg-white/10"
                          }`}
                        >
                          <IconComponent className="size-8" />
                        </div>
                        <span className="text-sm font-semibold text-center leading-tight">
                          {category.label}
                        </span>
                      </div>
                      {isSelected && (
                        <div className="absolute top-2 right-2 w-2 h-2 bg-white rounded-full shadow-lg"></div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Activity Name */}
            <div className="space-y-2">
              <label
                className={`block text-sm font-medium ${currentColors.text.secondary}`}
              >
                <FolderPen className="size-4.5 inline mr-3" />
                Nom de l'activité
              </label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, subject: e.target.value }))
                }
                placeholder="Ex: Peinture, Lecture, Football..."
                className={`w-full px-4 py-3 rounded-xl border ${currentColors.border} ${currentColors.bg} ${currentColors.text.primary} placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200`}
              />
            </div>

            {/* Location */}
            <div className="space-y-2">
              <label
                className={`block text-sm font-medium ${currentColors.text.secondary}`}
              >
                <MapPin className="size-4.5 inline mr-2" />
                Lieu / Salle
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, location: e.target.value }))
                }
                placeholder="Ex: Salle d'art, Gymnase, Bibliothèque..."
                className={`w-full px-4 py-3 rounded-xl border ${currentColors.border} ${currentColors.bg} ${currentColors.text.primary} placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200`}
              />
            </div>
          </div>

          {/* Actions */}
          <div
            className={`flex items-center justify-between gap-3 p-6 border-t ${currentColors.border} border-opacity-30`}
          >
            {slot.subject && (
              <button
                onClick={handleDelete}
                className="px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl font-semibold hover:from-red-600 hover:to-red-700 transition-all duration-200 flex items-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                Supprimer
              </button>
            )}
            <div className="flex gap-3 ml-auto">
              <button
                onClick={onClose}
                className={`px-4 py-2 ${currentColors.button.secondary} rounded-xl font-semibold transition-all duration-200 hover:scale-105`}
              >
                Annuler
              </button>
              <button
                onClick={handleSubmit}
                className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl font-semibold hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                Sauvegarder
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateSlotModal;
