import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { useEdgeStore } from "@/lib/edgestore";
import { AnimatePresence, motion } from "framer-motion";
import {
  AtSign,
  Building2,
  CheckCircle,
  Codesandbox,
  Fingerprint,
  Globe,
  List,
  Loader2,
  MapPin,
  Phone,
  Save,
  School,
  Trash2,
  Upload,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BsFillPeopleFill } from "react-icons/bs";
import { FaLink } from "react-icons/fa6";
import { MdOutlineAddIcCall } from "react-icons/md";
import {
  FormField,
  SocialNetworkManager,
  TextInput,
} from "./NurseryProfilePannelComponents";
import { settingsColors } from "./settingsStaticData";

const LogoUpload = ({
  uploading,
  progress,
  value,
  onChange,
  colors,
  theme,
}) => {
  const inputRef = useRef();

  return (
    <div className="flex items-center gap-4">
      {/* Preview */}
      <div
        className={`size-40 rounded-2xl flex items-center justify-center overflow-hidden flex-shrink-0 border-2 ${
          theme === "dark"
            ? "border-gray-600 bg-gray-700"
            : "border-gray-200 bg-gray-100"
        }`}
      >
        {value ? (
          <img src={value} alt="Logo" className="size-full object-cover" />
        ) : (
          <Codesandbox className={`size-10 ${colors.text.secondary}`} />
        )}
      </div>

      {/* Upload area */}
      <div className="flex-1">
        {uploading ? (
          <div className="space-y-2">
            <div
              className={`h-2 rounded-full overflow-hidden ${
                theme === "dark" ? "bg-gray-700" : "bg-gray-200"
              }`}
            >
              <motion.div
                animate={{ width: `${progress}%` }}
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"
              />
            </div>
            <p className={`text-xs ${colors.text.secondary}`}>
              Upload {progress}%
            </p>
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

  const { edgestore } = useEdgeStore();
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [imageFile, setImageFile] = useState(null);

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // get nursery profile
  useEffect(() => {
    if (!user) return;
    const fetchProfile = async () => {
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
    fetchProfile();
  }, [user]);

  const update = (key, value) =>
    setProfile((prev) => ({ ...prev, [key]: value }));

  const handleFile = async () => {
    if (!imageFile) return;
    setUploading(true);
    setProgress(0);
    try {
      const res = await edgestore.publicFiles.upload({
        imageFile,
        onProgressChange: (p) => setProgress(p),
      });

      if (res.url) {
        update("logo", res.url);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setUploading(false);
    }
  };

  const handleSaveProfile = async () => {
    // upload new logo if changed
    await handleFile();

    try {
      const res = await fetch(
        `http://localhost:3001/settings/profile?admin_id=${user.id}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: profile.name,
            slogan: profile.slogan,
            logo: profile.logo,
            email: profile.email,
            address: profile.address,
            phone: profile.phone,
            phone2: profile.phone2,
            socialLinks: profile.socialLinks,
          }),
        }
      );

      if (!res.ok) {
        const responseText = await res.text();
        console.error(`Failed to save profile: ${responseText}`);
        return;
      }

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

  const handleSave = async () => {
    setIsSaving(true);
    setSaveSuccess(false);
    await handleSaveProfile();

    setIsSaving(false);
  };

  if (isLoading) {
    return (
      <div
        className={`h-full flex items-center justify-center rounded-3xl ${colors.card} p-8`}
      >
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
    <div
      className={`h-full flex flex-col rounded-3xl overflow-hidden border ${colors.border} shadow-xl ${colors.card}`}
    >
      {/* Header */}
      <div
        className={`px-6 py-5 ${colors.sectionHeader} flex items-center gap-3`}
      >
        <div className="p-2">
          <BsFillPeopleFill className="size-10" />
        </div>
        <div className="flex flex-col items-start justify-center">
          <h2 className="text-2xl font-bold tracking-wide">
            Profil de la Crèche
          </h2>
          <p className="text-base tracking-wider opacity-80">
            Identité et informations publiques
          </p>
        </div>
      </div>

      {/* Content */}
      <div className={`flex-1 overflow-y-auto p-6 space-y-6 ${colors.page}`}>
        {/* Identité */}
        <div className="space-y-4">
          <p
            className={`text-lg font-bold uppercase tracking-widest ${colors.text.accent} flex items-center gap-2`}
          >
            <Fingerprint className="size-6 mr-4" />
            Identité
          </p>

          {/* Logo */}
          <FormField label="Logo de la crèche" icon={School} colors={colors}>
            <LogoUpload
              uploading={uploading}
              progress={progress}
              value={profile.logo}
              onChange={(v) => setImageFile(v)}
              colors={colors}
              theme={theme}
            />
          </FormField>

          {/* Name & Slogan */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Name */}
            <FormField
              label="Nom de la crèche"
              icon={Building2}
              colors={colors}
            >
              <TextInput
                value={profile.name}
                onChange={(v) => update("name", v)}
                placeholder="Little Stars Nursery"
                colors={colors}
              />
            </FormField>

            {/* Slogan */}
            <FormField label="Slogan" icon={List} colors={colors}>
              <TextInput
                value={profile.slogan}
                onChange={(v) => update("slogan", v)}
                placeholder="Caring • Learning • Growing"
                colors={colors}
              />
            </FormField>
          </div>
        </div>

        {/* Contact */}
        <div className="space-y-4">
          <p
            className={`mb-6 text-lg font-bold uppercase tracking-widest ${colors.text.accent} flex items-center gap-2`}
          >
            <FaLink className="size-7 mr-4" />
            Coordonnées
          </p>

          {/* Email  & Adresse */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Email */}
            <FormField label="Email officiel" icon={AtSign} colors={colors}>
              <TextInput
                value={profile.email}
                onChange={(v) => update("email", v)}
                placeholder="contact@creche.com"
                type="email"
                colors={colors}
              />
            </FormField>

            {/* Adresse */}
            <FormField label="Adresse" icon={MapPin} colors={colors}>
              <TextInput
                value={profile.address}
                onChange={(v) => update("address", v)}
                placeholder="123 Rue des Fleurs, Alger"
                colors={colors}
              />
            </FormField>
          </div>

          {/* Téléphones */}
          <div className="grid grid-cols-2 gap-3">
            {/* Téléphone principal */}
            <FormField label="Téléphone principal" icon={Phone} colors={colors}>
              <TextInput
                value={profile.phone}
                onChange={(v) => update("phone", v)}
                placeholder="+213 555 00 11"
                type="tel"
                colors={colors}
              />
            </FormField>

            {/* Téléphone secondaire */}
            <FormField
              label="Téléphone secondaire"
              icon={MdOutlineAddIcCall}
              colors={colors}
            >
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

        {/* Social Media */}
        <div className="space-y-4">
          {/* Social Media Label */}
          <p
            className={`mb-4 text-lg font-bold uppercase tracking-widest ${colors.text.accent} flex items-center gap-2`}
          >
            <Globe className="size-7 mr-4" />
            Réseaux Sociaux
          </p>

          {/* Social Media links manager */}
          <SocialNetworkManager
            links={profile.socialLinks}
            onChange={(v) => update("socialLinks", v)}
            colors={colors}
            theme={theme}
          />
        </div>
      </div>

      {/* Footer */}
      <div className={`px-6 py-4 border-t flex items-center justify-center ${colors.border}`}>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSave}
          disabled={isSaving}
          className={`w-72 py-3 rounded-2xl font-bold text-base tracking-wide flex items-center justify-center gap-3 transition-all duration-200 ${colors.button.primary}`}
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
                <CheckCircle className="size-10" />
                Profil sauvegardé !
              </motion.div>
            ) : (
              <motion.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2 text-lg tracking-wider font-thin"
              >
                <Save className="size-6 mr-4" />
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
