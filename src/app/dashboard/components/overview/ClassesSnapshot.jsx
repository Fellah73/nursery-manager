import { useTheme } from "@/contexts/ThemeContext";
import { motion } from "framer-motion";
import { ChevronRight, School, Users } from "lucide-react";
import { useState } from "react";
import { BiSolidCategory } from "react-icons/bi";
import { FaRegBuilding } from "react-icons/fa";
import { MdGroups2 } from "react-icons/md";
import {
  cardVariants,
  getCategoryIcon,
  getRatioIcon,
  getRationString,
  overviewColors,
} from "./overviewStaticData";

const ClassesSnapshot = ({ data }) => {
  const { theme } = useTheme();
  const colors = overviewColors[theme];
  const [classes] = useState(data.classes || []);
  const [stats] = useState({
    total: data.total,
    with: data.with,
    without: data.without,
  });

  console.log("Classes Data:", data);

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
            className={`p-3 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600`}
          >
            <School className="size-8 text-white" />
          </div>
          <h3
            className={`text-xl font-semibold tracking-widest ${colors.text.primary}`}
          >
            Aperçu des Classes
          </h3>
        </div>
        <a href="/dashboard/classes" className="flex items-center">
          <ChevronRight className={`size-14 text-emerald-400 ml-auto`} />
        </a>
      </div>

      {/* Stats */}
      <div className="flex flex-row items-center justify-between w-full gap-6 mb-6 px-4">
        {/* Total Classes */}
        <div
          className={`flex flex-row items-center justify-center gap-x-4 ${
            theme === "dark" ? "text-emerald-300" : "text-emerald-700"
          } `}
        >
          <FaRegBuilding className={`size-7`} />
          <span className="text-lg font-bold tracking-widest">
            {stats.total} classes
          </span>
        </div>

        {/* Total Categories */}
        <div
          className={`flex flex-row items-center justify-center gap-x-4 ${
            theme === "dark" ? "text-red-300" : "text-red-700"
          } `}
        >
          <BiSolidCategory className={`size-7`} />
          <span className="text-lg font-bold tracking-widest">
            4 catégories
          </span>
        </div>

        {/* Total Classes avec assignments */}
        <div
          className={`flex flex-row items-center justify-center gap-x-4 ${
            theme === "dark" ? "text-blue-300" : "text-blue-700"
          } `}
        >
          <MdGroups2 className={`size-7`} />
          <span className="text-lg font-bold tracking-widest">
            {stats.with} actives
          </span>
        </div>
      </div>

      {/* Classes grid */}
      <div className="flex flex-col gap-y-2">
        {classes.length === 0 ? (
          <p className={`col-span-2 text-center py-8 ${colors.text.secondary}`}>
            Aucune Classe
          </p>
        ) : (
          classes.map((classRoom, index) => {
            const CategoryIcon = getCategoryIcon(classRoom.category);
            const CapacityIcon = getRatioIcon(
              classRoom._count.assignments,
              classRoom.capacity
            );

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.08 }}
                className={`grid grid-cols-3 items-center p-4 rounded-2xl border ${
                  theme === "dark" ? "border-gray-700" : "border-gray-200"
                } ${colors.bg}`}
              >
                {/* Classe Info */}
                <div className="flex flex-row items-center space-x-3 gap-2">
                  <div className="flex items-center space-x-4">
                    <div className="relative hidden lg:block">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          colors.category[classRoom.category]
                        } ring-2 ring-white shadow-lg`}
                      >
                        {classRoom.category && (
                          <CategoryIcon className={`size-8`} />
                        )}
                      </div>
                    </div>
                    <div>
                      <p className={`font-semibold ${colors.text.primary}`}>
                        {classRoom.name}
                      </p>
                      <p
                        className={`text-sm tracking-wider ${colors.text.secondary}`}
                      >
                        {classRoom.category}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Teacher Info */}
                <div className="flex items-center justify-center p-2 gap-x-2 ml-8">
                  <div className="flex items-center space-x-4">
                    <div className="relative hidden lg:block">
                      {classRoom.teacher.profile_picture ? (
                        <img
                          src={classRoom.teacher.profile_picture}
                          alt={`${classRoom.teacher.name} ${classRoom.teacher.familyName}`}
                          className="w-12 h-12 rounded-full object-cover ring-2 ring-white shadow-lg"
                        />
                      ) : (
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center ${
                            theme === "dark" ? "bg-gray-900" : "bg-pink-200"
                          } ring ring-white shadow-lg`}
                        >
                          <Users className={`w-6 h-6 ${colors.text.accent}`} />
                        </div>
                      )}
                      <div
                        className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                          classRoom.teacher.gender === "H"
                            ? "bg-blue-500"
                            : "bg-pink-500"
                        }`}
                      />
                    </div>
                    <div>
                      <p className={`font-semibold ${colors.text.primary}`}>
                        {classRoom.teacher.name} {classRoom.teacher.familyName}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Enfants assignés */}
                <div className="flex items-center space-x-2 ml-auto">
                  <div className="flex items-center justify-start pl-8 space-x-5">
                    <div
                      className={`p-2 rounded-full ${
                        colors.capacity[
                          getRationString(
                            classRoom._count.assignments,
                            classRoom.capacity
                          )
                        ]
                      } border`}
                    >
                      <CapacityIcon className="size-6" />
                    </div>
                    <span
                      className={`font-semibold text-lg tracking-wide hidden lg:block ${colors.text.primary}`}
                    >
                      {classRoom._count.assignments}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </div>
    </motion.div>
  );
};

export default ClassesSnapshot;
