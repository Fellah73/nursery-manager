"use client";

import { motion } from "framer-motion";
import { Clock, Coffee, Moon, Sun } from "lucide-react";

const ProgramsSection = () => {
  const programs = [
    {
      icon: Sun,
      title: "Matinée",
      time: "08:00 - 12:00",
      description: "Programme du matin avec activités d'éveil, jeux éducatifs et collation",
      color: "from-amber-400 to-orange-500",
      bgColor: "bg-gradient-to-br from-amber-50 to-orange-50",
      borderColor: "border-amber-300",
    },
    {
      icon: Coffee,
      title: "Après-midi",
      time: "13:00 - 17:00",
      description: "Activités créatives, sieste, goûter et jeux en plein air",
      color: "from-cyan-400 to-blue-500",
      bgColor: "bg-gradient-to-br from-cyan-50 to-blue-50",
      borderColor: "border-cyan-300",
    },
    {
      icon: Moon,
      title: "Journée Complète",
      time: "08:00 - 17:00",
      description: "Programme complet incluant tous les repas, activités et temps de repos",
      color: "from-purple-400 to-pink-500",
      bgColor: "bg-gradient-to-br from-purple-50 to-pink-50",
      borderColor: "border-purple-300",
    },
  ];

  return (
    <section id="programs" className="py-20 bg-white relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute -top-20 -left-20 w-96 h-96 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full blur-3xl opacity-30"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-20 -right-20 w-96 h-96 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-full blur-3xl opacity-30"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full text-purple-600 font-semibold text-sm mb-4"
          >
            🕐 Nos horaires
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Programmes
            </span>
            <br />
            <span className="text-gray-800">& Horaires</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Choisissez le programme qui convient le mieux à votre famille
          </p>
        </motion.div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {programs.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative group cursor-default"
            >
              {/* Card */}
              <div className={`${program.bgColor} rounded-3xl p-8 border-4 border-dashed ${program.borderColor} relative overflow-hidden h-full`}>
                {/* Shine Effect on Hover */}
                <motion.div
                  initial={{ x: "-100%", opacity: 0 }}
                  whileHover={{ x: "100%", opacity: 0.2 }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent skew-x-12"
                />

                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${program.color} flex items-center justify-center mb-6 shadow-xl`}
                >
                  <program.icon className="w-10 h-10 text-white" strokeWidth={2} />
                </motion.div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  {program.title}
                </h3>
                
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-5 h-5 text-gray-500" />
                  <span className={`text-lg font-bold bg-gradient-to-r ${program.color} bg-clip-text text-transparent`}>
                    {program.time}
                  </span>
                </div>

                <p className="text-gray-600 leading-relaxed">
                  {program.description}
                </p>

                {/* Decorative Corner */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  className={`absolute -bottom-8 -right-8 w-24 h-24 bg-gradient-to-br ${program.color} rounded-full opacity-10 blur-xl`}
                />
              </div>

              {/* Floating Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 + 0.3, type: "spring" }}
                className="absolute -top-3 -right-3 bg-white rounded-full p-2 shadow-lg"
              >
                <span className="text-2xl">
                  {index === 0 ? "☀️" : index === 1 ? "🌤️" : "🌙"}
                </span>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="bg-gradient-to-r from-purple-100 via-pink-100 to-blue-100 rounded-3xl p-8 text-center"
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            Besoin d'un programme personnalisé ?
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Nous comprenons que chaque famille a des besoins uniques. N'hésitez pas à nous 
            contacter pour discuter d'un programme sur mesure adapté à votre situation.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full font-bold shadow-xl hover:shadow-2xl transition-shadow"
          >
            Discuter avec nous
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default ProgramsSection;
