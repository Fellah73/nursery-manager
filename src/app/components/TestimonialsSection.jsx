"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { useState } from "react";

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Sarah Benali",
      role: "Maman de Lina, 3 ans",
      image: "👩",
      rating: 5,
      text: "Ma fille adore aller à la crèche chaque jour ! L'équipe est incroyablement attentionnée et les activités sont variées et stimulantes. Je recommande vivement !",
      color: "from-pink-400 to-rose-500",
    },
    {
      name: "Karim Mansouri",
      role: "Papa de Adam, 2 ans",
      image: "👨",
      rating: 5,
      text: "Un environnement sécurisé et chaleureux. Les éducateurs sont professionnels et passionnés. Notre fils a fait d'énormes progrès depuis qu'il est ici.",
      color: "from-blue-400 to-cyan-500",
    },
    {
      name: "Amina Hadj",
      role: "Maman de Yasmine, 4 ans",
      image: "👩‍🦱",
      rating: 5,
      text: "Les repas sont délicieux et équilibrés, les locaux sont impeccables. Yasmine s'est fait de merveilleux amis et s'épanouit chaque jour davantage.",
      color: "from-purple-400 to-pink-500",
    },
    {
      name: "Mehdi Rais",
      role: "Papa de Sofia, 3 ans",
      image: "👨‍🦲",
      rating: 5,
      text: "Communication excellente avec les parents, activités créatives et apprentissage ludique. Notre fille ne veut plus quitter la crèche le soir !",
      color: "from-emerald-400 to-teal-500",
    },
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 relative overflow-hidden">
      {/* Background Decoration */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full blur-3xl opacity-30"
      />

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
            className="inline-block px-4 py-2 bg-white rounded-full text-purple-600 font-semibold text-sm mb-4 shadow-lg"
          >
            💬 Témoignages
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Ce que disent
            </span>
            <br />
            <span className="text-gray-800">les parents</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            La satisfaction de nos familles est notre plus belle récompense
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden"
            >
              {/* Quote Icon */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2, type: "spring" }}
                className={`absolute -top-4 -left-4 w-20 h-20 bg-gradient-to-br ${testimonials[currentIndex].color} rounded-full flex items-center justify-center shadow-xl`}
              >
                <Quote className="w-10 h-10 text-white" fill="currentColor" />
              </motion.div>

              {/* Content */}
              <div className="pt-8">
                {/* Stars */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex gap-1 mb-6"
                >
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: 0.4 + i * 0.1, type: "spring" }}
                    >
                      <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                    </motion.div>
                  ))}
                </motion.div>

                {/* Testimonial Text */}
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-xl text-gray-700 leading-relaxed mb-8 italic"
                >
                  "{testimonials[currentIndex].text}"
                </motion.p>

                {/* Author */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="flex items-center gap-4"
                >
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${testimonials[currentIndex].color} flex items-center justify-center text-3xl shadow-lg`}>
                    {testimonials[currentIndex].image}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-800">
                      {testimonials[currentIndex].name}
                    </h4>
                    <p className="text-gray-500">
                      {testimonials[currentIndex].role}
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* Decorative Element */}
              <motion.div
                animate={{ rotate: 360, scale: [1, 1.2, 1] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className={`absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-br ${testimonials[currentIndex].color} rounded-full opacity-10 blur-2xl`}
              />
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevTestimonial}
              className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-purple-600 hover:bg-purple-50 transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.8 }}
                  className={`rounded-full transition-all ${
                    index === currentIndex
                      ? "w-8 h-3 bg-gradient-to-r from-pink-500 to-purple-600"
                      : "w-3 h-3 bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextTestimonial}
              className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-purple-600 hover:bg-purple-50 transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>
          </div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-3 gap-8 max-w-3xl mx-auto mt-16"
        >
          {[
            { number: "100%", label: "Satisfaction" },
            { number: "98%", label: "Recommandations" },
            { number: "5★", label: "Note moyenne" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
