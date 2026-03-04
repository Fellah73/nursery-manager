"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Baby, Menu, X } from "lucide-react";
import { useState } from "react";
import { navItems } from "./landingStaticData";
import { useUser } from "@/contexts/UserContext";

const Navbar = ({ currentSection, setCurrentSection }) => {
  const { nurseryProfile, user } = useUser();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-6">
      {/* Desktop Navbar */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="hidden md:flex items-center justify-between w-full max-w-7xl px-6 py-3 rounded-2xl backdrop-blur-lg border border-white/75 shadow-[0_4px_24px_rgba(180,210,240,0.18)]"
      >
        {/* Logo */}
        <motion.a
          href="#hero"
          whileHover={{ scale: 1.03 }}
          className="flex items-center gap-3"
        >
          <div className="w-11 h-11 rounded-2xl flex items-center justify-center shadow-md bg-gradient-to-br from-pink-300 to-purple-400">
            <Baby className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold leading-none bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
              {nurseryProfile?.name}
            </h1>
            <p className="text-base tracking-wider font-medium mt-0.5 text-fuchsia-700">
              {nurseryProfile?.slogan}
            </p>
          </div>
        </motion.a>

        {/* Nav Items + Contact */}
        <div className="flex items-center gap-1">
          {/* Navigation Links */}
          {navItems.map((item, index) => (
            <motion.a
              key={item.label}
              href={item.href}
              onClick={() => setCurrentSection(item.label)}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.07 }}
              whileHover={{ y: -1 }}
              className={`relative px-4 py-2 rounded-full text-base tracking-wider font-semibold transition-colors duration-200 ${
                currentSection === item.label
                  ? "text-purple-600"
                  : currentSection !== "Events"
                  ? "text-black"
                  : "text-white"
              }`}
              style={{
                scrollBehavior: "smooth",
              }}
            >
              {currentSection === item.label && (
                <motion.span
                  layoutId="active-indicator"
                  className="absolute bottom-1 left-4 right-4 h-0.5 rounded-full bg-gradient-to-r from-pink-400 to-purple-500"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              {item.label}
            </motion.a>
          ))}

          {/* Dashboard/Auth Pill Button */}
          <motion.a
            href={`${user ? "/dashboard" : "/auth"}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="ml-3 px-5 py-2 rounded-full text-base tracking-wider font-bold bg-white/90 text-purple-600 border-[1.5px] border-purple-200/60 shadow-[0_2px_10px_rgba(168,85,247,0.12)]"
          >
            {user ? "Dashboard" : "Sign In"}
          </motion.a>
        </div>
      </motion.nav>

      {/* Mobile Navbar */}
      <div className="md:hidden w-full">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between px-5 py-3 rounded-2xl bg-white/60 backdrop-blur-[18px] border border-white/80 shadow-[0_4px_24px_rgba(180,210,240,0.2)]"
        >
          <a href="#hero" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-gradient-to-br from-pink-300 to-purple-400">
              <Baby className="w-5 h-5 text-white" />
            </div>
            <span className="text-base font-extrabold bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
              {nurseryProfile?.name}
            </span>
          </a>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-full text-purple-500 bg-purple-100/40"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </motion.button>
        </motion.div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.18 }}
              className="mt-2 p-3 grid grid-cols-2 rounded-2xl space-y-1 bg-white/80 backdrop-blur-[18px] border border-white/85 shadow-[0_8px_24px_rgba(180,210,240,0.2)]"
            >
              {navItems.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.06 }}
                  onClick={() => {
                    setCurrentSection(item.label);
                    setIsOpen(false);
                  }}
                  className={`block px-4 py-2.5 rounded-xl text-sm text-center font-semibold ${
                    currentSection === item.label
                      ? "text-purple-600 bg-purple-100/40"
                      : currentSection !== "Events"
                      ? "text-black"
                      : "text-white"
                  }`}
                >
                  {item.label}
                </motion.a>
              ))}

              {/* Dashboard/Auth Pill Button */}
              <motion.a
                href={`${user ? "/dashboard" : "/auth"}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: navItems.length * 0.06 }}
                className="block text-center mt-1 py-2.5 rounded-xl text-base tracking-wider font-bold bg-white/90 text-purple-600 border-[1.5px] border-purple-200/60"
              >
                {user ? "Dashboard" : "Sign In"}
              </motion.a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Navbar;
