import { motion } from "framer-motion";
import { Bed, CakeSlice, Coffee, PaintBucket, Utensils } from "lucide-react";
import { PiDeskLight } from "react-icons/pi";
import { SLOTS_COLORS } from "./SettingsStaticData";

const toMinutes = (timeStr) => {
  if (!timeStr) return 0;
  const [h, m] = timeStr.split(":").map(Number);
  return h * 60 + m;
};

const formatTime = (minutes) => {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
};

const buildSegments = (settings) => {
  const {
    openingTime = "07:30",
    slotDuration = 60,
    slotInterval = 15,
    slotsPerDay = 4,
    breakfastDuration = 30,
    lunchDuration = 60,
    napDuration = 60,
    snackDuration = 30,
  } = settings;

  const open = toMinutes(openingTime);
  const sd = Number(slotDuration);
  const si = Number(slotInterval);
  const spd = Number(slotsPerDay);

  // Morning slots: 3 if slotsPerDay >= 5, else 2 if >=3, else 2
  const morningSlots = spd >= 5 ? 3 : spd >= 3 ? 2 : 2;
  const afternoonSlots = spd - morningSlots; // remaining after morning

  const segments = [];
  let cursor = open;

  const push = (type, duration, icon) => {
    if (duration <= 0) return;
    segments.push({
      type,
      icon,
      start: cursor,
      end: cursor + duration,
      duration,
    });
    cursor += duration;
  };

  // 1. Breakfast
  push("BREAKFAST", breakfastDuration, Coffee);

  push("INTERVAL", si, "⏸");

  // 2. Morning slots with intervals between them
  const morningSlotTypes = ["SLOT_M1", "SLOT_M2", "SLOT_M3"];
  for (let i = 0; i < morningSlots; i++) {
    push(morningSlotTypes[i], sd, PiDeskLight);
    if (i < morningSlots - 1) {
      push("INTERVAL", si, "⏸");
    }
  }

  // 3. Lunch
  push("INTERVAL", si, "⏸");
  push("LUNCH", lunchDuration, Utensils);

  // 4. Interval → Nap
  push("INTERVAL", si, "⏸");
  push("NAP", napDuration, Bed);

  // 5. Interval → Afternoon slots
  push("INTERVAL", si, "⏸");
  const afternoonSlotTypes = ["SLOT_A1", "SLOT_A2"];
  const actualAfternoon = Math.min(afternoonSlots, 2);
  for (let i = 0; i < actualAfternoon; i++) {
    push(afternoonSlotTypes[i], sd, PiDeskLight);
    if (i < actualAfternoon - 1) {
      push("INTERVAL", si, "⏸");
    }
  }

  // 6. Snack
  push("INTERVAL", si, "⏸");
  push("SNACK", snackDuration, CakeSlice);

  const closingTime = cursor;

  // Calculate total for widths
  const totalMinutes = closingTime - open;

  return {
    segments: segments.map((seg) => ({
      ...seg,
      widthPct: (seg.duration / totalMinutes) * 100,
    })),
    openMinutes: open,
    closeMinutes: closingTime,
    openingTime,
    closingTime: formatTime(closingTime),
  };
};

const LegendItem = ({ type, theme }) => {
  const c = SLOTS_COLORS[theme][type];
  if (!c) return null;
  return (
    <div className="flex items-center gap-1.5">
      <span className={`size-2.5 rounded-full ${c.bar.split(" ")[0]}`} />
      <span
        className={`text-sm tracking-wide ${
          theme === "dark" ? "text-gray-400" : "text-gray-500"
        }`}
      >
        {type == "SLOT_M1" ? "Slots" : c.label}
      </span>
    </div>
  );
};

const DayTimeline = ({ settings, theme }) => {
  const { segments, openMinutes, closeMinutes, openingTime, closingTime } =
    buildSegments(settings);

  if (!segments.length) {
    return (
      <p
        className={`text-sm text-center py-4 ${
          theme === "dark" ? "text-gray-400" : "text-gray-500"
        }`}
      >
        Configurez les paramètres pour voir le fil du temps
      </p>
    );
  }

  const isDark = theme === "dark";

  return (
    <div className="space-y-3">
      {/* Timeline */}
      <div className="relative">
        {/* The bar */}
        <div className="flex h-20 rounded-2xl overflow-hidden shadow-inner">
          {segments.map((seg, i) => {
            const c = SLOTS_COLORS[theme][seg.type] || SLOTS_COLORS[theme].INTERVAL;
            const isFirst = i === 0;
            const isLast = i === segments.length - 1;
            const showLabel = seg.widthPct > 6;
            const showTime = seg.widthPct > 9;

            return (
              <motion.div
                key={i}
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{
                  duration: 0.35,
                  delay: i * 0.04,
                  ease: "easeOut",
                }}
                style={{ width: `${seg.widthPct}%`, transformOrigin: "left" }}
                className={`
                  relative group flex flex-col items-center justify-center
                  ${c.bar}
                  ${isFirst ? "rounded-l-2xl" : ""}
                  ${isLast ? "rounded-r-2xl" : ""}
                
              > 

                `}
              >
                {/* Inline content */}
                {showLabel && (
                  <span
                    className={`text-xs font-bold leading-none select-none ${c.text} drop-shadow-sm`}
                  >
                    {seg.icon && <seg.icon className="size-5" />}
                  </span>
                )}
                {showTime && (
                  <span
                    className={`text-[9px] font-mono leading-none mt-0.5 select-none ${c.text} opacity-80`}
                  >
                    {formatTime(seg.start)}
                  </span>
                )}

                {/* Hover tooltip */}
                <div
                  className={`
                  absolute top-0 left-1/2 -translate-x-1/2 z-[70]
                  px-2.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap
                  pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity shadow-xl
                  overflow-visible
                  ${
                    isDark
                      ? "bg-gray-900 text-gray-100 border border-gray-700"
                      : "bg-gray-900 text-white"
                  }
                `}
                >
                  {SLOTS_COLORS[theme][seg.type]?.label}
                  <br />
                  <span className="font-mono opacity-75">
                    {!isFirst && formatTime(seg.start)} →{" "}
                    {!isLast && formatTime(seg.end)}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Opening & closing time labels */}
        <div className="flex justify-between mt-1.5">
          <span
            className={`text-xs font-mono font-bold ${
              isDark ? "text-emerald-400" : "text-emerald-700"
            }`}
          >
            {openingTime}
          </span>
          <span
            className={`text-xs font-mono font-bold ${
              isDark ? "text-pink-400" : "text-pink-700"
            } flex items-center gap-1`}
          >
            {closingTime}
            <span
              className={`text-[10px] font-normal ${
                isDark ? "text-gray-500" : "text-gray-400"
              }`}
            >
              (auto)
            </span>
          </span>
        </div>
      </div>

      {/* Legends */}
      <div
        className={`flex flex-wrap gap-x-3 gap-y-1.5 pt-1 pb-0.5 px-1 border-t ${
          isDark ? "border-gray-700" : "border-gray-200"
        }`}
      >
        <LegendItem type="BREAKFAST" theme={theme} />
        <LegendItem type="SLOT_M1" theme={theme} />
        <LegendItem type="INTERVAL" theme={theme} />
        <LegendItem type="LUNCH" theme={theme} />
        <LegendItem type="NAP" theme={theme} />
        <LegendItem type="SNACK" theme={theme} />
      </div>

      {/* Info */}
      <div
        className={`flex items-center justify-between text-xs px-1 ${
          isDark ? "text-gray-400" : "text-gray-500"
        }`}
      >
        <span className="tracking-wide text-sm">
          Durée totale :{" "}
          <span
            className={`font-bold ${
              isDark ? "text-gray-200" : "text-gray-700"
            }`}
          >
            {formatTime(closeMinutes - openMinutes).replace(":", "h ")}min
          </span>
        </span>
        <span className="tracking-wide text-sm">
          Fermeture calculée :{" "}
          <span
            className={`font-bold font-mono ${
              isDark ? "text-pink-400" : "text-pink-600"
            }`}
          >
            {closingTime}
          </span>
        </span>
      </div>
    </div>
  );
};

export default DayTimeline;
