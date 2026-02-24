import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { AnimatePresence, motion } from "framer-motion";
import { Cake, Calendar, Clock9, X } from "lucide-react";
import { useEffect, useState } from "react";
import { CgBoy, CgGirl } from "react-icons/cg";
import { categories, modalVariants } from "./EventsStaticData";
import config from "@/config/environment";

const BirthdayList = ({ allBirthdays, currentColors }) => {
  return (
    <div className="relative">
      <AnimatePresence>
        {allBirthdays.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className={`z-50 w-80 rounded-2xl shadow-2xl border ${currentColors.border} ${currentColors.card} overflow-hidden max-h-60 overflow-y-auto`}
          >
            {allBirthdays &&
              allBirthdays.length > 0 &&
              allBirthdays.map((birthday) => {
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

const SoonestBirthdaysModal = ({ isOpen, onClose, currentColors }) => {
  const { theme } = useTheme();
  const { user: currentUser } = useUser();

  const [soonestBirthdays, setSoonestBirthdays] = useState([]);
  const [soonestBirthdaysByCategory, setSoonestBirthdaysByCategory] = useState({
    BEBE: [],
    PETIT: [],
    MOYEN: [],
    GRAND: [],
  });
  const [months, setMonths] = useState("1");

  const [isLoading, setIsLoading] = useState(false);

  // fetch birthdays
  useEffect(() => {
    const getSoonestBirthdays = async () => {
      try {
        const response = await fetch(
          `${config.apiUrl}/events/upcoming-birthdays?range=${months}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
            credentials: "include",
          }
        );

        if (!response.ok) {
          throw new Error("Network response was not ok");
        }

        const data = await response.json();
        if (data.success) {
          setSoonestBirthdays(data.birthdays || []);
        } else {
          console.error("Failed to fetch soonest birthdays:", data.message);
        }
      } catch (error) {
        console.error("Error fetching soonest birthdays:", error);
      }
    };
    getSoonestBirthdays();
  }, [currentUser, months]);

  // filter birthdays by category
  useEffect(() => {
    if (!soonestBirthdays || soonestBirthdays.length === 0) return;
    const groupedBirthdays = {
      BEBE: [],
      PETIT: [],
      MOYEN: [],
      GRAND: [],
    };
    soonestBirthdays.forEach((birthday) => {
      if (birthday.category) {
        groupedBirthdays[birthday.category].push(birthday);
      }
    });
    setSoonestBirthdaysByCategory(groupedBirthdays);
  }, [soonestBirthdays]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(".select-container")) {
        // Fermer tous les selects ouverts
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleClose = () => {
    onClose();
  };

  return (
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
            className={`relative w-full max-w-3xl max-h-[700px] rounded-3xl shadow-2xl ${currentColors.bg} overflow-y-auto`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div
              className={`relative p-6 border-b ${
                theme === "dark" ? "border-gray-700/50" : "border-gray-200/50"
              } overflow-hidden`}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-blue-500/10 to-purple-500/10 animate-pulse"></div>
              <div className="relative flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className={`p-4 rounded-2xl ${
                      theme === "dark"
                        ? "bg-fuchsia-500 text-white"
                        : "bg-fuchsia-700 text-gray-800"
                    } shadow-lg`}
                  >
                    <Cake className="w-8 h-8 text-white" />
                  </motion.div>
                  <div>
                    <h2
                      className={`text-2xl font-bold ${
                        theme === "dark" ? "text-white" : "text-gray-900"
                      } flex items-center gap-2`}
                    >
                      Soonest Birthdays
                    </h2>
                    <p
                      className={`text-lg tracking-wider ${
                        theme === "dark" ? "text-gray-300" : "text-gray-600"
                      }`}
                    >
                      Alertez vous
                    </p>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleClose}
                  disabled={isLoading}
                  className={`p-3 rounded-2xl transition-all duration-200 ${
                    theme === "dark"
                      ? "bg-gray-700 hover:bg-gray-600 text-gray-300"
                      : "bg-gray-100 hover:bg-gray-200 text-gray-600"
                  } disabled:opacity-50`}
                >
                  <X className="w-6 h-6" />
                </motion.button>
              </div>
            </div>

            <div
              className="p-6 space-y-8 flex flex-col justify-center items-center transition-all duration-300 font-medium appearance-none cursor-pointer
                          "
            >
              {isOpen && (
                <>
                  {/* Range par mois */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <label
                      className={`block items-center justify-center text-base font-bold tracking-wide mb-3 ${currentColors.text.primary} flex items-center gap-2`}
                    >
                      <Calendar className="size-8 mr-4" />
                      Range de mois
                    </label>
                    <div
                      className={`p-4 rounded-xl flex flex-row items-center justify-center space-x-3 ${currentColors.card} border ${currentColors.border} ${currentColors.text.secondary} `}
                    >
                      <Clock9 className={`size-7 mr-4`} />
                      <motion.select
                        whileFocus={{ scale: 1.02 }}
                        value={months}
                        onChange={(e) => setMonths(e.target.value)}
                        className={`w-64 py-4 text-lg font-bold`}
                        disabled={isLoading}
                      >
                        <option value="1">1 mois</option>
                        <option value="2">2 mois</option>
                        <option value="3">3 mois</option>
                        <option value="6">6 mois</option>
                        <option value="12">une année</option>
                      </motion.select>
                    </div>
                  </motion.div>

                  {/* Birthdays List By Catégorie */}
                  <div className="w-full grid grid-cols-1 items-center justify-center md:grid-cols-2 gap-4">
                    {Object.entries(soonestBirthdaysByCategory).map(
                      ([category]) => {
                        const CategoryIcon = categories.find(
                          (c) => c.value === category
                        ).icon;

                        const categoryLabel = categories.find(
                          (c) => c.value === category
                        ).label;
                        return (
                          <div
                            key={category}
                            className="flex flex-col gap-2 items-center justify-center"
                          >
                            {/* Category Info */}
                            <div className="px-6 py-4">
                              <div className="flex items-center space-x-4">
                                <div className="relative hidden lg:block">
                                  <div
                                    className={`size-16 rounded-full flex items-center justify-center border ${currentColors.border} ${currentColors.category[category]} shadow-lg`}
                                  >
                                    <CategoryIcon className={`size-8`} />
                                  </div>
                                </div>
                                <div>
                                  <p
                                    className={`font-semibold tracking-widest text-lg ${currentColors.text.primary}`}
                                  >
                                    {categoryLabel}
                                  </p>
                                </div>
                              </div>
                            </div>

                            {/* Birthday List */}
                            {soonestBirthdaysByCategory[category].length > 0 ? (
                              <BirthdayList
                                allBirthdays={
                                  soonestBirthdaysByCategory[category]
                                }
                                theme={theme}
                                currentColors={currentColors}
                              />
                            ) : (
                              <p
                                className={`text-lg tracking-widest font-medium ${currentColors.text.secondary}`}
                              >
                                Aucun anniversaire prévu
                              </p>
                            )}
                          </div>
                        );
                      }
                    )}
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SoonestBirthdaysModal;
