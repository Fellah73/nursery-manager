import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import {
  BiSolidCircle,
  BiSolidCircleHalf,
  BiSolidCircleQuarter,
  BiSolidCircleThreeQuarter,
} from "react-icons/bi";
import { CgBoy } from "react-icons/cg";

const ClassRoomSelector = ({
  value,
  onChange,
  error,
  disabled,
  theme,
  availableClassRooms,
  currentColors,
  classRoom,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectedClassRoom = availableClassRooms.find(
    (classRoom) => classRoom === value
  );

  const getRatioString = (assignments, capacity) => {
    const ratio = assignments / capacity;
    if (ratio == 0) return "EMPTY";
    if (ratio <= 0.25) return "QUARTER";
    if (ratio < 0.5 && ratio >= 0.25) return "HALF";
    if (ratio < 0.75 && ratio >= 0.5) return "THREE_QUARTER";
    if (ratio >= 0.75 && ratio <= 1) return "FULL";
  };

  const getCapacityIcon = (capacity) => {
    if (capacity <= 5) return BiSolidCircleQuarter;
    if (capacity <= 10 && capacity > 5) return BiSolidCircleHalf;
    if (capacity <= 15 && capacity > 10) return BiSolidCircleThreeQuarter;
    return BiSolidCircle;
  };

  const SelectedRatioIcon = getCapacityIcon(
    classRoom?._count?.assignments || 0
  );

  return (
    <div className="relative">
      {/* Selected Classroom Label */}
      <motion.div
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className={`w-full pl-12 pr-4 py-4 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${
          error
            ? "border-red-400 focus:border-red-500 bg-red-50 dark:bg-red-900/20"
            : "border-gray-200 dark:border-gray-600 hover:border-emerald-400 dark:hover:border-emerald-500 bg-white/80 dark:bg-gray-700/50"
        } ${disabled ? "opacity-50 cursor-not-allowed " : ""} 
         `}
        onClick={() => !disabled && setIsOpen(!isOpen)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {selectedClassRoom ? (
              <>
                <div className="flex flex-row items-center gap-x-2">
                  <div className="font-medium text-gray-800 dark:text-gray-200">
                    {selectedClassRoom.name}
                  </div>
                  <div className="flex items-center justify-start pl-8 space-x-5">
                    <div
                      className={`p-2 rounded-full ${
                        currentColors.capacity[
                          getRatioString(
                            selectedClassRoom._count.assignments,
                            selectedClassRoom.capacity
                          )
                        ]
                      } border`}
                    >
                      <SelectedRatioIcon className="size-6" />
                    </div>
                    <span
                      className={`font-medium text-lg tracking-wide hidden lg:block text-black`}
                    >
                      {selectedClassRoom.capacity -
                        selectedClassRoom._count.assignments -
                        1}
                    </span>
                    <CgBoy className="size-6 text-blue-500 dark:text-blue-400" />
                  </div>
                </div>
              </>
            ) : availableClassRooms.length > 0 ? (
              <span className="text-black">
                Sélectionner une salle de classe
              </span>
            ) : (
              <span className="text-black">
                Aucune salle de classe disponible
              </span>
            )}
          </div>
        </div>
      </motion.div>

      {/* Available Classrooms selection list */}
      <AnimatePresence>
        {isOpen && availableClassRooms.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="max-h-[250px] overflow-y-auto   absolute z-50 w-full mt-2 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-600 overflow-hidden"
          >
            {availableClassRooms &&
              availableClassRooms.length > 0 &&
              availableClassRooms.map((classRoom) => {
                const CapacityIcon = getCapacityIcon(
                  classRoom._count.assignments
                );

                {
                  /* classroom option */
                }
                return (
                  <motion.div
                    key={classRoom.id}
                    whileHover={{
                      backgroundColor: theme === "dark" ? "#374151" : "#f9fafb",
                    }}
                    className="p-4 cursor-pointer border-b border-gray-100 dark:border-gray-700 last:border-b-0 hover:bg-emerald-50 dark:hover:bg-emerald-900/20"
                    onClick={() => {
                      onChange(classRoom);
                      setIsOpen(false);
                    }}
                  >
                    <div className="flex flex-row px-4 justify-center items-center pl-8 gap-x-4">
                      <div className="font-semibold text-gray-800 dark:text-gray-200">
                        {classRoom.name}
                      </div>
                      <div className="flex items-center justify-start pl-8 space-x-5">
                        <div
                          className={`p-2 rounded-full ${
                            currentColors.capacity[
                              getRatioString(
                                classRoom._count.assignments,
                                classRoom.capacity
                              )
                            ]
                          } border`}
                        >
                          <CapacityIcon className="size-6" />
                        </div>
                        <span
                          className={`font-semibold text-lg text-blue-500 tracking-wide hidden lg:block `}
                        >
                          {classRoom.capacity - classRoom._count.assignments}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ClassRoomSelector;
