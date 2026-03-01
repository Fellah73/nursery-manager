"use client";

import { motion } from "framer-motion";
import { Heart, Shield, Sparkles, Utensils } from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      icon: Sparkles,
      title: "Apprentissage Joyeux",
      description:
        "Des activités créatives et éducatives adaptées à chaque âge pour stimuler la curiosité naturelle des enfants.",
      color: "from-yellow-400 to-amber-500",
      bgColor: "bg-yellow-50",
      iconBg: "bg-yellow-100",
    },
    {
      icon: Shield,
      title: "Environnement Sécurisé",
      description:
        "Un espace entièrement sécurisé avec surveillance constante et équipements adaptés pour la tranquillité d'esprit des parents.",
      color: "from-blue-400 to-cyan-500",
      bgColor: "bg-blue-50",
      iconBg: "bg-blue-100",
    },
    {
      icon: Utensils,
      title: "Nutrition Saine",
      description:
        "Des repas équilibrés et savoureux préparés quotidiennement avec des ingrédients frais et de qualité.",
      color: "from-green-400 to-emerald-500",
      bgColor: "bg-green-50",
      iconBg: "bg-green-100",
    },
    {
      icon: Heart,
      title: "Équipe Attentionnée",
      description:
        "Des éducateurs qualifiés et passionnés qui accompagnent chaque enfant avec bienveillance et professionnalisme.",
      color: "from-pink-400 to-rose-500",
      bgColor: "bg-pink-50",
      iconBg: "bg-pink-100",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="features"
      className="py-20 bg-pink-50 relative overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-full blur-3xl opacity-50" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Pourquoi Choisir
            </span>
            <br />
            <span className="text-gray-800">Crèche El Amel ?</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Nous offrons bien plus qu'une garde d'enfants, nous créons un
            environnement où chaque enfant peut s'épanouir pleinement.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{
                y: -10,
                transition: { duration: 0.3 },
              }}
              className={`${feature.bgColor} rounded-3xl p-8 relative overflow-hidden group cursor-default`}
            >
              {/* Gradient Overlay on Hover */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 0.1 }}
                className={`absolute inset-0 bg-gradient-to-br ${feature.color}`}
              />

              {/* Icon */}
              <motion.div
                whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.1 }}
                transition={{ duration: 0.5 }}
                className={`${feature.iconBg} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg relative z-10`}
              >
                <feature.icon
                  className={`w-8 h-8 bg-gradient-to-br ${feature.color} bg-clip-text text-transparent`}
                  strokeWidth={2.5}
                />
              </motion.div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* Decorative Circle */}
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className={`absolute -bottom-10 -right-10 w-32 h-32 bg-gradient-to-br ${feature.color} rounded-full opacity-20 blur-xl`}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full font-bold shadow-xl hover:shadow-2xl transition-shadow"
          >
            Découvrir tous nos services
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
