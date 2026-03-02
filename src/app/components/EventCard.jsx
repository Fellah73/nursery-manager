import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, Camera, Image as ImageIcon, MapPin } from "lucide-react";
import { useState } from "react";
import {
  eventsSectionColors,
  eventTypeOptions,
  itemVariants,
} from "../dashboard/events/components/EventsStaticData";

const EventCard = ({ rotate, event, reverse = false }) => {
  const theme = "dark";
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

  const randomRotate = (index) =>
    index === activeImage ? 0 : index % 2 === 0 ? 5 : -5;

  return (
    <motion.div
      variants={itemVariants}
      className={`flex flex-col md:flex-row ${
        reverse ? "md:flex-row-reverse" : ""
      } 
      max-w-3xl gap-8 p-6 rounded-[2.5rem] border ${currentColors.card} ${
        currentColors.border
      } ${rotate} shadow-2xl`}
    >
      {/* Section Images */}
      <div className="w-full md:w-1/2 flex flex-col items-center justify-center space-y-4">
        <div className="relative h-72 w-full max-w-md">
          {hasImages ? (
            <AnimatePresence mode="wait">
              {images.map(
                (img, index) =>
                  index === activeImage && (
                    <motion.div
                      key={img.mediaUrl}
                      initial={{
                        opacity: 0,
                        scale: 0.9,
                        rotate: randomRotate(index),
                      }}
                      animate={{ opacity: 1, scale: 1, rotate: 0 }}
                      exit={{
                        opacity: 0,
                        scale: 0.9,
                        rotate: randomRotate(index),
                      }}
                      className="absolute inset-0"
                    >
                      <img
                        src={img.mediaUrl}
                        alt={event.title}
                        className="h-full w-full rounded-3xl object-cover shadow-xl border border-white/10"
                      />
                    </motion.div>
                  )
              )}
            </AnimatePresence>
          ) : (
            <div
              className={`h-full w-full rounded-3xl border-2 border-dashed ${currentColors.border} flex items-center justify-center`}
            >
              <ImageIcon className="size-12 opacity-20 text-gray-400" />
            </div>
          )}
        </div>

        {/* Navigation Photos */}
        {hasImages && images.length > 1 && (
          <div className="flex items-center gap-4">
            <button
              onClick={handlePrev}
              className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 text-white transition-colors"
            >
              <IconArrowLeft size={20} />
            </button>
            <span className="text-sm font-medium text-gray-400">
              {activeImage + 1} / {images.length}
            </span>
            <button
              onClick={handleNext}
              className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 text-white transition-colors"
            >
              <IconArrowRight size={20} />
            </button>
          </div>
        )}
      </div>

      {/* Section Détails */}
      <div className="w-full md:w-1/2 flex flex-col justify-between space-y-6">
        <div className="space-y-4">
          {/* Type d'événement */}
          <div className="flex items-center gap-3 mb-4">
            <div
              className={`p-2 rounded-lg ${
                currentColors.eventType[event.eventType]
              }`}
            >
              {eventTypeOption && <eventTypeOption.icon size={22} />}
            </div>
            <span
              className={`text-base font-bold uppercase tracking-widest ${currentColors.text.accent}`}
            >
              {eventTypeOption?.label}
            </span>
          </div>

          {/* Title */}
          <h3
            className={`text-2xl font-bold mb-4 ${currentColors.text.primary}`}
          >
            {event.title}
          </h3>

          {/* Description */}
          <p
            className={`text-base tracking-wide leading-relaxed line-clamp-4 ${currentColors.text.secondary}`}
          >
            {event.description}
          </p>
        </div>

        {/* Infos supplémentaires */}
        <div className="flex flex-col gap-y-4">
          {/* Date de l'événement */}
          <div className="flex items-center gap-3 text-gray-300">
            <Calendar size={18} className="text-emerald-500" />
            <span className="text-base">
              {new Date(event.eventDate).toLocaleDateString("fr-FR", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
          </div>

          {/* Lieu de l'événement */}
          <div className="flex items-center gap-3 text-gray-300">
            <MapPin size={20} className="text-emerald-500" />
            <span className="text-base">{event.location}</span>
          </div>

          {/* Photos de l'événement */}
          <div
            className={`w-36 flex flex-row items-center justify-center gap-x-2 px-4 py-2 rounded-xl bg-emerald-900/20 border border-emerald-700/30`}
          >
            <Camera size={20} className="text-emerald-400 mr-2" />
            <span className="text-base font-semibold text-emerald-400">
              {images.length} Photos
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default EventCard;
