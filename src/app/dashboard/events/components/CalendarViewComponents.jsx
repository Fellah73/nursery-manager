import { CgBoy, CgGirl } from "react-icons/cg";
import { MONTHS_FR } from "./EventsStaticData";
import { motion } from "framer-motion";
import { X, MapPin, Eye, EyeOff, Expand } from "lucide-react";
import { eventTypeOptions } from "./EventsStaticData";

export const DayCell = ({
  day,
  year,
  month,
  events,
  theme,
  currentColors,
  today,
  onDayClick,
}) => {
  if (!day) {
    return <div className="h-20 rounded-xl" />;
  }

  const isToday =
    today.getFullYear() === year &&
    today.getMonth() + 1 === month &&
    today.getDate() === day;

  const dayEvents = getEventsForDay(events, year, month, day);
  const hasEvents = dayEvents.length > 0;

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      onClick={() => hasEvents && onDayClick(dayEvents, day)}
      className={`h-20 rounded-xl p-2 flex flex-col transition-all duration-200 relative
        ${hasEvents ? "cursor-pointer" : "cursor-default"}
        ${
          isToday
            ? theme === "dark"
              ? "bg-emerald-800/50 border-2 border-emerald-500 shadow-md shadow-emerald-900/50"
              : "bg-emerald-100 border-2 border-emerald-500 shadow-md shadow-emerald-200"
            : theme === "dark"
            ? "bg-gray-800/40 border border-gray-700/50 hover:bg-gray-700/50"
            : "bg-white/60 border border-gray-200 hover:bg-pink-50"
        }
      `}
    >
      {/* Day number */}
      <span
        className={`text-sm font-bold ${
          isToday
            ? "text-emerald-500"
            : theme === "dark"
            ? "text-gray-300"
            : "text-gray-700"
        }`}
      >
        {day}
      </span>

      {/* Event dots / mini badges */}
      {hasEvents && (
        <div className="mt-auto flex flex-wrap gap-1">
          {dayEvents.slice(0, 3).map((ev, i) => {
            const opt = eventTypeOptions.find((o) => o.value === ev.eventType);
            const EventTypeIcon = opt ? opt.icon : null;

            return (
              <span key={i} title={ev.title} className="flex items-center">
                {EventTypeIcon && (
                  <EventTypeIcon
                    className={`${
                      dayEvents.length < 3 ? "size-8" : "size-6"
                    } mr-1 ${
                      currentColors.eventType[ev.eventType].split(" ")[1]
                    }`}
                  />
                )}
              </span>
            );
          })}
          {dayEvents.length > 3 && (
            <span
              className={`text-xs font-bold ${
                theme === "dark" ? "text-gray-400" : "text-gray-500"
              }`}
            >
              +{dayEvents.length - 3}
            </span>
          )}
        </div>
      )}
    </motion.div>
  );
};

export const BirthdayChildCard = ({ child, theme, currentColors }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className={`flex items-center justify-center gap-4 p-2 rounded-2xl border ${
        theme === "dark"
          ? "bg-pink-900/20 border-pink-700/40"
          : "bg-pink-200 border-pink-200"
      }`}
    >
      {/* Avatar */}
      <div className="relative flex-shrink-0">
        {child?.profile_picture ? (
          <img
            src={child.profile_picture}
            alt={child.full_name}
            className={`size-8 rounded-full object-cover ring-2 ${
              child?.gender === "H" ? "ring-blue-400/50" : "ring-pink-400/50"
            } shadow-lg`}
          />
        ) : (
          <div
            className={`size-8 rounded-full flex items-center justify-center ring-2 ${
              child?.gender === "H" ? "ring-blue-400/50" : "ring-pink-400/50"
            } shadow-lg ${
              child?.gender === "H" ? "bg-blue-400" : "bg-pink-400"
            }`}
          >
            {child?.gender === "H" ? (
              <CgBoy className="size-6 text-white" />
            ) : (
              <CgGirl className="size-6 text-white" />
            )}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-col items-start justify-center space-y-1">
        {/* Name */}
        <p
          className={`font-bold text-base ${
            theme === "dark" ? "text-pink-200" : "text-pink-900"
          }`}
        >
          {child?.full_name}
        </p>

        {/* Birth date */}
        {child?.birth_date && (
          <p className={`text-sm tracking-wider ${currentColors.text.primary}`}>
            {new Date(child.birth_date).toLocaleDateString("fr-FR", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        )}
      </div>
    </motion.div>
  );
};

export const DayDetailPanel = ({
  day,
  events,
  theme,
  currentColors,
  onClose,
  onExpand,
}) => {
  if (!events || events.length === 0) return null;

  const monthName = MONTHS_FR[new Date(events[0].eventDate).getMonth()];

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 40 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={`absolute right-0 top-0 bottom-0 w-80 rounded-tl-3xl overflow-y-auto z-10 border-l p-6 flex flex-col gap-4
        ${
          theme === "dark"
            ? "bg-gray-900 border-gray-700"
            : "bg-pink-200 border-gray-200"
        }
      `}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <h4 className={`font-bold text-lg ${currentColors.text.primary}`}>
          {day} {monthName.toLowerCase()} — événements
        </h4>
        <motion.button
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          onClick={onClose}
          className={`p-1 rounded-lg ${
            theme === "dark"
              ? "hover:bg-gray-700 text-gray-400"
              : "hover:bg-gray-100 text-gray-500"
          }`}
        >
          <X className="w-5 h-5" />
        </motion.button>
      </div>

      {/* Event cards */}
      {events.map((ev, i) => {
        const opt = eventTypeOptions.find((o) => o.value === ev.eventType);
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className={`p-4 rounded-2xl border-2 flex flex-col items-start justify-center gap-y-2 ${
              currentColors.eventType[ev.eventType]
            }`}
          >
            {/* Event Type */}
            <div className="flex items-center gap-2 mb-2">
              {opt && <opt.icon className="w-5 h-5" />}
              <span className="text-xs font-bold uppercase tracking-wider">
                {opt?.label}
              </span>
            </div>

            {/* Title */}
            <p className="font-bold text-base mb-1 leading-tight">{ev.title}</p>

            {/* Description */}
            {ev.description && (
              <p className="text-sm opacity-80 line-clamp-3">
                {ev.description}
              </p>
            )}

            {/* Location */}
            {ev.location && (
              <p className="text-sm opacity-80 flex items-center gap-1">
                <MapPin className="size-5 mr-3" />
                {ev.location}
              </p>
            )}

            {/* Birthday child card */}
            {ev.eventType === "BIRTHDAY" && ev.child && (
              <BirthdayChildCard
                child={ev.child}
                theme={theme}
                currentColors={currentColors}
              />
            )}

            {/* Published  & Expand */}
            <div className="mt-2 w-full flex flex-row justify-center items-center gap-x-18">
              {/* Visibility badge */}
              <div
                className={`flex flex-row items-center justify-center space-x-2 px-2 py-1 rounded-full border-2 ${
                  currentColors.visiblity[
                    ev.isPublished ? "PUBLISHED" : "UNPUBLISHED"
                  ]
                }`}
              >
                {" "}
                {ev.isPublished ? (
                  <Eye className="size-5" />
                ) : (
                  <EyeOff className="size-5" />
                )}
                <span className="font-semibold tracking-wider text-base">
                  {ev.isPublished ? "Publié" : "Non publié"}
                </span>
              </div>

              {/* Expand Event */}
              <button
                onClick={() => onExpand(ev)}
                className={`flex flex-row items-center justify-center space-x-2 px-2 py-1 rounded-full 
                    ${currentColors.eventType[ev.eventType].split(" ")[1]} `}
              >
                {" "}
                <Expand className="size-6" />
              </button>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
};

const getEventsForDay = (events, year, month, day) => {
  return events.filter((ev) => {
    const d = new Date(ev.eventDate);
    return (
      d.getFullYear() === year &&
      d.getMonth() + 1 === month &&
      d.getDate() === day
    );
  });
};
