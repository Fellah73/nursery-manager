import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  Calendar, 
  Users, 
  Plus, 
  Edit3, 
  Trash2, 
  Save, 
  X,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Activity
} from 'lucide-react';

const Schedule = ({ classRoomInfo, currentColors, theme }) => {
  const [selectedWeek, setSelectedWeek] = useState(new Date());
  const [scheduleData, setScheduleData] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingSlot, setEditingSlot] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // Sample schedule data - replace with actual API call
  useEffect(() => {
    const sampleSchedule = [
      {
        id: 1,
        day: 'Lundi',
        timeSlots: [
          { id: 1, startTime: '08:00', endTime: '09:30', activity: 'Accueil et jeux libres', location: 'Salle principale', attendees: 12 },
          { id: 2, startTime: '09:30', endTime: '10:00', activity: 'Collation matinale', location: 'Réfectoire', attendees: 15 },
          { id: 3, startTime: '10:00', endTime: '11:00', activity: 'Activités dirigées', location: 'Salle d\'activité', attendees: 10 },
          { id: 4, startTime: '11:00', endTime: '11:45', activity: 'Jeux extérieurs', location: 'Cour de récréation', attendees: 15 },
        ]
      },
      {
        id: 2,
        day: 'Mardi',
        timeSlots: [
          { id: 5, startTime: '08:00', endTime: '09:00', activity: 'Accueil libre', location: 'Salle principale', attendees: 8 },
          { id: 6, startTime: '09:00', endTime: '10:30', activity: 'Éveil musical', location: 'Salle de musique', attendees: 12 },
          { id: 7, startTime: '10:30', endTime: '11:30', activity: 'Arts plastiques', location: 'Atelier créatif', attendees: 10 },
        ]
      },
      {
        id: 3,
        day: 'Mercredi',
        timeSlots: [
          { id: 8, startTime: '08:30', endTime: '10:00', activity: 'Lecture et contes', location: 'Bibliothèque', attendees: 14 },
          { id: 9, startTime: '10:00', endTime: '11:00', activity: 'Motricité', location: 'Gymnase', attendees: 12 },
          { id: 10, startTime: '11:00', endTime: '12:00', activity: 'Jeux sensoriels', location: 'Salle sensorielle', attendees: 8 },
        ]
      },
    ];
    setScheduleData(sampleSchedule);
  }, []);

  const getWeekDates = (date) => {
    const week = [];
    const startOfWeek = new Date(date);
    startOfWeek.setDate(date.getDate() - date.getDay() + 1); // Start from Monday

    for (let i = 0; i < 7; i++) {
      const day = new Date(startOfWeek);
      day.setDate(startOfWeek.getDate() + i);
      week.push(day);
    }
    return week;
  };

  const weekDates = getWeekDates(selectedWeek);
  const dayNames = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];

  const navigateWeek = (direction) => {
    const newDate = new Date(selectedWeek);
    newDate.setDate(selectedWeek.getDate() + (direction * 7));
    setSelectedWeek(newDate);
  };

  const getActivityColor = (activity) => {
    const colorMap = {
      'Accueil': 'bg-blue-100 text-blue-800 border-blue-300',
      'Collation': 'bg-green-100 text-green-800 border-green-300',
      'Activités': 'bg-purple-100 text-purple-800 border-purple-300',
      'Jeux': 'bg-yellow-100 text-yellow-800 border-yellow-300',
      'Éveil': 'bg-pink-100 text-pink-800 border-pink-300',
      'Arts': 'bg-indigo-100 text-indigo-800 border-indigo-300',
      'Lecture': 'bg-emerald-100 text-emerald-800 border-emerald-300',
      'Motricité': 'bg-orange-100 text-orange-800 border-orange-300',
    };

    for (const [key, color] of Object.entries(colorMap)) {
      if (activity.includes(key)) {
        return theme === 'dark' ? color.replace('100', '900/40').replace('800', '300').replace('300', '700') : color;
      }
    }
    return theme === 'dark' ? 'bg-gray-900/40 text-gray-300 border-gray-700' : 'bg-gray-100 text-gray-800 border-gray-300';
  };

  const AddSlotModal = () => {
    const [newSlot, setNewSlot] = useState({
      day: 'Lundi',
      startTime: '',
      endTime: '',
      activity: '',
      location: '',
      attendees: 0
    });

    const handleSubmit = () => {
      // Add logic to save new slot
      console.log('Adding new slot:', newSlot);
      setShowAddModal(false);
      setNewSlot({
        day: 'Lundi',
        startTime: '',
        endTime: '',
        activity: '',
        location: '',
        attendees: 0
      });
    };

    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className={`${currentColors.card} ${currentColors.border} border rounded-2xl p-6 w-full max-w-md shadow-2xl`}>
          <div className="flex items-center justify-between mb-6">
            <h3 className={`text-xl font-bold ${currentColors.text.primary}`}>
              Ajouter un créneau
            </h3>
            <button
              onClick={() => setShowAddModal(false)}
              className={`p-2 rounded-lg ${currentColors.button.secondary}`}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className={`block text-sm font-medium ${currentColors.text.secondary} mb-2`}>
                Jour
              </label>
              <select
                value={newSlot.day}
                onChange={(e) => setNewSlot({...newSlot, day: e.target.value})}
                className={`w-full p-3 rounded-lg ${currentColors.input}`}
              >
                {dayNames.map(day => (
                  <option key={day} value={day}>{day}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={`block text-sm font-medium ${currentColors.text.secondary} mb-2`}>
                  Heure début
                </label>
                <input
                  type="time"
                  value={newSlot.startTime}
                  onChange={(e) => setNewSlot({...newSlot, startTime: e.target.value})}
                  className={`w-full p-3 rounded-lg ${currentColors.input}`}
                  required
                />
              </div>
              <div>
                <label className={`block text-sm font-medium ${currentColors.text.secondary} mb-2`}>
                  Heure fin
                </label>
                <input
                  type="time"
                  value={newSlot.endTime}
                  onChange={(e) => setNewSlot({...newSlot, endTime: e.target.value})}
                  className={`w-full p-3 rounded-lg ${currentColors.input}`}
                  required
                />
              </div>
            </div>

            <div>
              <label className={`block text-sm font-medium ${currentColors.text.secondary} mb-2`}>
                Activité
              </label>
              <input
                type="text"
                value={newSlot.activity}
                onChange={(e) => setNewSlot({...newSlot, activity: e.target.value})}
                className={`w-full p-3 rounded-lg ${currentColors.input}`}
                placeholder="Ex: Activités dirigées"
                required
              />
            </div>

            <div>
              <label className={`block text-sm font-medium ${currentColors.text.secondary} mb-2`}>
                Lieu
              </label>
              <input
                type="text"
                value={newSlot.location}
                onChange={(e) => setNewSlot({...newSlot, location: e.target.value})}
                className={`w-full p-3 rounded-lg ${currentColors.input}`}
                placeholder="Ex: Salle principale"
                required
              />
            </div>

            <div>
              <label className={`block text-sm font-medium ${currentColors.text.secondary} mb-2`}>
                Nombre d'enfants
              </label>
              <input
                type="number"
                value={newSlot.attendees}
                onChange={(e) => setNewSlot({...newSlot, attendees: parseInt(e.target.value)})}
                className={`w-full p-3 rounded-lg ${currentColors.input}`}
                min="0"
                max={classRoomInfo?.capacity || 20}
                required
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className={`flex-1 py-3 px-4 rounded-lg ${currentColors.button.secondary} font-medium`}
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                className={`flex-1 py-3 px-4 rounded-lg ${currentColors.button.primary} font-medium flex items-center justify-center gap-2`}
              >
                <Save className="w-4 h-4" />
                Ajouter
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Week Navigation */}
      <div className={`${currentColors.card} ${currentColors.border} border rounded-2xl p-6 shadow-lg`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Calendar className={`w-6 h-6 ${currentColors.text.accent}`} />
            <div>
              <h2 className={`text-xl font-bold ${currentColors.text.primary}`}>
                Planning hebdomadaire
              </h2>
              <p className={`${currentColors.text.secondary}`}>
                Semaine du {weekDates[0]?.toLocaleDateString('fr-FR')} au {weekDates[6]?.toLocaleDateString('fr-FR')}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={() => navigateWeek(-1)}
              className={`p-2 rounded-lg ${currentColors.button.secondary} ${currentColors.hover}`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setSelectedWeek(new Date())}
              className={`px-4 py-2 rounded-lg ${currentColors.button.secondary} font-medium`}
            >
              Aujourd'hui
            </button>
            <button
              onClick={() => navigateWeek(1)}
              className={`p-2 rounded-lg ${currentColors.button.secondary} ${currentColors.hover}`}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => setShowAddModal(true)}
              className={`px-4 py-2 rounded-lg ${currentColors.button.primary} font-medium flex items-center gap-2 ml-4`}
            >
              <Plus className="w-4 h-4" />
              Ajouter
            </button>
          </div>
        </div>
      </div>

      {/* Weekly Schedule Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {scheduleData.map((daySchedule) => (
          <div key={daySchedule.id} className={`${currentColors.card} ${currentColors.border} border rounded-2xl p-6 shadow-lg`}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${currentColors.category[classRoomInfo?.category]}`} />
                <h3 className={`text-lg font-bold ${currentColors.text.primary}`}>
                  {daySchedule.day}
                </h3>
              </div>
              <span className={`text-sm ${currentColors.text.secondary} bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-lg`}>
                {daySchedule.timeSlots.length} créneaux
              </span>
            </div>

            <div className="space-y-3">
              {daySchedule.timeSlots.map((slot) => (
                <div 
                  key={slot.id} 
                  className={`p-4 rounded-xl border-l-4 ${getActivityColor(slot.activity)} ${currentColors.hover} transition-all duration-200`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4" />
                      <span className="font-semibold text-sm">
                        {slot.startTime} - {slot.endTime}
                      </span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <button className={`p-1 rounded ${currentColors.button.secondary} opacity-70 hover:opacity-100`}>
                        <Edit3 className="w-3 h-3" />
                      </button>
                      <button className={`p-1 rounded ${currentColors.button.danger} opacity-70 hover:opacity-100`}>
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                  
                  <h4 className="font-medium mb-2">{slot.activity}</h4>
                  
                  <div className="flex items-center justify-between text-xs opacity-75">
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-3 h-3" />
                      <span>{slot.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="w-3 h-3" />
                      <span>{slot.attendees} enfants</span>
                    </div>
                  </div>
                </div>
              ))}
              
              {daySchedule.timeSlots.length === 0 && (
                <div className={`p-6 text-center ${currentColors.text.secondary} border-2 border-dashed ${currentColors.border} rounded-xl`}>
                  <Activity className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p>Aucun créneau planifié</p>
                  <button 
                    onClick={() => setShowAddModal(true)}
                    className={`mt-2 text-sm ${currentColors.text.accent} hover:underline`}
                  >
                    Ajouter un créneau
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          {
            label: "Total créneaux",
            value: scheduleData.reduce((acc, day) => acc + day.timeSlots.length, 0),
            icon: Calendar,
            color: "bg-blue-100 text-blue-800"
          },
          {
            label: "Heures planifiées",
            value: "32h",
            icon: Clock,
            color: "bg-green-100 text-green-800"
          },
          {
            label: "Activités uniques",
            value: new Set(scheduleData.flatMap(day => day.timeSlots.map(slot => slot.activity))).size,
            icon: Activity,
            color: "bg-purple-100 text-purple-800"
          },
          {
            label: "Participation moyenne",
            value: `${Math.round(scheduleData.flatMap(day => day.timeSlots).reduce((acc, slot) => acc + slot.attendees, 0) / scheduleData.flatMap(day => day.timeSlots).length)} enfants`,
            icon: Users,
            color: "bg-orange-100 text-orange-800"
          }
        ].map((stat, index) => (
          <div key={index} className={`${currentColors.card} ${currentColors.border} border rounded-2xl p-4 shadow-lg`}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`${currentColors.text.secondary} text-sm font-medium`}>
                  {stat.label}
                </p>
                <p className={`${currentColors.text.primary} text-xl font-bold mt-1`}>
                  {stat.value}
                </p>
              </div>
              <div className={`p-2 rounded-xl ${theme === 'dark' ? stat.color.replace('100', '900/40').replace('800', '300') : stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {showAddModal && <AddSlotModal />}
    </div>
  );
};

export default Schedule;