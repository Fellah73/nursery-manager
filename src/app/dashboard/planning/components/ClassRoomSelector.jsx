import { Frown } from "lucide-react";
import { useState } from "react";
import { FaPeopleGroup, FaPeopleRobbery } from "react-icons/fa6";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, School, User } from "lucide-react";
import React from "react";
import { categoryOptions } from "./planningStaticData";

const ClassRoomSelect = ({
  value,
  onChange,
  error,
  disabled,
  theme,
  availableClassRooms,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectedClassRoom = availableClassRooms.find(
    (room) => room.id === value
  );

  const getClassRoomIcon = (category) => {
    const categoryOption = categoryOptions.find(
      (option) => option.value === category
    );
    return categoryOption ? categoryOption.icon : null;
  };

  const getClassRoomBgColor = (category) => {
    const categoryOption = categoryOptions.find(
      (option) => option.value === category
    );
    return categoryOption
      ? categoryOption.bgColor
      : "bg-gray-200 dark:bg-gray-700";
  };

  const getClassRoomTextColor = (category) => {
    const categoryOption = categoryOptions.find(
      (option) => option.value === category
    );
    return categoryOption
      ? categoryOption.color
      : "text-gray-500 dark:text-gray-400";
  };

  const getInCareIcon = (childInCare) => {
    if (childInCare === 0) return Frown;
    if (childInCare > 0 && childInCare < 5) {
      return User;
    } else if (childInCare >= 5 && childInCare < 10) {
      return FaPeopleRobbery;
    } else {
      return FaPeopleGroup;
    }
  };

  const getInCareTextColor = (childInCare) => {
    if (childInCare === 0) return "text-gray-500";
    if (childInCare > 0 && childInCare < 5) {
      return "text-yellow-500";
    } else if (childInCare >= 5 && childInCare < 10) {
      return "text-green-500";
    } else {
      return "text-blue-500";
    }
  };

  return (
    <div className="relative">
      <motion.div
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className={`w-full pl-12 pr-4 py-3 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${
          error
            ? "border-red-400 focus:border-red-500 bg-red-50 dark:bg-red-900/20"
            : "border-gray-200 dark:border-gray-600 hover:border-emerald-400 dark:hover:border-emerald-500 bg-white/80 dark:bg-gray-700/50"
        } ${disabled ? "opacity-50 cursor-not-allowed " : ""} 
         ${
           availableClassRooms.length === 0 && "pointer-events-none opacity-60"
         } `}
        onClick={() => !disabled && setIsOpen(!isOpen)}
      >
        {!selectedClassRoom && (
          <School className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {selectedClassRoom ? (
              <>
                <div className="relative flex-shrink-0 items-center justify-center">
                  {getClassRoomIcon(selectedClassRoom.category) ? (
                    <div
                      className={`${getClassRoomBgColor(
                        selectedClassRoom.category
                      )} rounded-lg flex items-center justify-center p-2`}
                    >
                      {React.createElement(
                        getClassRoomIcon(selectedClassRoom.category),
                        {
                          className: `size-10 ${getClassRoomTextColor(
                            selectedClassRoom.category
                          )}`,
                        }
                      )}
                    </div>
                  ) : (
                    " "
                  )}
                </div>{" "}
                <div className="ml-4 items-center justify-center flex flex-col gap-y-2">
                  {/* name, age range */}
                  <div className="flex flex-row justify-center gap-x-5 items-center">
                    <span className="font-medium text-gray-800 dark:text-gray-200">
                      {selectedClassRoom.name}{" "}
                    </span>
                    <span className="text-sm text-gray-700 dark:text-gray-400">
                      {selectedClassRoom.ageMin} - {selectedClassRoom.ageMax}{" "}
                      ans
                    </span>
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded-full ${getClassRoomBgColor(
                        selectedClassRoom.category
                      )}`}
                    >
                      {selectedClassRoom.category}
                    </span>
                  </div>
                  <div className="flex flex-row gap-x-3 items-center">
                    {getInCareIcon(selectedClassRoom._count.assignments) && (
                      <div
                        className={`rounded-lg flex items-center justify-center p-2`}
                      >
                        {React.createElement(
                          getInCareIcon(selectedClassRoom._count.assignments),
                          {
                            className: `size-5 ${getInCareTextColor(
                              selectedClassRoom._count.assignments
                            )}`,
                          }
                        )}
                      </div>
                    )}
                    <span className="text-sm text-gray-700 dark:text-gray-400">
                      {selectedClassRoom._count.assignments} Enfants
                    </span>
                  </div>
                </div>
              </>
            ) : availableClassRooms.length > 0 ? (
              <span className="text-black">Sélectionner une classe</span>
            ) : (
              <span className="text-black">Aucune classe disponible</span>
            )}
          </div>

          <ChevronDown
            className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </div>
      </motion.div>

      <AnimatePresence>
        {isOpen && availableClassRooms.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="absolute z-50 w-full mt-2 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-600 overflow-hidden max-h-60 overflow-y-auto"
          >
            {availableClassRooms &&
              availableClassRooms.length > 0 &&
              availableClassRooms.map((classRoom) => (
                <motion.div
                  key={classRoom.id}
                  whileHover={{
                    backgroundColor: theme === "dark" ? "#374151" : "#f9fafb",
                  }}
                  className="p-4 cursor-pointer border-b border-gray-100 dark:border-gray-700 last:border-b-0 hover:bg-emerald-50 dark:hover:bg-emerald-900/20"
                  onClick={() => {
                    onChange(classRoom.id);
                    setIsOpen(false);
                  }}
                >
                  <div className="flex items-center space-x-3 gap-x-5 px-4">
                    <div className="relative items-center justify-between flex">
                      {getClassRoomIcon(classRoom.category) ? (
                        <>
                          <div className="relative flex-shrink-0 items-center justify-center">
                            {getClassRoomIcon(classRoom.category) ? (
                              <div
                                className={`${getClassRoomBgColor(
                                  classRoom.category
                                )} rounded-lg flex items-center justify-center p-2`}
                              >
                                {React.createElement(
                                  getClassRoomIcon(classRoom.category),
                                  {
                                    className: `size-10 ${getClassRoomTextColor(
                                      classRoom.category
                                    )}`,
                                  }
                                )}
                              </div>
                            ) : (
                              " "
                            )}
                          </div>{" "}
                          <div className="ml-4 items-center justify-center flex flex-col gap-y-2">
                            {/* name, age range */}
                            <div className="flex flex-row justify-center gap-x-5 items-center">
                              <span className="font-medium text-gray-800 dark:text-gray-200">
                                {classRoom.name}{" "}
                              </span>
                              <span
                                className={`text-xs font-medium px-2 py-1 rounded-full ${getClassRoomBgColor(
                                  classRoom.category
                                )}`}
                              >
                                {classRoom.category}
                              </span>
                            </div>
                            <div className="flex flex-row gap-x-3 items-center">
                              {getInCareIcon(classRoom._count.assignments) && (
                                <div
                                  className={`rounded-lg flex items-center justify-center p-2`}
                                >
                                  {React.createElement(
                                    getInCareIcon(classRoom._count.assignments),
                                    {
                                      className: `size-5 ${getInCareTextColor(
                                        classRoom._count.assignments
                                      )}`,
                                    }
                                  )}
                                </div>
                              )}
                              <span className="text-sm text-gray-700 dark:text-gray-400">
                                {classRoom._count.assignments} Enfants
                              </span>
                            </div>
                          </div>
                        </>
                      ) : (
                        " "
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ClassRoomSelect;
