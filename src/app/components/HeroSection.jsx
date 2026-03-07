"use client";

import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { floatingIcons } from "./landingStaticData";
import { useUser } from "@/contexts/UserContext";
import { useEffect, useRef, useState } from "react";

const HeroSection = ({ stats, setCurrentSection }) => {
  const { nurseryProfile } = useUser();
  const videoRef = useRef(null);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.2 });

  useEffect(() => {
    if (isInView) {
      setCurrentSection("About");
    }
  }, [isInView]);

  useEffect(() => {
    console.log(
      videoLoaded
        ? "Vidéo chargée avec succès"
        : "Vidéo non chargée, affichage de l'image de fallback"
    );
  }, [videoLoaded]);

  const handleVideoLoad = () => {
    setVideoLoaded(true);
  };

  const handleVideoError = () => {
    console.warn("Erreur de chargement de la vidéo, fallback vers image");
    setVideoLoaded(false);
  };

  return (
    <motion.section
      id="hero"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-pink-50 to-yellow-50 pt-24"
    >
      {/* Animated Background Blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-pink-200/40 to-purple-200/40 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
            x: [0, -100, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-blue-200/40 to-cyan-200/40 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-to-br from-yellow-200/40 to-amber-200/40 rounded-full blur-2xl"
        />
      </div>

      {/* Floating Icons */}
      {floatingIcons.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0.3, 0.7, 0.3],
            scale: 1,
            y: [0, -20, 0],
          }}
          transition={{
            opacity: { duration: 3, repeat: Infinity, delay: item.delay },
            scale: { duration: 0.5, delay: item.delay },
            y: {
              duration: 4,
              repeat: Infinity,
              delay: item.delay,
              ease: "easeInOut",
            },
          }}
          className={`absolute ${item.position} hidden lg:block`}
        >
          <item.Icon className={`w-10 h-10 ${item.color}`} />
        </motion.div>
      ))}

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
          >
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Welcome to
            </span>
            <br />
            <span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
              {nurseryProfile?.name}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-lg text-gray-600 tracking-wide leading-relaxed max-w-lg"
          >
            Our nursery provides a safe and stimulating environment where
            children can explore, learn and flourish.
            {<br />}With creative activities and healthy eating.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap gap-4"
          >
            <motion.a
              href="#programs"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 20px 40px rgba(219, 39, 119, 0.3)",
              }}
              whileTap={{ scale: 0.95 }}
              className="group px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full font-bold text-lg shadow-xl flex items-center gap-2"
            >
              Discover
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-purple-600 rounded-full font-bold text-lg tracking-wider shadow-xl border-2 border-purple-200 hover:border-purple-400 transition-colors"
            >
              Contact Us
            </motion.a>
          </motion.div>

          {/* Stats */}
          {stats && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex gap-8 pt-4"
            >
              {[
                { number: stats.children || "0", label: "Happy children" },
                { number: stats.teachers || "0", label: "Educators" },
                { number: stats.events || "0", label: "Events" },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.7 + index * 0.1, type: "spring" }}
                    className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent"
                  >
                    {stat.number}
                  </motion.div>
                  <div className="text-base tracking-wider font-semibold text-gray-500 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </motion.div>

        {/* Image/Video Section */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <motion.div
            animate={{ rotate: !videoLoaded ? [0, 5, 0, -5, 0] : [0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-full aspect-square"
          >
            {/* Video / Image */}
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-200 via-pink-200 to-purple-200 rounded-[40%_60%_70%_30%/40%_50%_60%_50%] overflow-hidden shadow-2xl">
              {/* Image */}
              <img
                src="https://files.edgestore.dev/643tuked7tdgupmf/publicFiles/_public/a1c59ba9-1396-4ac9-aed8-8be0ebb8cdca.png"
                alt="Hero Image"
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Vidéo */}
              <video
                ref={videoRef}
                autoPlay
                muted
                loop
                playsInline
                onLoadedData={handleVideoLoad}
                onError={handleVideoError}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                  videoLoaded ? "opacity-100" : "opacity-0"
                }`}
              >
                <source
                  src={
                    "https://files.edgestore.dev/643tuked7tdgupmf/publicFiles/_public/ef0fe174-cad2-4638-9f49-c6fd5e2a7c62.mp4"
                  }
                  type="video/mp4"
                />
              </video>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Wave Divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 0L60 10C120 20 240 40 360 45C480 50 600 40 720 35C840 30 960 30 1080 35C1200 40 1320 50 1380 55L1440 60V120H0V0Z"
            fill="rgb(253, 242, 248)"
          />
        </svg>
      </div>
    </motion.section>
  );
};

export default HeroSection;
