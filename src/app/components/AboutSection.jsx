"use client";

import { motion } from "framer-motion";
import { Award, Heart, Leaf, ShieldCheck } from "lucide-react";

const AboutSection = () => {
  const badges = [
    { icon: ShieldCheck, label: "Sécurité", color: "from-blue-400 to-cyan-500" },
    { icon: Award, label: "Éducation", color: "from-purple-400 to-pink-500" },
    { icon: Leaf, label: "Nutrition", color: "from-green-400 to-emerald-500" },
    { icon: Heart, label: "Bien-être", color: "from-rose-400 to-pink-500" },
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 relative overflow-hidden">
      {/* Decorative Elements */}
      <motion.div
        animate={{ rotate: 360, scale: [1, 1.2, 1] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute top-20 right-10 w-40 h-40 bg-gradient-to-br from-yellow-200 to-pink-200 rounded-full blur-3xl opacity-40"
      />
      <motion.div
        animate={{ rotate: -360, scale: [1, 1.3, 1] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-20 left-10 w-56 h-56 bg-gradient-to-br from-blue-200 to-purple-200 rounded-full blur-3xl opacity-40"
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main Circular Image */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="relative w-full aspect-square max-w-lg mx-auto"
            >
              {/* Blob Shape */}
              <div className="absolute inset-0 bg-gradient-to-br from-pink-300 via-purple-300 to-blue-300 rounded-[60%_40%_30%_70%/60%_30%_70%_40%] shadow-2xl overflow-hidden">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="text-6xl mb-4">👨‍👩‍👧‍👦</div>
                    <p className="text-lg font-semibold opacity-90">Éducateur & Enfant</p>
                  </div>
                </div>
              </div>

              {/* Floating Badge 1 */}
              <motion.div
                animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-2xl p-4"
              >
                <div className="text-3xl">🎓</div>
              </motion.div>

              {/* Floating Badge 2 */}
              <motion.div
                animate={{ y: [0, 15, 0], rotate: [0, -5, 0] }}
                transition={{ duration: 3.5, repeat: Infinity }}
                className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-2xl p-4"
              >
                <div className="text-3xl">🌟</div>
              </motion.div>

              {/* Decorative Dots */}
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute top-10 -left-4 w-4 h-4 bg-pink-400 rounded-full"
              />
              <motion.div
                animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="absolute bottom-20 -right-4 w-3 h-3 bg-purple-400 rounded-full"
              />
            </motion.div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-2 bg-white rounded-full text-purple-600 font-semibold text-sm shadow-lg"
            >
              💜 Notre mission
            </motion.span>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Où le travail et le jeu
              </span>
              <br />
              <span className="text-gray-800">se rencontrent</span>
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed">
              Nous croyons passionnément que chaque enfant mérite un espace sûr où il peut 
              explorer, apprendre et grandir. Notre équipe dévouée crée des expériences 
              enrichissantes qui équilibrent activités ludiques et apprentissage éducatif.
            </p>

            <p className="text-gray-600 text-lg leading-relaxed">
              Avec des installations modernes, un programme adapté à chaque âge et une 
              attention particulière à chaque enfant, nous sommes fiers d'être le choix 
              numéro un des parents dans la région.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              {[
                { number: "100%", label: "Parents satisfaits" },
                { number: "15+", label: "Années d'expertise" },
                { number: "50+", label: "Enfants actifs" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full font-bold shadow-xl hover:shadow-2xl transition-shadow"
            >
              Prendre Contact
            </motion.button>

            {/* Badges */}
            <div className="grid grid-cols-4 gap-4 pt-6">
              {badges.map((badge, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 + index * 0.1, type: "spring" }}
                  whileHover={{ y: -5, scale: 1.1 }}
                  className="flex flex-col items-center gap-2 p-4 bg-white rounded-2xl shadow-lg cursor-default"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${badge.color} flex items-center justify-center`}>
                    <badge.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-xs font-semibold text-gray-700 text-center">
                    {badge.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
