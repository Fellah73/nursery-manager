import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { useEdgeStore } from "@/lib/edgestore";
import { AnimatePresence, motion } from "framer-motion";
import {
  AtSign,
  Building2,
  CheckCircle,
  Globe,
  Loader2,
  MapPin,
  Phone,
  Plus,
  Save,
  Star,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { settingsColors, socialNetworks } from "./SettingsStaticData";

// ── Form Field ────────────────────────────────────────────────────────────────
const FormField = ({ label, icon: Icon, children, colors }) => (
  <div className="space-y-2">
    <label className={`flex items-center gap-2 text-sm ${colors.label}`}>
      {Icon && <Icon className={`w-4 h-4 ${colors.text.accent}`} />}
      {label}
    </label>
    {children}
  </div>
);

// ── Text input ────────────────────────────────────────────────────────────────
const TextInput = ({ value, onChange, placeholder, colors, type = "text" }) => (
  <input
    type={type}
    value={value || ""}
    onChange={(e) => onChange(e.target.value)}
    placeholder={placeholder}
    className={`w-full px-4 py-3 rounded-2xl border-2 text-sm transition-all duration-200 outline-none focus:ring-2 ${colors.input}`}
  />
);

// ── Logo Upload ───────────────────────────────────────────────────────────────
const LogoUpload = ({ value, onChange, colors, theme }) => {
  const { edgestore } = useEdgeStore();
  const inputRef = useRef();
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleFile = async (file) => {
    if (!file) return;
    setUploading(true);
    setProgress(0);
    try {
      const res = await edgestore.publicFiles.upload({
        file,
        onProgressChange: (p) => setProgress(p),
      });
      onChange(res.url);
    } catch (e) {
      console.error(e);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="flex items-center gap-4">
      {/* Preview */}
      <div
        className={`w-20 h-20 rounded-2xl flex items-center justify-center overflow-hidden flex-shrink-0 border-2 ${
          theme === "dark" ? "border-gray-600 bg-gray-700" : "border-gray-200 bg-gray-100"
        }`}
      >
        {value ? (
          <img src={value} alt="Logo" className="w-full h-full object-cover" />
        ) : (
          <Building2 className={`w-8 h-8 ${colors.text.secondary}`} />
        )}
      </div>

      {/* Upload area */}
      <div className="flex-1">
        {uploading ? (
          <div className="space-y-2">
            <div className={`h-2 rounded-full overflow-hidden ${theme === "dark" ? "bg-gray-700" : "bg-gray-200"}`}>
              <motion.div
                animate={{ width: `${progress}%` }}
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"
              />
            </div>
            <p className={`text-xs ${colors.text.secondary}`}>Upload {progress}%</p>
          </div>
        ) : (
          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => inputRef.current?.click()}
              className={`flex-1 py-3 px-4 rounded-2xl border-2 border-dashed text-sm font-medium flex items-center justify-center gap-2 transition-colors ${
                theme === "dark"
                  ? "border-gray-600 text-gray-400 hover:border-emerald-500 hover:text-emerald-400"
                  : "border-gray-300 text-gray-500 hover:border-emerald-500 hover:text-emerald-600"
              }`}
            >
              <Upload className="w-4 h-4" />
              {value ? "Changer le logo" : "Uploader le logo"}
            </motion.button>

            {value && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onChange(null)}
                className={`p-3 rounded-2xl ${colors.button.danger}`}
              >
                <Trash2 className="w-4 h-4" />
              </motion.button>
            )}
          </div>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFile(e.target.files[0])}
        />
        <p className={`text-xs mt-1 ${colors.text.secondary}`}>
          PNG, JPG jusqu'à 2MB — recommandé: 200x200px
        </p>
      </div>
    </div>
  );
};

// ── Social Network Manager ────────────────────────────────────────────────────
const SocialNetworkManager = ({ links, onChange, colors, theme }) => {
  const [showPicker, setShowPicker] = useState(false);

  const addNetwork = (net) => {
    if (!links[net.key]) {
      onChange({ ...links, [net.key]: "" });
    }
    setShowPicker(false);
  };

  const updateLink = (key, value) => onChange({ ...links, [key]: value });
  const removeLink = (key) => {
    const updated = { ...links };
    delete updated[key];
    onChange(updated);
  };

  const activeNetworks = socialNetworks.filter((n) => links[n.key] !== undefined);
  const availableNetworks = socialNetworks.filter((n) => links[n.key] === undefined);

  return (
    <div className="space-y-3">
      {/* Active social links */}
      <AnimatePresence>
        {activeNetworks.map((net) => (
          <motion.div
            key={net.key}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div
              className={`flex items-center gap-3 p-3 rounded-2xl border ${colors.social[net.key]}`}
            >
              <net.icon className={`w-5 h-5 flex-shrink-0 ${net.color}`} />
              <input
                type="url"
                value={links[net.key] || ""}
                onChange={(e) => updateLink(net.key, e.target.value)}
                placeholder={net.placeholder}
                className={`flex-1 bg-transparent border-none outline-none text-sm font-medium placeholder-current placeholder-opacity-40`}
              />
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => removeLink(net.key)}
                className="p-1 rounded-lg opacity-60 hover:opacity-100 transition-opacity"
              >
                <X className="w-4 h-4" />
              </motion.button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Add network button */}
      {availableNetworks.length > 0 && (
        <div className="relative">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowPicker(!showPicker)}
            className={`w-full py-3 px-4 rounded-2xl border-2 border-dashed text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${
              theme === "dark"
                ? "border-gray-600 text-gray-400 hover:border-emerald-500 hover:text-emerald-400"
                : "border-gray-300 text-gray-500 hover:border-emerald-500 hover:text-emerald-600"
            }`}
          >
            <Plus className="w-4 h-4" />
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
                className={`absolute bottom-full mb-2 left-0 right-0 z-20 p-3 rounded-2xl shadow-2xl border grid grid-cols-2 gap-2 ${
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
                    className={`flex items-center gap-2 p-3 rounded-xl border text-sm font-semibold transition-colors ${colors.social[net.key]}`}
                  >
                    <net.icon className={`w-4 h-4 ${net.color}`} />
                    {net.label}
                  </motion.button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};

// ── Main Component ────────────────────────────────────────────────────────────
const NurseryProfilePanel = () => {
  const { theme } = useTheme();
  const { user } = useUser();
  const colors = settingsColors[theme];

  const [profile, setProfile] = useState({
    name: "",
    slogan: "",
    logo: null,
    email: "",
    address: "",
    phone: "",
    phone2: "",
    socialLinks: {},
  });

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // ── Fetch ──
  useEffect(() => {
    if (!user) return;
    const fetch_ = async () => {
      try {
        const res = await fetch(
          `http://localhost:3001/settings/profile?admin_id=${user.id}`
        );
        const data = await res.json();
        if (data.success && data.profile) {
          setProfile({
            ...data.profile,
            socialLinks: data.profile.socialLinks || {},
          });
        }
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    };
    fetch_();
  }, [user]);

  const update = (key, value) =>
    setProfile((prev) => ({ ...prev, [key]: value }));

  const handleSave = async () => {
    setIsSaving(true);
    setSaveSuccess(false);
    try {
      const res = await fetch(
        `http://localhost:3001/settings/profile?admin_id=${user.id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(profile),
        }
      );
      const data = await res.json();
      if (data.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className={`h-full flex items-center justify-center rounded-3xl ${colors.card} p-8`}>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        >
          <Loader2 className={`w-8 h-8 ${colors.text.accent}`} />
        </motion.div>
      </div>
    );
  }

  return (
    <div className={`h-full flex flex-col rounded-3xl overflow-hidden shadow-xl ${colors.card}`}>
      {/* Header */}
      <div
        className={`px-6 py-5 ${colors.sectionHeader} flex items-center gap-3`}
      >
        <div className="p-2 bg-white/20 rounded-xl">
          <Building2 className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-lg font-bold tracking-wide">Profil de la Crèche</h2>
          <p className="text-xs opacity-80">Identité et informations publiques</p>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">

        {/* ── Identité ── */}
        <div className="space-y-4">
          <p className={`text-xs font-bold uppercase tracking-widest ${colors.text.accent} flex items-center gap-2`}>
            <Star className="w-3.5 h-3.5" />
            Identité
          </p>

          {/* Logo */}
          <FormField label="Logo de la crèche" icon={Building2} colors={colors}>
            <LogoUpload
              value={profile.logo}
              onChange={(v) => update("logo", v)}
              colors={colors}
              theme={theme}
            />
          </FormField>

          <FormField label="Nom de la crèche" icon={Building2} colors={colors}>
            <TextInput
              value={profile.name}
              onChange={(v) => update("name", v)}
              placeholder="Little Stars Nursery"
              colors={colors}
            />
          </FormField>

          <FormField label="Slogan" icon={Star} colors={colors}>
            <TextInput
              value={profile.slogan}
              onChange={(v) => update("slogan", v)}
              placeholder="Caring • Learning • Growing"
              colors={colors}
            />
          </FormField>
        </div>

        {/* ── Contact ── */}
        <div className="space-y-4">
          <p className={`text-xs font-bold uppercase tracking-widest ${colors.text.accent} flex items-center gap-2`}>
            <Phone className="w-3.5 h-3.5" />
            Coordonnées
          </p>

          <FormField label="Email officiel" icon={AtSign} colors={colors}>
            <TextInput
              value={profile.email}
              onChange={(v) => update("email", v)}
              placeholder="contact@creche.com"
              type="email"
              colors={colors}
            />
          </FormField>

          <FormField label="Adresse" icon={MapPin} colors={colors}>
            <TextInput
              value={profile.address}
              onChange={(v) => update("address", v)}
              placeholder="123 Rue des Fleurs, Alger"
              colors={colors}
            />
          </FormField>

          <div className="grid grid-cols-2 gap-3">
            <FormField label="Téléphone principal" icon={Phone} colors={colors}>
              <TextInput
                value={profile.phone}
                onChange={(v) => update("phone", v)}
                placeholder="+213 555 00 11"
                type="tel"
                colors={colors}
              />
            </FormField>
            <FormField label="Téléphone secondaire" icon={Phone} colors={colors}>
              <TextInput
                value={profile.phone2}
                onChange={(v) => update("phone2", v)}
                placeholder="+213 666 00 22"
                type="tel"
                colors={colors}
              />
            </FormField>
          </div>
        </div>

        {/* ── Réseaux sociaux ── */}
        <div className="space-y-4">
          <p className={`text-xs font-bold uppercase tracking-widest ${colors.text.accent} flex items-center gap-2`}>
            <Globe className="w-3.5 h-3.5" />
            Réseaux Sociaux
          </p>

          <SocialNetworkManager
            links={profile.socialLinks}
            onChange={(v) => update("socialLinks", v)}
            colors={colors}
            theme={theme}
          />
        </div>
      </div>

      {/* Footer */}
      <div className={`px-6 py-4 border-t ${colors.border}`}>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSave}
          disabled={isSaving}
          className={`w-full py-3 rounded-2xl font-bold text-base tracking-wide flex items-center justify-center gap-3 transition-all duration-200 ${colors.button.primary}`}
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
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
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
                <CheckCircle className="w-5 h-5" />
                Profil sauvegardé !
              </motion.div>
            ) : (
              <motion.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2"
              >
                <Save className="w-5 h-5" />
                Sauvegarder le profil
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </div>
  );
};

export default NurseryProfilePanel;
