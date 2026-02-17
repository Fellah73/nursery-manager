import React from "react";

export const SettingRow = ({
  label,
  sublabel,
  icon: Icon,
  children,
  currentColors,
}) => (
  <div
    className={`w-full flex items-center justify-between gap-4 px-4 py-3 rounded-2xl ${currentColors.cardInner}`}
  >
    <div className="flex items-center gap-3 min-w-0">
      <div className={`p-2 rounded-lg opacity-80 flex-shrink-0`}>
        <Icon className={`size-6 ${currentColors.text.primary}`} />
      </div>
      <div className="min-w-0">
        <p
          className={`text-base tracking-wider font-semibold truncate ${currentColors.text.primary}`}
        >
          {label}
        </p>
        {sublabel && (
          <p className={`text-sm truncate ${currentColors.text.secondary}`}>
            {sublabel}
          </p>
        )}
      </div>
    </div>
    <div className="flex-shrink-0">{children}</div>
  </div>
);

export const NumberInput = ({
  value,
  onChange,
  min = 0,
  max = 999,
  unit = "min",
  currentColors,
}) => (
  <div className="flex items-center gap-2">
    <input
      type="number"
      value={value}
      min={min}
      max={max}
      onChange={(e) => onChange(Number(e.target.value))}
      className={`w-20 text-center px-3 py-2 rounded-xl border-2 text-sm font-bold ${currentColors.text.primary} ${currentColors.input} transition-all duration-200 outline-none focus:ring-2`}
    />
    {unit && (
      <span className={`text-xs font-medium ${currentColors.text.secondary}`}>
        {unit}
      </span>
    )}
  </div>
);

export const TimeInput = ({ value, onChange, currentColors }) => (
  <input
    type="time"
    value={value}
    onChange={(e) => onChange(e.target.value)}
    className={`px-4 py-3 rounded-xl border-2 text-base font-bold transition-all duration-200 outline-none focus:ring-2 ${currentColors.text.primary} ${currentColors.input}`}
  />
);
