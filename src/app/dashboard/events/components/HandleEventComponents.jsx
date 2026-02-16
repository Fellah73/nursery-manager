import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BiSolidCategory } from "react-icons/bi";
import { CgBoy, CgGirl } from "react-icons/cg";
import { ChevronDown } from "lucide-react";
import { eventTypeOptions, eventsSectionColors } from "./EventsStaticData";
import { Baby } from "lucide-react";

export const CustomTypeEventSelect = ({
  value,
  onChange,
  error,
  disabled,
  event,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectedOption = eventTypeOptions.find(
    (option) => option.value === value
  );

  const previousOption = eventTypeOptions.find(
    (option) => option.value === event
  );

  return (
    <div className="relative">
      <motion.div
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className={`w-full pl-12 pr-4 py-4 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${
          error
            ? "border-red-400 focus:border-red-500 bg-red-50 dark:bg-red-900/20"
            : "border-gray-200 dark:border-gray-600 hover:border-emerald-400 dark:hover:border-emerald-500 bg-white/80 dark:bg-gray-700/50"
        } ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
        onClick={() => !disabled && setIsOpen(!isOpen)}
      >
        <BiSolidCategory className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {selectedOption ? (
              <>
                <selectedOption.icon
                  className={`w-5 h-5 ${selectedOption.color}`}
                />
                <span className="font-medium text-gray-800 dark:text-gray-200">
                  {selectedOption.label}
                </span>
              </>
            ) : (
              <>
                <previousOption.icon
                  className={`w-5 h-5 ${previousOption.color}`}
                />
                <span className="font-medium text-gray-800 dark:text-gray-200">
                  {previousOption.label || "Sélectionner un type"}
                </span>
              </>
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
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="absolute grid grid-cols-2 overflow-x-hidden overflow-y-auto z-50 w-full mt-2 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-600 overflow-hidden"
          >
            {eventTypeOptions.slice(0, 4).map((option) => (
              <motion.div
                key={option.value}
                whileHover={{
                  scale: 1.02,
                }}
                className={`p-4 cursor-pointer border-b ${
                  eventsSectionColors.light.eventType[option.value]
                } last:border-b-0`}
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
              >
                <div className="flex items-center space-x-3">
                  <option.icon className={`w-6 h-6`} />
                  <div>
                    <div className="font-semibold">{option.label}</div>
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

export const ChildSelect = ({
  value,
  onChange,
  error,
  disabled,
  availableChildren,
  currentColors,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectedChild = availableChildren.find((child) => child.id === value);

  return (
    <div className="relative">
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
        {!selectedChild && (
          <Baby className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {selectedChild ? (
              <>
                <div className="relative">
                  {selectedChild.profile_picture ? (
                    <img
                      src={selectedChild.profile_picture}
                      alt={`${selectedChild.full_name}`}
                      className="size-10 rounded-full object-cover border-2 border-gray-200 dark:border-gray-600"
                    />
                  ) : (
                    <div
                      className={`size-10 rounded-full flex items-center justify-center ${
                        selectedChild.gender === "H"
                          ? "bg-blue-400"
                          : "bg-pink-400"
                      } ring-2 ring-white shadow-lg`}
                    >
                      {selectedChild.gender === "H" ? (
                        <CgBoy className={`size-6 text-white`} />
                      ) : (
                        <CgGirl className={`size-6 text-white`} />
                      )}
                    </div>
                  )}
                  <div
                    className={`absolute -bottom-1 right-0 w-4 h-4 rounded-full border-2 border-white ${
                      selectedChild.gender === "H"
                        ? "bg-blue-500"
                        : "bg-pink-500"
                    }`}
                  />{" "}
                </div>
                <div>
                  <div className="font-medium text-gray-800 dark:text-gray-200">
                    {selectedChild.full_name}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {selectedChild.category &&
                      selectedChild.category.toLowerCase()}
                  </div>
                </div>
              </>
            ) : availableChildren.length > 0 ? (
              <span className="text-black">Sélectionner un enfant</span>
            ) : (
              <span className="text-black">Aucun enfant disponible</span>
            )}
          </div>

          <ChevronDown
            className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </div>
      </motion.div>

      {/* Dropdown des enfants disponibles */}
      <AnimatePresence>
        {isOpen && availableChildren.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className={`z-50 w-full rounded-2xl shadow-2xl border ${currentColors.border} ${currentColors.card} overflow-hidden max-h-60 overflow-y-auto`}
          >
            {availableChildren &&
              availableChildren.length > 0 &&
              availableChildren.map((birthday) => {
                const daysLeft = Math.ceil(
                  (new Date(birthday.birth_date).setFullYear(
                    new Date().getFullYear()
                  ) -
                    new Date()) /
                    (1000 * 60 * 60 * 24)
                );

                return (
                  <motion.div
                    key={birthday.id}
                    onClick={() => {
                      onChange(birthday.id);
                      setIsOpen(false);
                    }}
                    className={`p-4 cursor-pointer border-b ${currentColors.border} last:border-b-0 ${currentColors.card}`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="relative hidden lg:block">
                        {birthday.profile_picture ? (
                          <img
                            src={birthday.profile_picture}
                            alt={`${birthday.full_name}`}
                            className="w-12 h-12 rounded-full object-cover ring-2 ring-white shadow-lg"
                          />
                        ) : (
                          <div
                            className={`w-12 h-12 rounded-full flex items-center justify-center ${
                              birthday.gender === "H"
                                ? "bg-blue-400"
                                : "bg-pink-400"
                            } ring-2 ring-white shadow-lg`}
                          >
                            {birthday.gender === "H" ? (
                              <CgBoy className={`w-6 h-6 text-white`} />
                            ) : (
                              <CgGirl className={`w-6 h-6 text-white`} />
                            )}
                          </div>
                        )}
                        <div
                          className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                            birthday.gender === "H"
                              ? "bg-blue-400"
                              : "bg-pink-500"
                          }`}
                        />
                      </div>
                      <div>
                        <p
                          className={`font-semibold text-md ${currentColors.text.primary}`}
                        >
                          {birthday.full_name}
                        </p>
                        <p
                          className={`font-thin text-base ${currentColors.text.secondary}`}
                        >
                          {daysLeft < 0 ? "il y'a" : "dans"}{" "}
                          {Math.abs(daysLeft)} jours
                        </p>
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
