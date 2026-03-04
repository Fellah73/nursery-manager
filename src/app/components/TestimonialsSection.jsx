"use client";

import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";
import { motion, useInView } from "framer-motion";
import { mockTestimonials } from "./landingStaticData";
import { useEffect, useRef } from "react";

export default function TestimonialSection({ setCurrentSection }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.3 });

  useEffect(() => {
    if (isInView) {
      setCurrentSection("Testimonials");
    }
  }, [isInView]);

  return (
    <motion.section
      id="testimonials"
      ref={ref}
      className="py-24 px-6 relative overflow-hidden"
      style={{ backgroundColor: "#fdf4ff" }}
    >
      {/* Soft blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-purple-100 rounded-full blur-[120px] opacity-60" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-fuchsia-100 rounded-full blur-[100px] opacity-40" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-6">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black mb-4 text-gray-800"
          >
            What parents{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, #ec4899, #a855f7, #f472b6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              say
            </span>
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1.5 w-24 mx-auto rounded-full mb-5"
            style={{
              background: "linear-gradient(90deg, #ec4899, #a855f7, #f472b6)",
            }}
          />

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-gray-500 text-xl tracking-wider font-semibold max-w-5xl mx-auto leading-relaxed"
          >
            The best compliments we receive are the smiles of children and the
            trust of their families.
          </motion.p>
        </div>

        {/* Animated Testimonials */}
        <div className="rounded-3xl overflow-hidden relative">
          <AnimatedTestimonials
            testimonials={mockTestimonials.map((t) => ({
              ...t,
              src: t.src,
            }))}
            autoplay={true}
          />
        </div>
      </div>
    </motion.section>
  );
}
