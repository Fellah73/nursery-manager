import { useTheme } from "@/contexts/ThemeContext";
import { motion } from "framer-motion";
import { BabyIcon, Cake, ChevronRight, Users } from "lucide-react";
import { useState } from "react";
import { CgBoy, CgGirl } from "react-icons/cg";
import {
  cardVariants,
  formatDate,
  getAge,
  overviewColors,
} from "./overviewStaticData";

const ChildrenSnapshot = ({ data }) => {
  const { theme } = useTheme();
  const colors = overviewColors[theme];
  const [stats] = useState({
    total: data.total,
    homme: data.homme,
    girls: data.girls,
  });

  const [children] = useState(data.children || []);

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
            className={`p-3 rounded-2xl 
              bg-pink-400
            }`}
          >
            <BabyIcon className="size-8 text-white" />
          </div>
          <h3
            className={`text-xl tracking-widest font-semibold ${colors.text.primary}`}
          >
            Aperçu des Enfants
          </h3>
        </div>
        <a href="/dashboard/children" className="flex items-center">
          <ChevronRight className={`size-14 text-pink-400 ml-auto`} />
        </a>
      </div>

      {/* Stats */}
      <div className="flex flex-row items-center justify-between w-full gap-6 mb-6 px-4">
        {/* Total Children */}
        <div
          className={`flex flex-row items-center justify-center gap-x-4 ${
            theme === "dark" ? "text-emerald-300" : "text-emerald-700"
          } `}
        >
          <Users className={`size-7`} />
          <span className="text-lg font-bold tracking-widest">
            {stats.total} enfants
          </span>
        </div>

        {/* Total Boys */}
        <div
          className={`flex flex-row items-center justify-center gap-x-4 ${
            theme === "dark" ? "text-blue-300" : "text-blue-700"
          } `}
        >
          <CgBoy className={`size-7`} />
          <span className="text-lg font-bold tracking-widest">
            {stats.homme} garçons
          </span>
        </div>

        {/* Total Girls */}
        <div
          className={`flex flex-row items-center justify-center gap-x-4 ${
            theme === "dark" ? "text-pink-300" : "text-pink-700"
          } `}
        >
          <CgGirl className={`size-7`} />
          <span className="text-lg font-bold tracking-widest">
            {stats.girls} filles
          </span>
        </div>
      </div>

      {/* Children grid */}
      <div className="flex flex-col gap-y-2">
        {children.length === 0 ? (
          <p className={`col-span-2 text-center py-8 ${colors.text.secondary}`}>
            Aucun Enfant
          </p>
        ) : (
          children.map((child, index) => {
            return (
              <motion.div
                key={child.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.08 }}
                className={`grid grid-cols-3 items-center p-4 rounded-2xl border ${
                  theme === "dark" ? "border-gray-700" : "border-gray-200"
                } ${colors.bg}`}
              >
                {/* Image  */}
                <div className="flex flex-row items-center space-x-3 gap-2">
                  {/* Picture */}
                  <div className="relative hidden lg:block">
                    {child.profile_picture ? (
                      <img
                        src={child.profile_picture}
                        alt={`${child.full_name}`}
                        className="size-12 rounded-full object-cover ring-2 ring-white shadow-lg"
                      />
                    ) : (
                      <div
                        className={`size-12 rounded-full flex items-center justify-center ${
                          child.gender === "H" ? "bg-blue-400" : "bg-pink-300"
                        } ring-2 ring-white shadow-lg`}
                      >
                        {child.gender === "H" ? (
                          <CgBoy className={`size-8 text-white`} />
                        ) : (
                          <CgGirl className={`size-8 text-white`} />
                        )}
                      </div>
                    )}
                    <div
                      className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                        child.gender === "H" ? "bg-blue-500" : "bg-pink-500"
                      }`}
                    />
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

                {/* Age */}
                <div className="flex items-center justify-center p-2 gap-x-2">
                  <span
                    className={`px-3 py-1 rounded-full text-base ${
                      colors.age[getAge(child.birth_date ?? Date.now())]
                    } tracking-wider font-medium border `}
                  >
                    {getAge(child.birth_date ?? Date.now())} ans
                  </span>
                </div>

                {/* Birth Date */}
                <div className="flex items-center space-x-2 ml-auto">
                  <Cake className="size-6 text-pink-600" />
                  <span className={`font-medium ${colors.text.secondary}`}>
                    {formatDate(child.birth_date ?? Date.now())}
                  </span>
                </div>
              </motion.div>
            );
          })
        )}
      </div>
    </motion.div>
  );
};

export default ChildrenSnapshot;
