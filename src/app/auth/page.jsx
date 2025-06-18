"use client";
import { floatingElements } from "@/data/featureData";
import { motion } from "framer-motion";
import { useState } from "react";
import { LoginFormNursery } from "./components/LoginForm";
import { RegisterFormNursery } from "./components/RegisterForm";

// Animation styles for card flip
const cardStyle = {
  transformStyle: "preserve-3d",
  transition: "transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
};

const cardFaceStyle = {
  backfaceVisibility: "hidden",
  position: "absolute",
  width: "100%",
  height: "100%",
};

const NurseryAuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);

  const toggleForm = () => {
    setIsLogin(!isLogin);
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background avec dégradé amélioré */}
      <div className="absolute inset-0 bg-gradient-to-tl from-purple-200/80 via-pink-100/60 to-yellow-200/80"></div>

      {/* Floating animated elements pour mobile */}
      <div className="absolute inset-0 z-10 pointer-events-none hidden lg:block">
        {floatingElements.map((elem, index) => (
          <motion.div
            key={`mobile-${index}`}
            className="absolute text-2xl opacity-80 z-40 select-none pointer-events-none"
            style={{ left: elem.initialX, top: elem.initialY }}
            animate={{
              y: ["0%", "20%", "-20%", "10%", "0%"],
              x: ["0%", "10%", "-10%", "2%", "0%"],
              rotate: [0, 5, -5, 2, 0],
            }}
            transition={{
              duration: elem.duration * 0.8,
              delay: elem.delay,
              repeat: Infinity,
              repeatType: "mirror",
            }}
          >
            {elem.icon || "🎈"}
          </motion.div>
        ))}
      </div>

      <div className="relative  flex min-h-screen">
        {/* Left Side - Illustration */}
        <div className="hidden lg:flex lg:w-1/2 items-center justify-center p-8">
          <div className="max-w-md text-center">
            {/* Happy Children Illustration */}
            <div className="mb-8 relative pointer-events-none">
              <div className="size-96 mx-auto relative">
                <motion.video
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: "easeInOut", delay: 0.2 }}
                  src="/auth/auth2.mp4"
                  alt="Nursery Login Illustration"
                  className="size-full object-contain rounded-full shadow-lg "
                  autoPlay
                  loop
                  muted
                />
              </div>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeInOut", delay: 0.3 }}
              className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4 drop-shadow-sm"
            >
              Concernant notre Crèche
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeInOut", delay: 0.5 }}
              className="text-base lg:text-lg text-gray-700/80 leading-relaxed font-medium backdrop-blur-sm"
            >
              Notre crèche offre un environnement sûr et stimulant où les
              enfants peuvent explorer, apprendre et s'épanouir. Avec des
              activités créatives, une alimentation saine et des soins
              attentifs.
            </motion.p>
          </div>
        </div>

        {/* Right Side - Auth Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-4">
          <div className="w-full max-w-lg">
            {/* Card Container with 3D perspective */}
            <div className="relative" style={{ perspective: "1000px" }}>
              {/* Rotating Card */}
              <div
                style={{
                  ...cardStyle,
                  transform: isLogin ? "rotateY(0deg)" : "rotateY(180deg)",
                }}
                className={`relative ${
                  isLogin ? "min-h-[540px]" : "min-h-[700px]"
                }`}
              >
                {/* Login Form - Front Face */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.4 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                  }}
                  transition={{
                    duration: 0.5,
                    ease: "easeInOut",
                  }}
                  style={{ ...cardFaceStyle, transform: "rotateY(0deg)" }}
                  className="bg-white/20 backdrop-blur-md rounded-3xl shadow-2xl p-8 border border-white/30 hover:shadow-3xl transition-all duration-300 hover:bg-white/25"
                >
                  {isLogin && <LoginFormNursery toggleForm={toggleForm} />}
                </motion.div>

                {/* Register Form - Back Face */}
                <div
                  style={{ ...cardFaceStyle, transform: "rotateY(180deg)" }}
                  className="bg-white/20 backdrop-blur-md rounded-3xl shadow-2xl p-8 border border-white/30 hover:shadow-3xl transition-all duration-300 hover:bg-white/25"
                >
                  {!isLogin && <RegisterFormNursery toggleForm={toggleForm} />}
                </div>
              </div>
            </div>

            {/* Mobile Header for small screens */}
            <div className="lg:hidden text-center mt-8 backdrop-blur-sm bg-white/10 rounded-2xl p-4">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                Little Steps Nursery
              </h1>
              <p className="text-gray-700/80 font-medium">
                Où chaque voyage d'enfant commence
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NurseryAuthPage;
