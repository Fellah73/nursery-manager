import { useUser } from "@/contexts/UserContext";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import MealCard from "./MealsCard";
import {
  containerVariants,
  mealsFeatures,
  mockMeals,
  sectionStats,
} from "./landingStaticData";

const MealsSection = ({ setCurrentSection }) => {
  const { user } = useUser();
  const meals = mockMeals;

  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.2 });

  useEffect(() => {
    if (isInView) {
      setCurrentSection("Meals");
    }
  }, [isInView]);

  return (
    <motion.section
      id="food"
      ref={ref}
      className="py-24 px-6 min-h-screen relative overflow-hidden"
      style={{ backgroundColor: "#fdf8f4" }}
    >
      {/* Soft background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 -right-32 w-80 h-80 bg-pink-100 rounded-full blur-[100px] opacity-50" />
        <div className="absolute -bottom-20 left-1/3 w-72 h-72 bg-violet-100 rounded-full blur-[100px] opacity-40" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-20 text-center">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black mb-4 text-gray-800"
          >
            Balanced{" "}
            <span
              className="relative inline-block"
              style={{
                background:
                  "linear-gradient(135deg, #f97316, #ec4899, #8b5cf6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Meals
            </span>
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1.5 w-24 mx-auto rounded-full mb-6"
            style={{
              background: "linear-gradient(90deg, #f97316, #ec4899, #8b5cf6)",
            }}
          />

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-gray-500 text-lg font-semibold max-w-2xl tracking-widest mx-auto leading-relaxed"
          >
            Each meal is carefully designed by our nutritional team to offer
            your children a healthy, varied and healthy diet delicious.
          </motion.p>
        </div>

        {/* Meals List */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col gap-y-20"
        >
          {/* Breakfast */}
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:pl-0">
            {/* breakfast card */}
            <div className="w-full lg:w-2/3">
              <MealCard meal={meals[0]} reverse={false} index={0} />
            </div>

            {/* Stats block */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="w-full lg:w-1/3 grid grid-cols-2 gap-6 py-10 border-y border-gray-200"
            >
              {sectionStats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="text-center"
                >
                  <div
                    className="text-3xl md:text-4xl font-black mb-1"
                    style={{
                      background: "linear-gradient(135deg, #f97316, #ec4899)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-gray-400 text-xs uppercase tracking-widest font-semibold">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Lunch */}
          <div className="flex flex-col lg:flex-row-reverse items-center gap-12">
            {/* lunch card */}
            <div className="w-full lg:w-2/3">
              <MealCard meal={meals[1]} reverse={true} index={1} />
            </div>

            {/* Info block */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="w-full lg:w-1/3 flex flex-col items-center justify-center space-y-8 gap-5"
            >
              {mealsFeatures.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.12 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className={`p-6 rounded-3xl bg-gradient-to-br overflow-hidden relative`}
                >
                  <div
                    className={`absolute -top-6 -right-6 w-24 h-24 rounded-full`}
                  />

                  <div className="flex flex-col items-center justify-center gap-4 relative z-10">
                    <div
                      className={`flex flex-row space-x-4 items-center justify-center flex-shrink-0`}
                    >
                      <item.icon
                        className={`size-8 ${item.text} `}
                        strokeWidth={2}
                      />
                      <h4
                        className={`font-black ${item.text} tracking-wider text-xl mb-1.5`}
                      >
                        {item.title}
                      </h4>
                    </div>
                    <div className="text-center">
                      <p className="text-gray-700 font-semibold text-lg tracking-wider leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Goûter */}
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* gouter card */}
            <div className="w-full lg:w-2/3">
              <MealCard meal={meals[2]} reverse={false} index={2} />
            </div>

            {/* CTA block */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="w-full lg:w-1/3 flex flex-col items-center justify-center space-y-3 gap-6"
            >
              <div className="text-center">
                <h4 className="font-black tracking-wider text-gray-800 text-3xl mb-3">
                  See the full menu
                </h4>
                <p className="text-gray-700 text-lg tracking-wider leading-relaxed">
                  Consult our detailed weekly menu with menus adapted to each
                  age group.
                </p>
              </div>
              <motion.a
                href={user ? "/dashboard/meals" : "/auth"}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-full text-white font-bold text-2xl tracking-wider shadow-lg transition-shadow hover:shadow-xl"
                style={{
                  background:
                    "linear-gradient(135deg, #f97316, #ec4899, #8b5cf6)",
                  boxShadow: "0 8px 24px rgba(249,115,22,0.3)",
                }}
              >
                See all meals
              </motion.a>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Wave Divider */}
      <div className="absolute bottom-0 left-0 right-0 -scale-x-100">
        <svg
          viewBox="0 0 1440 120"
          fill="#fdf4ff"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 0L60 10C120 20 240 40 360 45C480 50 600 40 720 35C840 30 960 30 1080 35C1200 40 1320 50 1380 55L1440 60V120H0V0Z"
            fill="#fdf4ff"
          />
        </svg>
      </div>
    </motion.section>
  );
};

export default MealsSection;
