import { useEffect, useRef, useState } from "react";

const TimePicker = ({
  value,
  onChange,
  disabled = false,
  hoursArray,
  theme,
}) => {
  const [hours, setHours] = useState(
    value ? parseInt(value.split(":")[0]) : hoursArray[0] || 9
  );
  const [minutes, setMinutes] = useState(
    value ? parseInt(value.split(":")[1]) : 0
  );

  const [minutesArray, setMinutesArray] = useState(
    Array.from({ length: 60 }, (_, i) => i)
  );

  const hoursRef = useRef(null);
  const minutesRef = useRef(null);

  const scrollToValue = (ref, targetValue, array) => {
    if (!ref.current || !array.includes(targetValue)) return;

    const index = array.indexOf(targetValue); // ← TROUVER L'INDEX DANS LE TABLEAU
    const itemHeight = 60;
    const paddingTop = 60;

    // ✅ Calculer la position de scroll basée sur l'INDEX, pas la valeur
    const scrollTop = index * itemHeight;
    ref.current.scrollTop = scrollTop;
  };

  const handleScroll = (ref, currentValue, setter, array) => {
    if (!ref.current || array.length === 0) return;

    const container = ref.current;
    const itemHeight = 60;
    const scrollTop = container.scrollTop;

    // ✅ Calculer l'index basé sur la position de scroll
    const index = Math.round(scrollTop / itemHeight);

    // ✅ S'assurer que l'index est dans les limites
    const clampedIndex = Math.min(Math.max(index, 0), array.length - 1);

    // ✅ Récupérer la valeur correspondante dans le tableau
    const newValue = array[clampedIndex];

    if (newValue !== currentValue) {
      setter(newValue);
    }
  };

  useEffect(() => {
    const formattedTime = `${String(hours).padStart(2, "0")}:${String(
      minutes
    ).padStart(2, "0")}`;
    onChange(formattedTime);
  }, [hours, minutes, onChange]);

  useEffect(() => {
    if (hoursArray.length > 0) {
      // S'assurer que la valeur initiale est dans le tableau
      const validHour = hoursArray.includes(hours) ? hours : hoursArray[0];
      if (validHour !== hours) {
        setHours(validHour);
      }
      setTimeout(() => scrollToValue(hoursRef, validHour, hoursArray), 100);
    }
    setTimeout(() => scrollToValue(minutesRef, minutes, minutesArray), 100);
  }, [hoursArray.length]);

  useEffect(() => {
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();

    if (Number(hours) === Number(currentHour)) {
      const limitedArray = Array.from(
        { length: currentMinute + 1 },
        (_, i) => i
      );
      setMinutesArray(limitedArray);

      if (minutes > currentMinute) {
        setMinutes(currentMinute);
      }
    } else {
      setMinutesArray(Array.from({ length: 60 }, (_, i) => i));
    }
  }, [hours]);

  const handleHourClick = (hour) => {
    setHours(hour);
    scrollToValue(hoursRef, hour, hoursArray);
  };

  const handleMinuteClick = (minute) => {
    setMinutes(minute);
    scrollToValue(minutesRef, minute, minutesArray);
  };

  return (
    <div
      className={`flex items-center justify-center gap-4 p-6 rounded-2xl ${
        disabled ? "opacity-50 pointer-events-none" : ""
      }`}
    >
      {/* Heures */}
      <div className="relative">
        <div
          ref={hoursRef}
          onScroll={() => handleScroll(hoursRef, hours, setHours, hoursArray)}
          className={`h-[180px] w-[80px] overflow-y-scroll scrollbar-hide relative ${
            theme === "dark" ? "bg-gray-700/30" : "bg-white"
          } rounded-2xl`}
          style={{
            scrollSnapType: "y mandatory",
            scrollBehavior: "smooth",
          }}
        >
          <div style={{ height: "60px" }} />

          {hoursArray.map((hour) => (
            <div
              key={hour}
              onClick={() => handleHourClick(hour)}
              className={`h-[60px] flex items-center justify-center cursor-pointer transition-all duration-200 ${
                hours === hour
                  ? theme === "dark"
                    ? "text-white font-bold text-3xl"
                    : "text-gray-900 font-bold text-3xl"
                  : theme === "dark"
                  ? "text-gray-500 text-xl"
                  : "text-gray-400 text-xl"
              }`}
              style={{ scrollSnapAlign: "center" }}
            >
              {String(hour).padStart(2, "0")}
            </div>
          ))}

          <div style={{ height: "60px" }} />
        </div>

        <div
          className={`absolute top-1/2 left-0 right-0 h-[60px] -translate-y-1/2 pointer-events-none border-y-2 ${
            theme === "dark" ? "border-gray-600" : "border-gray-300"
          } ${theme === "dark" ? "bg-gray-700/20" : "bg-gray-100/50"}`}
        />
      </div>

      <div
        className={`text-4xl font-bold ${
          theme === "dark" ? "text-gray-300" : "text-gray-700"
        }`}
      >
        :
      </div>

      {/* Minutes */}
      <div className="relative">
        <div
          ref={minutesRef}
          onScroll={() =>
            handleScroll(minutesRef, minutes, setMinutes, minutesArray)
          }
          className={`h-[180px] w-[80px] overflow-y-scroll scrollbar-hide relative ${
            theme === "dark" ? "bg-gray-700/30" : "bg-white"
          } rounded-2xl`}
          style={{
            scrollSnapType: "y mandatory",
            scrollBehavior: "smooth",
          }}
        >
          <div style={{ height: "60px" }} />

          {hoursArray && hoursArray.length > 0 &&
            minutesArray.map((minute) => (
              <div
                key={minute}
                onClick={() => handleMinuteClick(minute)}
                className={`h-[60px] flex items-center justify-center cursor-pointer transition-all duration-200 ${
                  minutes === minute
                    ? theme === "dark"
                      ? "text-white font-bold text-3xl"
                      : "text-gray-900 font-bold text-3xl"
                    : theme === "dark"
                    ? "text-gray-500 text-xl"
                    : "text-gray-400 text-xl"
                }`}
                style={{ scrollSnapAlign: "center" }}
              >
                {String(minute).padStart(2, "0")}
              </div>
            ))}

          <div style={{ height: "60px" }} />
        </div>

        <div
          className={`absolute top-1/2 left-0 right-0 h-[60px] -translate-y-1/2 pointer-events-none border-y-2 ${
            theme === "dark" ? "border-gray-600" : "border-gray-300"
          } ${theme === "dark" ? "bg-gray-700/20" : "bg-gray-100/50"}`}
        />
      </div>
    </div>
  );
};

export default TimePicker;
