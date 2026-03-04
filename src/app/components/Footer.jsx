"use client";

import { useUser } from "@/contexts/UserContext";
import { motion, useInView } from "framer-motion";
import { Baby } from "lucide-react";
import { contactInfo, schedule, socials } from "./landingStaticData";
import { useEffect, useRef } from "react";

export default function Footer({ setCurrentSection }) {
  const { nurseryProfile } = useUser();
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.4 });

  useEffect(() => {
    if (isInView) {
      setCurrentSection("Contact");
    }
  }, [isInView]);

  if (!nurseryProfile) {
    return null;
  }
  return (
    <motion.footer
      id="contact"
      ref={ref}
      style={{ backgroundColor: "#fdf4ff" }}
      className="relative overflow-hidden"
    >
      {/* Main grid */}
      <div className="max-w-7xl mx-auto px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-5"
          >
            {/* Logo */}
            <a href="#" className="flex items-center gap-3 group w-fit">
              <div
                className="size-12 rounded-2xl flex items-center justify-center shadow-lg"
                style={{
                  background: "linear-gradient(135deg, #f472b6, #a855f7)",
                }}
              >
                <Baby className="size-8 text-white" />
              </div>
              <div className="flex flex-col">
                <p className="text-black text-lg font-semibold tracking-wide leading-none">
                  {nurseryProfile?.name}
                </p>
                <p className="text-base mt-0.5 text-gray-600">
                  {nurseryProfile?.slogan || "A place for little ones to bloom"}
                </p>
              </div>
            </a>

            <p className="text-base text-gray-500 tracking-wide leading-relaxed">
              A safe and stimulating environment where children can explore,
              learn and flourish
            </p>

            {/* Socials */}
            <div className="flex flex-wrap gap-x-2 mt-1">
              {socials.map(
                ({ icon: Icon, label, color, key }) =>
                  nurseryProfile.socialLinks[key] && (
                    <motion.a
                      key={label}
                      href={nurseryProfile.socialLinks[key]}
                      aria-label={label}
                      whileHover={{ scale: 1.15, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className={`size-11 rounded-xl flex items-center justify-center transition-colors duration-200`}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.color = "#f472b6")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.color = "#9ca3af")
                      }
                    >
                      <Icon className={`size-6 ${color}`} />
                    </motion.a>
                  )
              )}
            </div>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <p className="text-black font-semibold text-lg mb-6 tracking-widest">
              Contact
            </p>
            <ul className="flex flex-col gap-3">
              {contactInfo.map(({ icon: Icon, key }) => (
                <li
                  key={key}
                  className="flex flex-row justify-start items-center gap-3"
                >
                  <div className="size-9 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon className="text-gray-600 size-6" />
                  </div>
                  <span className="text-base leading-relaxed text-gray-500">
                    {key === "phone"
                      ? `${nurseryProfile.phone} / ${nurseryProfile.phone2}`
                      : nurseryProfile[key]}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <p className="text-black font-medium text-lg mb-8 tracking-wider">
              Opening Hours
            </p>
            <ul className="flex flex-col gap-5">
              {schedule.map(({ day, hours, open, icon: Icon }) => (
                <li
                  key={day}
                  className="flex flex-row items-center justify-between gap-4 pb-4"
                >
                  <div className="flex items-center gap-2">
                    <Icon
                      className={`size-6 mr-4 ${
                        open ? "text-pink-500" : "text-gray-400"
                      }`}
                    />
                    <span className="text-base text-gray-500">{day}</span>
                  </div>
                  <span
                    className={`text-base tracking-wider font-semibold ${
                      open ? "text-gray-800" : "text-gray-600"
                    }`}
                  >
                    {hours}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div
          className="mt-14 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
        >
          <p className="text-base text-gray-500">
            © 2026 {nurseryProfile.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-5">
            {["Privacy Policy", "Terms of Use"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-sm text-gray-500 tracking-wider transition-colors duration-200"
                onMouseEnter={(e) => (e.currentTarget.style.color = "#000000")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#000000")}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
