import { useTheme } from "@/contexts/ThemeContext";
import { motion } from "framer-motion";
import { Calendar, ChevronRight } from "lucide-react";
import React, { useState } from "react";
import {
  cardVariants,
  eventsStats,
  overviewColors,
} from "./overviewStaticData";

const UpcomingEvents = ({ data }) => {
  const { theme } = useTheme();
  const colors = overviewColors[theme];
  const [events] = useState(data.events || []);
  const [stats] = useState({
    total: data.total || 0,
    FIELD_TRIP: data.type.FIELD_TRIP || 0,
    BIRTHDAY: data.type.BIRTHDAY || 0,
    CELEBRATION: data.type.CELEBRATION || 0,
    PERFORMANCE: data.type.PERFORMANCE || 0,
    OTHER: data.type.OTHER || 0,
  });

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      className={`rounded-3xl p-6 ${colors.card} ${colors.cardHover}`}
    >
      {/* Header & Navigation */}
      <div className="flex flex-row items-center justify-between w-full gap-3 mb-6">
        <div className="flex flex-row items-center gap-3">
          <div
            className={`p-3 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-600`}
          >
            <Calendar className="size-8 text-white" />
          </div>
          <h3
            className={`text-xl font-semibold tracking-widest ${colors.text.primary}`}
          >
            Événements
          </h3>
        </div>
        <a href="/dashboard/events" className="flex items-center">
          <ChevronRight className={`size-14 text-amber-400 ml-auto`} />
        </a>
      </div>

      {/* Stats */}
      <div className="flex flex-row items-center justify-between w-full gap-6 mb-6 px-4">
        {/* Total Events */}
        <div
          className={`flex flex-row items-center justify-center gap-x-4 ${
            theme === "dark" ? "text-emerald-300" : "text-emerald-700"
          } `}
        >
          <Calendar className={`size-7`} />
          <span className="text-lg font-bold tracking-widest">
            {stats.total}
          </span>
        </div>

        {/* Field Trip */}
        <div
          className={`flex flex-row items-center justify-center gap-x-4 ${
            eventsStats.find((option) => option.type === "FIELD_TRIP")
              .iconColor[theme]
          } `}
        >
          {React.createElement(
            eventsStats.find((event) => event.type === "FIELD_TRIP").icon,
            { className: "size-7" }
          )}
          <span className="text-lg font-bold tracking-widest">
            {stats.FIELD_TRIP}
          </span>
        </div>

        {/* Celebration */}
        <div
          className={`flex flex-row items-center justify-center gap-x-4 ${
            eventsStats.find((option) => option.type === "CELEBRATION")
              .iconColor[theme]
          } `}
        >
          {React.createElement(
            eventsStats.find((event) => event.type === "CELEBRATION").icon,
            { className: "size-7" }
          )}
          <span className="text-lg font-bold tracking-widest">
            {stats.CELEBRATION}
          </span>
        </div>

        {/* Performance */}
        <div
          className={`flex flex-row items-center justify-center gap-x-4 ${
            eventsStats.find((option) => option.type === "PERFORMANCE")
              .iconColor[theme]
          } `}
        >
          {React.createElement(
            eventsStats.find((event) => event.type === "PERFORMANCE").icon,
            { className: "size-7" }
          )}
          <span className="text-lg font-bold tracking-widest">
            {stats.PERFORMANCE}
          </span>
        </div>

        {/* Birthday */}
        <div
          className={`flex flex-row items-center justify-center gap-x-4 ${
            eventsStats.find((option) => option.type === "BIRTHDAY").iconColor[
              theme
            ]
          } `}
        >
          {React.createElement(
            eventsStats.find((event) => event.type === "BIRTHDAY").icon,
            { className: "size-7" }
          )}
          <span className="text-lg font-bold tracking-widest">
            {stats.BIRTHDAY}
          </span>
        </div>
      </div>

      {/* Events grid */}
      <div className="flex flex-col gap-y-2">
        {events.length === 0 ? (
          <p className={`col-span-2 text-center py-8 ${colors.text.secondary}`}>
            Aucun Événement
          </p>
        ) : (
          events.map((event, index) => {
            const eventTypeIcon = eventsStats.find(
              (option) => option.type === event.eventType
            );
            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.08 }}
                className={`grid grid-cols-3 items-center p-4 rounded-2xl border ${
                  theme === "dark" ? "border-gray-700" : "border-gray-200"
                } ${colors.bg}`}
              >
                {/* Event Type  */}
                <div className="flex flex-row items-center space-x-3 gap-2">
                  <div
                    className={`flex items-center justify-between space-x-3 px-4 ${
                      colors.eventType[event.eventType]
                    } p-2 rounded-lg border`}
                  >
                    {React.createElement(eventTypeIcon.icon, {
                      className: `size-6`,
                    })}
                    <span className={`font-semibold text-base tracking-widest`}>
                      {eventTypeIcon.label}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <div className="flex items-center justify-center p-2 ml-8 gap-x-2">
                  <div className="flex items-center justify-center">
                    <span
                      className={`font-semibold text-base text-center tracking-wide hidden lg:block ${colors.text.primary} truncate`}
                      title={event.title}
                    >
                      {event.title.length > 25
                        ? `${event.title.slice(0, 25)}...`
                        : event.title}
                    </span>
                  </div>
                </div>

                {/* Event Date */}
                <div className="flex items-center space-x-2 ml-auto">
                  <p
                    className={`text-base font-semibold tracking-wide ${colors.text.primary}`}
                  >
                    {new Date(event.eventDate).toLocaleDateString("fr-FR", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </motion.div>
            );
          })
        )}
      </div>
    </motion.div>
  );
};

export default UpcomingEvents;
