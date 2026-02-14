import { useTheme } from "@/contexts/ThemeContext";
import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, Camera, Eye, EyeOff, Image, MapPin, X } from "lucide-react";
import { useState } from "react";
import { CgBoy, CgGirl } from "react-icons/cg";
import {
    eventsSectionColors,
    eventTypeOptions,
    modalVariants,
} from "./staticData";

const NoImagePlaceholder = ({ theme, eventType }) => {
  return (
    <div
      className={`h-full w-full rounded-3xl border-2 bg-gradient-to-br ${
        theme === "dark"
          ? "bg-gradient-to-br from-gray-900/20 via-gray-800/10 to-gray-900/5 border-gray-700"
          : "bg-pink-100 border-pink-200"
      } flex items-center justify-center`}
    >
      <Image
        className={`size-16 opacity-50 ${
          theme === "dark" ? "text-gray-700" : "text-pink-300"
        }`}
      />
    </div>
  );
};

const BirthdayChildCard = ({ child, theme, currentColors }) => {
  const age = child?.birth_date
    ? Math.floor(
        (new Date() - new Date(child.birth_date)) / (1000 * 60 * 60 * 24 * 365)
      )
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className={`flex items-center gap-4 p-4 rounded-2xl border ${
        theme === "dark"
          ? "bg-pink-900/20 border-pink-700/40"
          : "bg-pink-100 border-pink-200"
      }`}
    >
      {/* Avatar */}
      <div className="relative flex-shrink-0">
        {child?.profile_picture ? (
          <img
            src={child.profile_picture}
            alt={child.full_name}
            className="w-16 h-16 rounded-full object-cover ring-4 ring-pink-400/50 shadow-lg"
          />
        ) : (
          <div
            className={`w-16 h-16 rounded-full flex items-center justify-center ring-4 ring-pink-400/50 shadow-lg ${
              child?.gender === "H" ? "bg-blue-400" : "bg-pink-400"
            }`}
          >
            {child?.gender === "H" ? (
              <CgBoy className="w-8 h-8 text-white" />
            ) : (
              <CgGirl className="w-8 h-8 text-white" />
            )}
          </div>
        )}
      </div>

      {/* Info */}
      <div>
        <p
          className={`font-bold text-lg ${
            theme === "dark" ? "text-pink-200" : "text-pink-900"
          }`}
        >
          {child?.full_name}
        </p>
        <div className="flex items-center gap-2 mt-1">
          <span
            className={`text-sm font-medium px-3 py-1 rounded-full ${
              child?.gender === "H"
                ? theme === "dark"
                  ? "bg-blue-900/40 text-blue-300"
                  : "bg-blue-100 text-blue-700"
                : theme === "dark"
                ? "bg-pink-900/40 text-pink-300"
                : "bg-pink-100 text-pink-700"
            }`}
          >
            {child?.gender === "H" ? "Garçon" : "Fille"}
          </span>
          {age !== null && (
            <span
              className={`text-sm font-medium py-1 px-3 rounded-full ${
                theme === "dark"
                  ? "bg-emerald-900/40 text-emerald-300"
                  : "bg-emerald-100 text-emerald-700"
              }`}
            >
              {age} an{age > 1 ? "s" : ""}
            </span>
          )}
        </div>
        {child?.birth_date && (
          <p
            className={`text-ms tracking-wider mt-3 ${currentColors.text.secondary}`}
          >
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

const ViewEventModal = ({ isOpen, onClose, event }) => {
  const { theme } = useTheme();
  const [activeImage, setActiveImage] = useState(0);

  const currentColors = eventsSectionColors[theme];
  const eventTypeOption = eventTypeOptions.find(
    (opt) => opt.value === event?.eventType
  );

  const images = event?.images ?? [];
  const hasImages = images.length > 0;

  const handleNext = () => setActiveImage((prev) => (prev + 1) % images.length);

  const handlePrev = () =>
    setActiveImage((prev) => (prev - 1 + images.length) % images.length);

  const randomRotate = () => Math.floor(Math.random() * 21) - 10;

  if (!event) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-5xl max-h-[90vh] overflow-hidden rounded-3xl shadow-2xl ${
              theme === "dark"
                ? "bg-gradient-to-br from-gray-900/20 via-gray-800/10 to-gray-900/5 border border-gray-700"
                : "bg-pink-100 border-pink-200"
            }`}
          >
            {/* Header */}
            <div
              className={`relative px-8 py-5 border-b flex items-center gap-4 ${
                theme === "dark"
                  ? "bg-gray-800/20 border-gray-700"
                  : "bg-pink-100 border-pink-200"
              }`}
            >
              {/* Event type icon */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 200 }}
                className={`p-3 rounded-2xl border ${
                  currentColors.eventType[event.eventType]
                } shadow-lg flex-shrink-0`}
              >
                {eventTypeOption && (
                  <eventTypeOption.icon className="size-10" />
                )}
              </motion.div>

              {/* Title */}
              <div className="flex-1 min-w-0">
                <motion.h2
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`text-xl font-bold tracking-wider truncate ${currentColors.text.primary}`}
                >
                  {event.title}
                </motion.h2>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="flex items-center gap-3 mt-1"
                >
                  {/* Event type badge */}
                  <span
                    className={`text-sm font-semibold px-4 py-1 rounded-full border ${
                      currentColors.eventType[event.eventType]
                    }`}
                  >
                    {eventTypeOption?.label}
                  </span>

                  {/* Visibility badge */}
                  <span
                    className={`text-sm font-semibold px-4 py-1 rounded-full border flex items-center gap-1 ${
                      currentColors.visiblity[
                        event.isPublished ? "PUBLISHED" : "UNPUBLISHED"
                      ]
                    }`}
                  >
                    {event.isPublished ? (
                      <Eye className="size-5" />
                    ) : (
                      <EyeOff className="size-5" />
                    )}
                    {event.isPublished ? "Publié" : "Masqué"}
                  </span>
                </motion.div>
              </div>

              {/* Close */}
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className={`p-2 rounded-xl transition-colors flex-shrink-0 ${
                  theme === "dark"
                    ? "hover:bg-gray-700 text-gray-400 hover:text-white"
                    : "hover:bg-gray-100 text-gray-500 hover:text-gray-900"
                }`}
              >
                <X className="w-6 h-6" />
              </motion.button>
            </div>

            {/* Body */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0 overflow-y-auto max-h-[calc(90vh-85px)]">
              {/*  Animated Images*/}
              <div
                className={`relative p-8 flex flex-col items-center justify-center border-r ${
                  theme === "dark" ? "border-gray-700" : "border-gray-200"
                }`}
              >
                {/* Image Stack */}
                <div className="relative h-80 w-full mb-6">
                  {hasImages ? (
                    <AnimatePresence>
                      {images.map((img, index) => (
                        <motion.div
                          key={img.mediaUrl}
                          initial={{
                            opacity: 0,
                            scale: 0.9,
                            rotate: randomRotate(),
                          }}
                          animate={{
                            opacity: index === activeImage ? 1 : 0.5,
                            scale: index === activeImage ? 1 : 0.92,
                            rotate: index === activeImage ? 0 : randomRotate(),
                            zIndex:
                              index === activeImage
                                ? 40
                                : images.length + 2 - index,
                            y: index === activeImage ? [0, -10, 0] : 0,
                          }}
                          exit={{
                            opacity: 0,
                            scale: 0.9,
                            rotate: randomRotate(),
                          }}
                          transition={{ duration: 0.4, ease: "easeInOut" }}
                          className="absolute inset-0 origin-bottom"
                        >
                          <img
                            src={img.mediaUrl}
                            alt={`${event.title} - photo ${index + 1}`}
                            draggable={false}
                            className="h-full w-full rounded-3xl object-cover object-center shadow-2xl"
                          />
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  ) : (
                    <NoImagePlaceholder
                      theme={theme}
                      eventType={event.eventType}
                    />
                  )}
                </div>

                {/* Navigation Controls */}
                {hasImages && (
                  <div className="flex items-center gap-4">
                    {/* Prev */}
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={handlePrev}
                      disabled={images.length <= 1}
                      className={`group flex h-10 w-10 items-center justify-center rounded-full transition-colors disabled:opacity-30 ${
                        theme === "dark"
                          ? "bg-gray-300 hover:bg-gray-200"
                          : "bg-pink-400 hover:bg-pink-500"
                      }`}
                    >
                      <IconArrowLeft
                        className={`h-5 w-5 transition-transform duration-300 group-hover:-translate-x-1 ${
                          theme === "dark" ? "text-black" : "text-white"
                        }`}
                      />
                    </motion.button>

                    {/* Dots */}
                    <div className="flex items-center gap-2">
                      {images.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setActiveImage(index)}
                          className={`rounded-full transition-all duration-300 ${
                            index === activeImage
                              ? "w-6 h-2.5 bg-emerald-500"
                              : `w-2.5 h-2.5 ${
                                  theme === "dark"
                                    ? "bg-gray-600 hover:bg-gray-500"
                                    : "bg-gray-300 hover:bg-gray-400"
                                }`
                          }`}
                        />
                      ))}
                    </div>

                    {/* Next */}
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={handleNext}
                      disabled={images.length <= 1}
                      className={`group flex h-10 w-10 items-center justify-center rounded-full transition-colors disabled:opacity-30 ${
                        theme === "dark"
                          ? "bg-gray-300 hover:bg-gray-200"
                          : "bg-pink-400 hover:bg-pink-500"
                      }`}
                    >
                      <IconArrowRight
                        className={`h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 ${
                          theme === "dark" ? "text-black" : "text-white"
                        }`}
                      />
                    </motion.button>
                  </div>
                )}

                {/* Image counter */}
                {hasImages && (
                  <p
                    className={`mt-3 text-sm font-medium ${currentColors.text.secondary}`}
                  >
                    {activeImage + 1} / {images.length} photo
                    {images.length > 1 ? "s" : ""}
                  </p>
                )}

                {!hasImages && (
                  <p className={`mt-4 text-lg ${currentColors.text.secondary}`}>
                    Aucune photo
                  </p>
                )}
              </div>

              {/* Event Details */}
              <div className="p-8 overflow-y-auto">
                <motion.div
                  key={event.title}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="space-y-6"
                >
                  {/* Birthday */}
                  {event.eventType === "BIRTHDAY" && event.child && (
                    <div>
                      <p
                        className={`text-sm font-bold uppercase tracking-widest mb-3 ${currentColors.text.secondary}`}
                      >
                        Anniversaire de
                      </p>
                      <BirthdayChildCard
                        currentColors={currentColors}
                        child={event.child}
                        theme={theme}
                      />
                    </div>
                  )}

                  {/* Description */}
                  {event.description && (
                    <div>
                      <p
                        className={`text-sm font-bold uppercase tracking-widest mb-2 ${currentColors.text.secondary}`}
                      >
                        Description
                      </p>
                      <motion.p
                        className={`text-lg tracking-wide leading-relaxed ${currentColors.text.primary}`}
                      >
                        {event.description.split(" ").map((word, i) => (
                          <motion.span
                            key={i}
                            initial={{ filter: "blur(8px)", opacity: 0, y: 4 }}
                            animate={{
                              filter: "blur(0px)",
                              opacity: 1,
                              y: 0,
                            }}
                            transition={{
                              duration: 0.15,
                              ease: "easeInOut",
                              delay: 0.01 * i,
                            }}
                            className="inline-block"
                          >
                            {word}&nbsp;
                          </motion.span>
                        ))}
                      </motion.p>
                    </div>
                  )}

                  {/* Date */}
                  <div>
                    <p
                      className={`text-sm font-bold uppercase tracking-widest mb-2 ${currentColors.text.secondary}`}
                    >
                      Date
                    </p>
                    <div className={`flex items-center gap-3 p-3 rounded-xl`}>
                      <Calendar className="size-7 text-emerald-500 flex-shrink-0" />
                      <p
                        className={`text-lg font-semibold ${currentColors.text.primary}`}
                      >
                        {new Date(event.eventDate).toLocaleDateString("fr-FR", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                  </div>

                  {/* Location */}
                  {event.location && (
                    <div>
                      <p
                        className={`text-xs font-bold uppercase tracking-widest mb-2 ${currentColors.text.secondary}`}
                      >
                        Lieu
                      </p>
                      <div
                        className={`flex items-center gap-3 p-3 rounded-xl ${
                          theme === "dark" ? "bg-gray-700/50" : "bg-gray-50"
                        }`}
                      >
                        <MapPin className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                        <p
                          className={`font-semibold ${currentColors.text.primary}`}
                        >
                          {event.location}
                        </p>
                      </div>
                    </div>
                  )}

                  {/*  Photos count  */}
                  <div
                    className={`flex items-center justify-between p-4 rounded-2xl border ${
                      theme === "dark"
                        ? "bg-emerald-900/20 border-emerald-700/40"
                        : "bg-emerald-50/50 border-emerald-200"
                    }`}
                  >
                    <div className="flex flex-row items-center gap-2">
                      <Camera
                        className={`inline-block mr-1 ${currentColors.text.secondary}`}
                      />
                      <span
                        className={`text-lg font-semibold ${currentColors.text.secondary}`}
                      >
                        Photos de l'événement
                      </span>
                    </div>

                    <span className="text-2xl font-bold text-emerald-500">
                      {images.length}
                    </span>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ViewEventModal;
