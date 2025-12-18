import { categoryColors, categoryDescriptions } from "@/data/staticData";
import { motion } from "framer-motion";
import { Hand } from "lucide-react";

const ScheduledMenuCategoryCard = ({
  category,
  data,
  currentColors,
  theme,
  getClassCategoryIcon,
  onHandle,
  onSelect,
}) => {
  const CategoryIcon = getClassCategoryIcon(category);

  const colors = categoryColors[category][theme];

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 30,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        staggerChildren: 0.1,
      },
    },
    hover: {
      y: -8,
      scale: 1.02,
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
  };

  const imageVariants = {
    hidden: { scale: 1.1, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
    hover: {
      scale: 1.05,
      transition: { duration: 0.3 },
    },
  };

  const contentVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, delay: 0.2 },
    },
  };

  const buttonVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        delay: 0.7 + i * 0.1,
        ease: "easeOut",
      },
    }),
    hover: {
      scale: 1.05,
      transition: { duration: 0.2 },
    },
    tap: {
      scale: 0.95,
      transition: { duration: 0.1 },
    },
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      className={`${currentColors.card} ${currentColors.border} border-2 rounded-3xl overflow-hidden shadow-2xl ${currentColors.hover} transition-all duration-300`}
    >
      {/* Category Image */}
      <motion.div
        variants={imageVariants}
        className="relative h-48 lg:h-64 overflow-hidden"
      >
        <motion.div
          className={`absolute inset-0  opacity-90`}
          initial={{ opacity: 0.7 }}
          whileHover={{ opacity: 0.95 }}
          transition={{ duration: 0.3 }}
        />
        <motion.img
          src={`/dashboard/meals/programme/${category.toUpperCase()}.png`}
          alt={`Catégorie ${category}`}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = "/placeholder-category.png";
          }}
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.5 }}
        />
        {/* Image Status */}
        <motion.div
          className="absolute top-4 right-4"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
        >
          {(!data || data?.count === 0) && (
            <span className="px-4 py-2 bg-amber-500/90 text-white text-base tracking-wider font-bold rounded-full backdrop-blur-sm shadow-lg">
              Aucun repas
            </span>
          )}
        </motion.div>
      </motion.div>

      {/* Card Content */}
      <motion.div variants={contentVariants} className="p-6">
        <div className="flex justify-between items-center mb-2">
          {/* Icon & Name */}
          <motion.div
            className="flex flex-col space-y-3"
            whileHover={{ x: 5 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              className={`p-3 rounded-2xl ${colors.iconBg} shadow-lg w-fit`}
              whileHover={{ rotate: 5, scale: 1.1 }}
              transition={{ duration: 0.3 }}
            >
              <CategoryIcon className={`w-8 h-8 ${colors.iconColor}`} />
            </motion.div>
            <div>
              <motion.h3
                className={`text-2xl font-bold ${colors.nameColor}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                {category}
              </motion.h3>
            </div>
          </motion.div>

          {/* Description */}
          <motion.div
            className="max-w-xs"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <p
              className={`text-base md:text-lg ${currentColors.text.secondary} leading-relaxed`}
            >
              {categoryDescriptions[category]}
            </p>
          </motion.div>
        </div>
        {/* Progression & Actions */}
        <div className="flex items-center justify-between pl-2">
          {/* Progression bar */}
          <motion.div
            className="mb-2 flex flex-col w-[50%] items-start justify-center py-2 space-y-2"
            variants={contentVariants}
          >
            {/* Scheduled Menus */}
            <motion.span
              className={`text-lg lg:text-xl font-bold tracking-widest ${colors.nameColor}`}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7, type: "spring" }}
            >
              {data?.count ?? 0} Menu Programmés
            </motion.span>
          </motion.div>

          {/* Boutons */}
          <div className="flex space-x-3">
            <motion.button
              custom={0}
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
              className={` flex items-center justify-center p-3 ${colors.iconBg} rounded-xl transition-all duration-200`}
              onClick={() => {
                onSelect();
                onHandle();
              }}
            >
              <Hand className={`size-5 ${colors.iconColor}`} />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ScheduledMenuCategoryCard;
