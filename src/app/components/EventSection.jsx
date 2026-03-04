import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  containerVariants,
  eventsSectionColors,
} from "../dashboard/events/components/EventsStaticData";
import EventCard from "./EventCard";
import { mockEvents, stats, statsVariants } from "./landingStaticData";
import { useUser } from "@/contexts/UserContext";

const EventsSection = ({ setCurrentSection, eventsData, statsData }) => {
  const { user } = useUser();
  const [events] = useState(eventsData || mockEvents);
  const currentColors = eventsSectionColors.dark;

  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.2 });

  useEffect(() => {
    if (isInView) {
      setCurrentSection("Events");
    }
  }, [isInView]);

  return (
    <motion.section
      id="events"
      ref={ref}
      className="py-24 px-6 min-h-screen relative overflow-hidden"
      style={{
        backgroundColor: "oklch(27.8% 0.033 256.848)",
      }}
    >
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
        <div className="absolute bottom-[-10%] right-[-5%] w-96 h-96 bg-blue-600 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Title */}
        <div className="mb-16 text-center">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`text-4xl md:text-6xl font-black mb-4 ${currentColors.text.primary}`}
          >
            Memorable{" "}
            <span className="text-emerald-500 text-outline">Events</span>
          </motion.h2>
          <div className="h-1.5 w-24 bg-emerald-500 mx-auto rounded-full" />
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-gray-200 font-semibold text-lg max-w-2xl mx-auto leading-relaxed tracking-widest"
          >
            Discover our carefully curated events to create unforgettable
            memories and strengthen the bonds within our community.
          </motion.p>
        </div>

        {/* Events List */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col gap-y-24"
        >
          {/* First Row */}
          <div className="flex flex-col justify-center lg:flex-row items-center lg:justify-between gap-12 lg:pl-8">
            {/* Stats Section */}
            {statsData && (
              <motion.div
                variants={statsVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-2 gap-8 py-10 h-full border-y border-white/10"
              >
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    variants={statsVariants}
                    className="text-center"
                  >
                    <div className="text-3xl md:text-4xl font-black text-emerald-400 mb-1">
                      {statsData[stat.type] || 0}
                    </div>
                    <div className="text-gray-400 text-sm uppercase tracking-widest font-medium">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {/* First événement */}
            <EventCard rotate={"rotate-2"} event={events[0]} reverse={false} />
          </div>

          {/* Second Row */}
          <div className="flex flex-col justify-center lg:flex-row lg:justify-between items-center gap-12 lg:pr-8">
            {/* Second événement */}
            <EventCard rotate={"-rotate-2"} event={events[1]} reverse={true} />

            {/* navigation button */}
            <motion.div className="flex flex-row items-center justify-end">
              <a
                href={`${user ? "/dashboard/events" : "/auth"}`}
                className="px-10 py-4 bg-emerald-500 hover:bg-emerald-400 text-black tracking-wider text-xl font-bold rounded-full transition-all transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(16,185,129,0.4)]"
              >
                Discover All Events
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Wave Divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="#fdf8f4"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 0L60 10C120 20 240 40 360 45C480 50 600 40 720 35C840 30 960 30 1080 35C1200 40 1320 50 1380 55L1440 60V120H0V0Z"
            fill="#fdf8f4"
          />
        </svg>
      </div>
    </motion.section>
  );
};

export default EventsSection;
