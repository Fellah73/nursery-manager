import { useTheme } from "@/contexts/ThemeContext";
import { motion } from "framer-motion";
import { Cake, ChevronRight } from "lucide-react";
import { useState } from "react";
import { CgBoy, CgGirl } from "react-icons/cg";
import {
  cardVariants,
  getAge,
  getDaysUntil,
  overviewColors,
} from "./overviewStaticData";

const SoonestBirthdays = ({ data }) => {
  const { theme } = useTheme();
  const colors = overviewColors[theme];
  const [birthdayList] = useState(data || []);

  const stats = {
    today: birthdayList.filter((b) => getDaysUntil(b.birth_date) === 0).length,
    thisWeek: birthdayList.filter((b) => getDaysUntil(b.birth_date) <= 7)
      .length,
    thisMonth: birthdayList.filter((b) => getDaysUntil(b.birth_date) <= 30)
      .length,
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      className={`rounded-3xl p-6 ${colors.card} ${colors.cardHover}`}
    >
      {/* Header & Navigation */}
      <div className="flex flex-row items-center justify-between w-full gap-3 mb-6">
        <div className="flex flex-row items-center gap-3">
          <div
            className={`p-3 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-600`}
          >
            <Cake className="size-8 text-white" />
          </div>
          <h3
            className={`text-xl font-semibold tracking-widest ${colors.text.primary}`}
          >
            Prochains Anniversaires
          </h3>
        </div>
        <a href="/dashboard/events" className="flex items-center">
          <ChevronRight className={`size-14 text-pink-400 ml-auto`} />
        </a>
      </div>

      {/* Stats */}
      <div className="flex flex-row items-center justify-between w-full gap-6 mb-6 px-4">
        {/* Today */}
        <div
          className={`flex flex-col items-center justify-center gap-y-1 ${
            theme === "dark" ? "text-pink-300" : "text-pink-700"
          }`}
        >
          <span className="text-3xl font-bold tracking-widest">
            {stats.today}
          </span>
          <span className="text-xs font-medium">Aujourd'hui</span>
        </div>

        {/* This Week */}
        <div
          className={`flex flex-col items-center justify-center gap-y-1 ${
            theme === "dark" ? "text-purple-300" : "text-purple-700"
          }`}
        >
          <span className="text-3xl font-bold tracking-widest">
            {stats.thisWeek}
          </span>
          <span className="text-xs font-medium">Cette semaine</span>
        </div>

        {/* This Month */}
        <div
          className={`flex flex-col items-center justify-center gap-y-1 ${
            theme === "dark" ? "text-amber-300" : "text-amber-700"
          }`}
        >
          <span className="text-3xl font-bold tracking-widest">
            {stats.thisMonth}
          </span>
          <span className="text-xs font-medium">Ce mois</span>
        </div>
      </div>

      {/* Birthdays grid */}
      <div className="flex flex-col gap-y-2">
        {birthdayList.length === 0 ? (
          <p className={`col-span-2 text-center py-8 ${colors.text.secondary}`}>
            Aucun anniversaire à venir
          </p>
        ) : (
          birthdayList.map((child, index) => {
            const daysUntil = getDaysUntil(child.birth_date);
            const nextAge = getAge(child.birth_date) + 1;

            return (
              <motion.div
                key={child.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.08 }}
                className={`grid grid-cols-3 items-center px-4 py-[13px] rounded-2xl border ${
                  daysUntil === 0
                    ? theme === "dark"
                      ? "border-pink-500 bg-pink-900/20"
                      : "border-pink-400 bg-pink-50"
                    : theme === "dark"
                    ? "border-gray-700"
                    : "border-gray-200"
                } ${daysUntil === 0 ? "" : colors.bg}`}
              >
                {/* Child Info */}
                <div className="flex flex-row items-center space-x-3 gap-2">
                  {/* Picture */}
                  <div className="relative hidden lg:block">
                    {child.profile_picture ? (
                      <img
                        src={child.profile_picture}
                        alt={child.full_name}
                        className="size-12 rounded-full object-cover ring-2 ring-pink-400 shadow-lg"
                      />
                    ) : (
                      <div
                        className={`size-12 rounded-full flex items-center justify-center ${
                          child.gender === "H" ? "bg-blue-400" : "bg-pink-300"
                        } ring-2 ring-pink-400 shadow-lg`}
                      >
                        {child.gender === "H" ? (
                          <CgBoy className="size-8 text-white" />
                        ) : (
                          <CgGirl className="size-8 text-white" />
                        )}
                      </div>
                    )}
                  </div>

                  {/* Full name */}
                  <p
                    className={`font-semibold text-base tracking-wider ${colors.text.primary}`}
                  >
                    {child.full_name.includes("_")
                      ? child.full_name.replace("_", " ")
                      : child.full_name}
                  </p>
                </div>

                {/* Next Age */}
                <div className="flex items-center justify-center p-2 gap-x-2">
                  <span
                    className={`px-4 py-1.5 rounded-full text-base font-semibold border ${colors.age[nextAge]}`}
                  >
                    {nextAge} ans
                  </span>
                </div>

                {/* Days Until / Date */}
                <div className="flex items-center space-x-2 ml-auto">
                  {daysUntil === 0 ? (
                    <span
                      className={`px-4 py-1.5 rounded-full text-sm font-bold border animate-pulse ${
                        theme === "dark"
                          ? "bg-pink-500 text-white border-pink-400"
                          : "bg-pink-500 text-white border-pink-600"
                      }`}
                    >
                      Today
                    </span>
                  ) : daysUntil === 1 ? (
                    <span
                      className={`px-4 py-1.5 rounded-full text-sm font-bold border ${
                        theme === "dark"
                          ? "bg-amber-900/30 text-amber-300 border-amber-700"
                          : "bg-amber-100 text-amber-800 border-amber-300"
                      }`}
                    >
                      Tomorrow
                    </span>
                  ) : (
                    <span
                      className={`px-4 py-1.5 rounded-full text-sm font-bold border ${
                        theme === "dark"
                          ? "bg-purple-900/30 text-purple-300 border-purple-700"
                          : "bg-purple-100 text-purple-800 border-purple-300"
                      }`}
                    >
                      In {daysUntil} days
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })
        )}
      </div>
    </motion.div>
  );
};

export default SoonestBirthdays;
