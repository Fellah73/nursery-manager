"use client";

import { useUser } from "@/contexts/UserContext";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import { cardVariants, containerVariants, features } from "./landingStaticData";

const FeaturesSection = ({ setCurrentSection }) => {
  const { nurseryProfile } = useUser();
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.3 });

  useEffect(() => {
    if (isInView) {
      setCurrentSection("Why Us");
    }
  }, [isInView]);

  return (
    <motion.section
      id="features"
      ref={ref}
      className="py-20 bg-gradient-to-b from-pink-50 via-purple-50 to-blue-50 relative overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-full blur-3xl opacity-50" />

      {/* Content Container */}
      <div className="max-w-7xl mx-auto px-6 relative z-10 mb-48">
        <div className="w-full flex flex-col justify-center items-center lg:flex-row lg:justify-between">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-start justify-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Why Choose{" "}
              </span>
              <span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                {nurseryProfile?.name} ?
              </span>
            </h2>
            <p className="text-gray-600 text-[18px] font-medium max-w-4xl mx-auto">
              We offer much more than childcare, we create a environment where
              every child can reach their full potential.
            </p>
          </motion.div>

          {/* Bottom CTA */}
          <motion.a
            href="#events"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="text-center lg:mb-12"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-4 text-xl tracking-wider bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full font-bold shadow-xl hover:shadow-2xl transition-shadow"
            >
              Discover Our Events
            </motion.button>
          </motion.a>
        </div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{
                y: -10,
                scale: 1.02,
                transition: { duration: 0.3 },
              }}
              className={`${feature.cardBg} rounded-3xl p-8 relative overflow-hidden group cursor-default shadow-lg hover:shadow-2xl transition-all`}
            >
              {/* Icon */}
              <motion.div
                whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.1 }}
                transition={{ duration: 0.5 }}
                className={`w-20 h-20 rounded-3xl ${feature.iconBg} flex items-center justify-center mb-6 shadow-xl relative z-10`}
              >
                <feature.icon
                  className="w-10 h-10 text-white"
                  strokeWidth={2.5}
                />
              </motion.div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-700 text-base font-medium tracking-wide leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Wave Divider */}
      <div className="absolute bottom-0 left-0 right-0 -scale-x-100">
        <svg
          viewBox="0 0 1440 120"
          fill="oklch(27.8% 0.033 256.848)"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 0L60 10C120 20 240 40 360 45C480 50 600 40 720 35C840 30 960 30 1080 35C1200 40 1320 50 1380 55L1440 60V120H0V0Z"
            fill="oklch(27.8% 0.033 256.848)"
          />
        </svg>
      </div>
    </motion.section>
  );
};

export default FeaturesSection;
