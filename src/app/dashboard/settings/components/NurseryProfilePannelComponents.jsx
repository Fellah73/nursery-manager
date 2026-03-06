import { AnimatePresence, motion } from "framer-motion";
import { Plus, X } from "lucide-react";
import { useState } from "react";
import { socialNetworks } from "./SettingsStaticData";

export const FormField = ({ label, icon: Icon, children, colors }) => (
  <div className="space-y-4">
    <label
      className={`flex items-center gap-2 tracking-wide text-base ${colors.label}`}
    >
      {Icon && <Icon className={`size-7  mr-4 ${colors.text.accent}`} />}
      {label}
    </label>
    {children}
  </div>
);

export const TextInput = ({
  value,
  onChange,
  placeholder,
  colors,
  type = "text",
}) => (
  <input
    type={type}
    value={value || ""}
    onChange={(e) => onChange(e.target.value)}
    placeholder={placeholder}
    className={`w-full px-4 py-3 rounded-2xl border-2 text-sm transition-all duration-200 outline-none focus:ring-2 ${colors.input}`}
  />
);

export const SocialNetworkManager = ({
  links,
  onChange,
  colors,
  theme,
  errors,
}) => {
  const [showPicker, setShowPicker] = useState(false);

  const addNetwork = (net) => {
    if (!links[net.integrationKey]) {
      onChange({ ...links, [net.integrationKey]: "" });
    }
    setShowPicker(false);
  };

  const updateLink = (key, value) => onChange({ ...links, [key]: value });
  const removeLink = (key) => {
    const updated = { ...links };
    delete updated[key];
    onChange(updated);
  };

  const activeNetworks = socialNetworks.filter(
    (n) => links[n.integrationKey] !== undefined
  );
  const availableNetworks = socialNetworks.filter(
    (n) => links[n.integrationKey] === undefined
  );

  return (
    <div className="space-y-3">
      {/* Add network button */}
      {availableNetworks.length > 0 && (
        <div className="relative">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowPicker(!showPicker)}
            className={`w-full py-3 px-4 rounded-2xl border-2 border-dashed text-lg tracking-wider font-semibold flex items-center justify-center gap-2 transition-colors ${
              theme === "dark"
                ? "border-gray-600 text-gray-400 hover:border-emerald-500 hover:text-emerald-400"
                : "border-gray-300 text-gray-500 hover:border-emerald-500 hover:text-emerald-600"
            }`}
          >
            <Plus className="size-8" />
            Ajouter un réseau social
          </motion.button>

          {/* Network picker dropdown */}
          <AnimatePresence>
            {showPicker && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className={`absolute top-full mb-2 left-0 right-0 z-20 p-3 rounded-2xl shadow-2xl border grid grid-cols-3 gap-2 ${
                  theme === "dark"
                    ? "bg-gray-800 border-gray-700"
                    : "bg-white border-gray-200"
                }`}
              >
                {availableNetworks.map((net) => (
                  <motion.button
                    key={net.key}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => addNetwork(net)}
                    className={`flex items-center gap-2 p-3 rounded-xl border text-base tracking-wide font-semibold transition-colors ${
                      colors.social[net.key]
                    }`}
                  >
                    <net.icon className={`size-6 ${net.color}`} />
                    {net.label}
                  </motion.button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Active social links */}
      <AnimatePresence>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
          {activeNetworks.map((net) => (
            <div className="flex flex-col space-y-2" key={net.key}>
              {/* Active Link */}
              <motion.div
                key={net.key}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
              >
                <div
                  className={`flex items-center gap-3 p-3 rounded-2xl border ${
                    colors.social[net.key]
                  }`}
                >
                  <net.icon className={`size-7 flex-shrink-0 ${net.color}`} />
                  <input
                    type="url"
                    value={links[net.integrationKey] || ""}
                    onChange={(e) =>
                      updateLink(net.integrationKey, e.target.value)
                    }
                    placeholder={net.placeholder}
                    className={`flex-1 bg-transparent border-none outline-none text-sm font-medium placeholder-current placeholder-opacity-40`}
                  />
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => removeLink(net.integrationKey)}
                    className="p-1 rounded-lg opacity-60 hover:opacity-100 transition-opacity"
                  >
                    <X className="w-4 h-4" />
                  </motion.button>
                </div>
              </motion.div>

              {/* Active Link Error */}
              {errors && errors[net.integrationKey] && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="pl-4 text-red-500 text-base mt-2 flex items-center gap-2"
                >
                  {errors[net.integrationKey]}
                </motion.p>
              )}
            </div>
          ))}
        </div>
      </AnimatePresence>
    </div>
  );
};
