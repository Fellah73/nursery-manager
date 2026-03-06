import { useToast } from "@/components/ui/use-toast";
import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle,
  Clock,
  ListOrdered,
  Loader2,
  LockOpen,
  Save,
  SlidersHorizontal,
  UtensilsCrossedIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import { FaRegHourglass } from "react-icons/fa6";
import { MdOutlineTimeline, MdRestore } from "react-icons/md";
import { RiExpandHorizontalLine } from "react-icons/ri";
import DayTimeline from "./DayTimeline";
import {
  NumberInput,
  SettingRow,
  TimeInput,
} from "./NurserySettingsPannelComponents";
import { mealSlots, settingsColors } from "./SettingsStaticData";
import config from "@/config/environment";

const NurserySettingsPanel = () => {
  const { theme } = useTheme();
  const { user, nurserySettings } = useUser();
  const { toast } = useToast();
  const currentColors = settingsColors[theme];

  const [settings, setSettings] = useState({
    openingTime: "07:30",
    closingTime: "17:30",
    slotDuration: 60,
    slotInterval: 15,
    slotsPerDay: 4,
    breakfastDuration: 30,
    lunchDuration: 60,
    snackDuration: 30,
    napDuration: 60,
  });

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [resetedSuccess, setResetedSuccess] = useState(false);

  // get settings
  useEffect(() => {
    if (!user && !nurserySettings) return;
    setSettings({
      openingTime: nurserySettings ? nurserySettings.openingTime : "07:30",
      closingTime: nurserySettings ? nurserySettings.closingTime : "17:30",
      slotDuration: nurserySettings ? nurserySettings.slotDuration : 60,
      slotInterval: nurserySettings ? nurserySettings.slotInterval : 15,
      slotsPerDay: nurserySettings ? nurserySettings.slotsPerDay : 4,
      breakfastDuration: nurserySettings
        ? nurserySettings.breakfastDuration
        : 30,
      lunchDuration: nurserySettings ? nurserySettings.lunchDuration : 60,
      snackDuration: nurserySettings ? nurserySettings.snackDuration : 30,
      napDuration: nurserySettings ? nurserySettings.napDuration : 60,
    });
    setIsLoading(false);
  }, [nurserySettings, user]);

  const update = (key, value) =>
    setSettings((prev) => ({ ...prev, [key]: value }));

  // save settings to API
  const handleSaveSettings = async () => {
    try {
      const res = await fetch(`${config.apiUrl}/settings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
        credentials: "include",
      });

      if (!res.ok) {
        const responseText = await res.text();
        console.error("Failed to save settings:", responseText);
        return;
      }

      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        toast({
          title: "Paramètres sauvegardés !",
          description: "Vos paramètres ont été sauvegardés avec succès.",
          variant: "settingsSaved",
          size: "playful",
          animation: "bounce",
          duration: 3000,
        });
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        throw new Error("Failed to save settings");
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsSaving(false);
    }
  };

  // reset settings via API
  const handleResetSettings = async () => {
    try {
      const res = await fetch(`${config.apiUrl}/settings/reset`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });

      if (!res.ok) {
        const responseText = await res.text();
        console.error("Failed to reset settings:", responseText);
        return;
      }

      const data = await res.json();
      if (data.success) {
        setResetedSuccess(true);
        toast({
          title: "Paramètres réinitialisés !",
          description: "Vos paramètres ont été réinitialisés avec succès.",
          variant:
            theme === "light" ? "settingsResetLight" : "settingsResetDark",
          size: "playful",
          animation: "bounce",
          duration: 3000,
        });
        setSettings(data.settings);
        setTimeout(() => setResetedSuccess(false), 3000);
      } else {
        throw new Error("Failed to reset settings");
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsResetting(false);
    }
  };

  // global handler

  // handle settings save
  const handleSave = async () => {
    setIsSaving(true);
    setTimeout(() => {
      handleSaveSettings();
    }, 3000);
    setSaveSuccess(false);
  };

  // handle settings reset
  const handleReset = async () => {
    setIsResetting(true);
    setResetedSuccess(false);
    try {
      await handleResetSettings();
    } catch (error) {
      console.error("Error in handleReset:", error);
      setIsResetting(false);
    }
  };

  if (isLoading) {
    return (
      <div
        className={`h-full flex items-center justify-center rounded-3xl ${currentColors.card} p-8`}
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        >
          <Loader2 className={`w-8 h-8 ${currentColors.text.accent}`} />
        </motion.div>
      </div>
    );
  }

  return (
    <div
      className={`h-full flex flex-col rounded-3xl overflow-hidden shadow-xl ${currentColors.card}`}
    >
      {/* Header */}
      <div
        className={`px-6 py-5 ${currentColors.sectionHeader} flex items-center gap-3`}
      >
        {/* Icon + Title */}
        <div className="flex flex-row items-center gap-4">
          <div className="p-2">
            <Clock className="size-8" />
          </div>
          <div className="flex flex-col leading-tight tracking-wide items-start justify-center">
            <h2 className="text-xl font-bold tracking-wider">
              Configuration Horaires
            </h2>
            <p className={`text-base opacity-80 text-white`}>
              Paramètres des horaires de la journées
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div
        className={`flex-1 overflow-y-auto p-6 space-y-5 ${currentColors.page}`}
      >
        {/* Timeline */}
        <div className={`p-4 rounded-2xl ${currentColors.cardInner}`}>
          <p
            className={`text-base font-bold uppercase tracking-widest flex flex-row items-center justify-start mb-3 ${currentColors.text.primary}`}
          >
            <MdOutlineTimeline className={`size-8 mr-2`} /> Fil du Temps de la
            Journée
          </p>
          {nurserySettings && <DayTimeline settings={settings} theme={theme} />}
        </div>

        {/* Content */}
        <div className="grid grid-cols-2 gap-4">
          {/* LEFT COLUMN — Horaires & Créneaux */}
          <div className="space-y-4">
            {/* Horaires */}
            <div className="space-y-2">
              {/* Horaires Title */}
              <p
                className={`text-base font-bold uppercase tracking-widest ${currentColors.text.accent} flex items-center gap-1.5`}
              >
                <Clock className="size-4 mr-4 ml-2" /> Horaires
              </p>

              {/* Horaires Inputs (opening & closing) */}
              <div className="grid grid-cols-2 gap-4">
                {/* Opening Time */}
                <SettingRow
                  label="Ouverture"
                  sublabel="début journée"
                  icon={LockOpen}
                  currentColors={currentColors}
                >
                  <TimeInput
                    value={settings.openingTime}
                    onChange={(v) => update("openingTime", v)}
                    currentColors={currentColors}
                  />
                </SettingRow>
              </div>
            </div>

            {/* Slots Settings */}
            <div className="space-y-2">
              {/* Slots Title */}
              <p
                className={`text-base font-bold uppercase tracking-widest ${currentColors.text.accent} flex items-center gap-1.5`}
              >
                <SlidersHorizontal className="size-5 mr-4 ml-2" /> Créneaux
              </p>

              {/* Slots Inputs */}
              <div className="grid grid-cols-2 gap-4">
                {/* Slot Duration */}
                <SettingRow
                  label="Durée"
                  sublabel="créneau"
                  icon={FaRegHourglass}
                  currentColors={currentColors}
                >
                  <NumberInput
                    value={settings.slotDuration}
                    onChange={(v) => update("slotDuration", v)}
                    min={15}
                    max={240}
                    currentColors={currentColors}
                  />
                </SettingRow>

                {/* Slot Interval */}
                <SettingRow
                  label="Intervalle"
                  sublabel="entre eux"
                  icon={RiExpandHorizontalLine}
                  currentColors={currentColors}
                >
                  <NumberInput
                    value={settings.slotInterval}
                    onChange={(v) => update("slotInterval", v)}
                    min={5}
                    max={60}
                    currentColors={currentColors}
                  />
                </SettingRow>

                {/* Slots Per Day */}
                <SettingRow
                  label="Nombre"
                  sublabel="créneaux"
                  icon={ListOrdered}
                  currentColors={currentColors}
                >
                  <NumberInput
                    value={settings.slotsPerDay}
                    onChange={(v) => update("slotsPerDay", v)}
                    min={4}
                    max={5}
                    unit="tranche"
                    currentColors={currentColors}
                  />
                </SettingRow>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN — Meals */}
          <div className="space-y-2 mt-2">
            {/* Meals Title */}
            <p
              className={`text-base font-bold uppercase tracking-widest flex flex-row items-center ${currentColors.text.accent} gap-1.5`}
            >
              <UtensilsCrossedIcon className="size-5 mr-4 ml-2" /> Repas &
              Sieste
            </p>

            {/* Meals Inputs */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-12">
              {mealSlots.map((slot) => (
                <SettingRow
                  key={slot.key}
                  label={`${slot.label}`}
                  sublabel="minutes"
                  icon={slot.icon}
                  currentColors={currentColors}
                >
                  <NumberInput
                    value={settings[slot.key]}
                    onChange={(v) => update(slot.key, v)}
                    min={5}
                    max={180}
                    currentColors={currentColors}
                  />
                </SettingRow>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer (Reset & Save Button) */}
      <div
        className={` flex flex-row items-center justify-center px-6 py-4 border-t ${currentColors.border}`}
      >
        {/* Buttons */}
        <div className="flex flex-row gap-x-8">
          {/* Reset Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleReset}
            disabled={isResetting}
            className={`w-60 py-3 rounded-2xl font-bold text-base tracking-wide flex items-center justify-center gap-3 transition-all duration-200 ${currentColors.button.secondary}`}
          >
            <AnimatePresence mode="wait">
              {isResetting ? (
                <motion.div
                  key="resetting"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  >
                    <Loader2 className="w-5 h-5" />
                  </motion.div>
                  Restoring...
                </motion.div>
              ) : resetedSuccess ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2"
                >
                  <CheckCircle className="w-5 h-5 text-white" />
                  Resetd !
                </motion.div>
              ) : (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2 text-lg tracking-wider"
                >
                  <MdRestore className="size-7 mr-5" />
                  Réinitialiser
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>

          {/* Save Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSave}
            disabled={isSaving}
            className={`w-60 py-3 rounded-2xl font-bold text-base tracking-wide flex items-center justify-center gap-3 transition-all duration-200 ${currentColors.button.primary}`}
          >
            <AnimatePresence mode="wait">
              {isSaving ? (
                <motion.div
                  key="saving"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  >
                    <Loader2 className="w-5 h-5" />
                  </motion.div>
                  Sauvegarde...
                </motion.div>
              ) : saveSuccess ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2"
                >
                  <CheckCircle className="w-5 h-5 text-white" />
                  Sauvegardé !
                </motion.div>
              ) : (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2 text-lg tracking-wider"
                >
                  <Save className="size-7 mr-5" />
                  Sauvegarder
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default NurserySettingsPanel;