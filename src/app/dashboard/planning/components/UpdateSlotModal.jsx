import React, { useState, useEffect } from "react";
import {
  X,
  Save,
  MapPin,
  Calendar,
  Trash2,
  Palette,
  Music,
  Volleyball,
  Book,
  TreePine,
  Puzzle,
} from "lucide-react";

const UpdateSlotModal = ({
  isOpen,
  onClose,
  slot,
  onUpdate,
  currentColors,
}) => {
  const [formData, setFormData] = useState({
    subject: "",
    location: "",
    category: "ART",
  });

  const categories = [
    {
      value: "ART",
      label: "Art",
      icon: Palette,
      color: "from-pink-500 to-rose-600",
    },
    {
      value: "MUSIC",
      label: "Musique",
      icon: Music,
      color: "from-violet-500 to-purple-600",
    },
    {
      value: "SPORT",
      label: "Sport",
      icon: Volleyball,
      color: "from-emerald-500 to-green-600",
    },
    {
      value: "READING",
      label: "Lecture",
      icon: Book,
      color: "from-amber-500 to-yellow-600",
    },
    {
      value: "SCIENCE",
      label: "Science",
      icon: TreePine,
      color: "from-lime-500 to-green-500",
    },
    {
      value: "GAME",
      label: "Jeux",
      icon: Puzzle,
      color: "from-slate-500 to-gray-600",
    },
  ];

  const timeSlots = {
    1: "08:30 - 10:00",
    2: "10:15 - 11:45",
    4: "14:00 - 15:30",
    5: "15:45 - 17:15",
  };

  const dayLabels = {
    MONDAY: "Lundi",
    TUESDAY: "Mardi",
    WEDNESDAY: "Mercredi",
    THURSDAY: "Jeudi",
    FRIDAY: "Vendredi",
    SATURDAY: "Samedi",
    SUNDAY: "Dimanche",
  };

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

    const timeSlotMapping = {
      1: { startTime: "08:30", endTime: "10:00" },
      2: { startTime: "10:15", endTime: "11:45" },
      4: { startTime: "14:00", endTime: "15:30" },
      5: { startTime: "15:45", endTime: "17:15" },
    };

    const updatedSlot = {
      day: slot.day,
      slot: slot.slot,
      subject: formData.subject,
      location: formData.location,
      category: formData.category,
      id: slot.id,
      ...timeSlotMapping[slot.slot],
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
                  className={`text-xl font-bold ${currentColors.text.primary}`}
                >
                  Modifier le créneau
                </h3>
                <p className={`text-sm ${currentColors.text.secondary}`}>
                  {dayLabels[slot.day]} • {timeSlots[slot.slot]}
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
                className={`block text-sm font-medium ${currentColors.text.secondary}`}
              >
                <Calendar className="w-4 h-4 inline mr-2" />
                Catégorie d'activité
              </label>
              <div className="grid grid-cols-3 gap-2">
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
                      className={`relative p-3 rounded-xl transition-all duration-200 transform hover:scale-105 ${
                        isSelected
                          ? `bg-gradient-to-br ${category.color} text-white shadow-lg`
                          : `${currentColors.button.secondary} ${currentColors.text.secondary} hover:bg-opacity-80`
                      }`}
                    >
                      <div className="flex flex-col items-center gap-1">
                        <IconComponent className="w-5 h-5" />
                        <span className="text-xs font-medium">
                          {category.label}
                        </span>
                      </div>
                      {isSelected && (
                        <div className="absolute inset-0 bg-white/20 rounded-xl"></div>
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
                <MapPin className="w-4 h-4 inline mr-2" />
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
