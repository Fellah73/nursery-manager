import { Progress } from "@/components/ui/progress";
import { useTheme } from "@/contexts/ThemeContext";
import { useUser } from "@/contexts/UserContext";
import { useEdgeStore } from "@/lib/edgestore";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  Calendar,
  Images,
  MapPin,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { CgBoy, CgGirl } from "react-icons/cg";
import {
  eventsSectionColors,
  eventTypeOptions,
  modalVariants,
} from "./EventsStaticData";
import config from "@/config/environment";

const EventMediaModal = ({
  isOpen,
  onClose,
  event,
  eventID,
  eventImages,
  type,
}) => {
  const { theme } = useTheme();
  const { user } = useUser();
  const { edgestore } = useEdgeStore();

  const [images, setImages] = useState([]);
  const [existingImages, setExistingImages] = useState(eventImages || []);
  const [previews, setPreviews] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({});
  const [errors, setErrors] = useState({});

  const currentColors = eventsSectionColors[theme];
  const eventTypeOption = eventTypeOptions.find(
    (option) => option.value === event?.eventType
  );

  const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
    // Handle rejected files
    if (rejectedFiles.length > 0) {
      const errorMessages = rejectedFiles.map((file) => {
        if (file.file.size > 5 * 1024 * 1024) {
          return `${file.file.name}: Fichier trop volumineux (max 5MB)`;
        }
        return `${file.file.name}: Format non supporté`;
      });
      setErrors({ upload: errorMessages.join(", ") });
      return;
    }

    // Process accepted files
    const newFiles = acceptedFiles.map((file) => ({
      file,
      id: Math.random().toString(36).substr(2, 9),
      preview: URL.createObjectURL(file),
    }));

    setImages((prev) => [...prev, ...newFiles]);
    setPreviews((prev) => [...prev, ...newFiles.map((f) => f.preview)]);
    setErrors({});
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".png", ".jpg", ".jpeg", ".gif", ".webp"],
    },
    maxSize: 5 * 1024 * 1024, // 5MB
    multiple: true,
  });

  const handleRemoveImage = (imageId, imageURL) => {
    if (imageId) {
      setImages((prev) => {
        const filtered = prev.filter((img) => img.id !== imageId);
        const removedImg = prev.find((img) => img.id === imageId);
        if (removedImg) {
          URL.revokeObjectURL(removedImg.preview);
        }
        return filtered;
      });
    }

    if (imageURL) {
      setExistingImages((prev) =>
        prev.filter((img) => img.mediaUrl !== imageURL)
      );
    }
  };

  const uploadEventImages = async () => {
    if (!images.length || images.length === 0) return;

    try {
      const uploadPromises = images.map((img) => {
        return new Promise((resolve, reject) => {
          setTimeout(() => {
            edgestore.publicFiles
              .upload({
                file: img.file,
                input: { type: "post" },
                onProgressChange(progress) {
                  setTimeout(() => {
                    setUploadProgress((prev) => ({
                      ...prev,
                      [img.id]: progress,
                    }));
                  }, 800);
                },
              })
              .then(resolve)
              .catch(reject);
          }, 400);
        });
      });

      const results = await Promise.all(uploadPromises);

      return results.filter(Boolean);
    } catch (error) {
      console.error("Erreur lors de l'upload de la photo de profil:", error);
      setErrors({
        profilePicture: "Erreur lors de l'upload de la photo de profil",
      });
      return null;
    }
  };

  // Upload images to server
  const uploadEventToApi = async (eventImages) => {
    let mediaArray = [];

    if (type === "create") {
      mediaArray = eventImages ? eventImages.map((img) => img.url) : [];
    } else {
      const newImageUrls = eventImages ? eventImages.map((img) => img.url) : [];
      const existingImageUrls =
        existingImages.length > 0
          ? existingImages.map((img) => img.mediaUrl)
          : [];

      mediaArray = [...newImageUrls, ...existingImageUrls];
    }

    try {
      const response = await fetch(
        `${config.apiUrl}/events/${eventID}/media?admin_id=${user.id}`,
        {
          method: type === "create" ? "POST" : "PUT",
          body: JSON.stringify({
            media: mediaArray,
          }),
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        const responseText = await response.text();
        console.error("respones text ", responseText);
        return;
      }

      const data = await response.json();

      if (data.success) {
        onClose(true);
      } else {
        console.error("Erreur API:", data.message || "Unknown error");
      }
    } catch (error) {
      console.error(
        "Erreur lors de l'upload des images de l'événement:",
        error
      );
    } finally {
      setIsUploading(false);
    }
  };

  const handleUpload = async () => {
    if (type === "create" && images.length === 0) {
      setErrors({ submit: "Veuillez sélectionner au moins une image" });
      return;
    }

    setIsUploading(true);
    setErrors({});
    setUploadProgress({});

    try {
      const eventImages = await uploadEventImages();
      await uploadEventToApi(eventImages);
    } catch (error) {
      setErrors({ submit: "Erreur lors de la création de l'utilisateur" });
    }
  };

  const handleClose = () => {
    images.forEach((img) => URL.revokeObjectURL(img.preview));
    setImages([]);
    setPreviews([]);
    setErrors({});
    setUploadProgress({});
    onClose(false);
  };

  if (!event) return null;

  return (
    <>
      {/* Modal Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={handleClose}
          >
            <motion.div
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
              className={`w-full max-w-7xl max-h-[100vh] overflow-hidden rounded-3xl shadow-2xl ${
                theme === "dark"
                  ? "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
                  : "bg-gradient-to-br from-pink-100 via-pink-50 to-white"
              }`}
            >
              {/* Header */}
              <div
                className={`relative px-8 py-6 border-b ${
                  theme === "dark" ? "border-gray-700/50" : "border-gray-400/50"
                }`}
              >
                <div className="flex items-center gap-4">
                  {/* Icon */}
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 200 }}
                    className={`p-4 rounded-2xl ${
                      theme === "dark"
                        ? "bg-emerald-500 text-white"
                        : "bg-emerald-700 text-gray-800"
                    } shadow-lg`}
                  >
                    <Images className="w-7 h-7 text-white" />
                  </motion.div>

                  {/* Title */}
                  <div className="flex-1">
                    <motion.h2
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`text-2xl font-bold tracking-wide ${
                        theme === "dark" ? "text-white" : "text-gray-900"
                      }`}
                    >
                      {type === "create" ? "Ajouter des" : "Modifier vos"}{" "}
                      Photos
                    </motion.h2>
                    <motion.p
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 }}
                      className={`text-base ${currentColors.text.secondary}`}
                    >
                      Uploadez les photos de l'event
                    </motion.p>
                  </div>

                  {/* Close Button */}
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleClose}
                    className={`p-2 rounded-xl transition-colors ${
                      currentColors.button.secondary
                    } ${theme === "light" && "text-pink-500"}`}
                  >
                    <X className="w-6 h-6" />
                  </motion.button>
                </div>
              </div>

              {/* Content */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-8 overflow-y-auto max-h-[calc(90vh-180px)]">
                {/* Left Side - Image Upload Grid */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Upload Zone */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    {...getRootProps()}
                    className={`relative border-3 border-dashed rounded-3xl p-8 transition-all duration-300 cursor-pointer ${
                      isDragActive
                        ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 scale-105"
                        : errors.upload
                        ? "border-red-400 bg-red-50 dark:bg-red-900/20"
                        : theme === "dark"
                        ? "border-gray-600 bg-gray-800/50 hover:border-emerald-500 hover:bg-gray-700/50"
                        : "border-pink-300 bg-pink-50 hover:border-emerald-500 hover:bg-emerald-50/50"
                    }`}
                  >
                    <input {...getInputProps()} />
                    <div className="flex flex-col items-center justify-center space-y-4">
                      <motion.div
                        animate={isDragActive ? { scale: [1, 1.2, 1] } : {}}
                        transition={{
                          duration: 0.5,
                          repeat: isDragActive ? Infinity : 0,
                        }}
                        className={`w-20 h-20 rounded-full flex items-center justify-center ${
                          isDragActive
                            ? "bg-emerald-500"
                            : theme === "dark"
                            ? "bg-gray-700"
                            : "bg-pink-200"
                        }`}
                      >
                        <Upload
                          className={`size-10 ${
                            isDragActive
                              ? "text-white"
                              : theme === "dark"
                              ? "text-gray-400"
                              : "text-pink-500"
                          }`}
                        />
                      </motion.div>

                      <div className="text-center">
                        <p
                          className={`text-lg font-semibold mb-2 ${
                            theme === "dark" ? "text-gray-200" : "text-gray-700"
                          }`}
                        >
                          {isDragActive
                            ? "Déposez les images ici..."
                            : "Glissez-déposez vos images"}
                        </p>
                        <p
                          className={`text-sm mt-2 ${currentColors.text.secondary}`}
                        >
                          PNG, JPG, GIF jusqu'à 5MB
                        </p>
                      </div>
                    </div>
                  </motion.div>

                  {errors.upload && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-2 text-red-500 text-sm bg-red-50 dark:bg-red-900/20 p-3 rounded-xl"
                    >
                      <AlertCircle className="w-4 h-4" />
                      {errors.upload}
                    </motion.div>
                  )}

                  {/* Images Grid */}
                  {(images.length > 0 || existingImages.length > 0) && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      <h3
                        className={`text-lg font-bold mb-4 ${
                          theme === "dark" ? "text-gray-200" : "text-gray-800"
                        }`}
                      >
                        Images à Uploader (
                        {images.length + existingImages.length})
                      </h3>
                      <div
                        className={`grid ${
                          images.length + existingImages.length < 6
                            ? "grid-cols-3 gap-4"
                            : "grid-cols-4 gap-3"
                        }`}
                      >
                        {/* Existing Images */}
                        {existingImages.map((image, index) => (
                          <motion.div
                            key={image.imageURL || image.mediaUrl}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                            className={`relative group aspect-square rounded-2xl overflow-hidden ${
                              theme === "dark"
                                ? "bg-gray-700 border border-gray-600"
                                : "bg-white border border-gray-200"
                            }`}
                          >
                            {/* Image */}
                            <img
                              src={image.mediaUrl}
                              alt={`Preview ${index + 1}`}
                              className="w-full h-full object-cover"
                            />

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() =>
                                  handleRemoveImage(null, image.mediaUrl)
                                }
                                className="p-2 bg-red-500 rounded-full text-white shadow-lg"
                              >
                                <Trash2 className="w-5 h-5" />
                              </motion.button>
                            </div>

                            {/* Order Badge */}
                            <div className="absolute top-2 left-2 bg-emerald-500 text-white text-xs font-bold px-2 py-1 rounded-lg">
                              #{index + 1}
                            </div>
                          </motion.div>
                        ))}

                        {/* New Images */}
                        {images.map((image, index) => (
                          <div
                            className="flex flex-col items-center gap-y-4"
                            key={image.id}
                          >
                            <Progress
                              progressColor={"bg-emerald-500"}
                              value={uploadProgress[image.id] || 0}
                              className={`mt-2 ${
                                (images.length + existingImages.length) < 6
                                  ? "w-60"
                                  : "w-44"
                              } bg-white rounded-full h-2.5 border ${
                                theme === "dark"
                                  ? "border-gray-600 bg-gray-700/50"
                                  : "border-pink-300 bg-pink-50"
                              }`}
                            />
                            <motion.div
                              key={image.id}
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: index * 0.05 }}
                              className={`relative group aspect-square rounded-2xl overflow-hidden ${
                                theme === "dark"
                                  ? "bg-gray-700 border border-gray-600"
                                  : "bg-white border border-gray-200"
                              }`}
                            >
                              {/* Image */}
                              <img
                                src={image.preview || image.mediaUrl}
                                alt={`Preview ${index + 1}`}
                                className="w-full h-full object-cover"
                              />

                              {/* Overlay */}
                              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                                <motion.button
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() =>
                                    handleRemoveImage(image.id, null)
                                  }
                                  className="p-2 bg-red-500 rounded-full text-white shadow-lg"
                                >
                                  <Trash2 className="w-5 h-5" />
                                </motion.button>
                              </div>

                              {/* Order Badge */}
                              <div className="absolute top-2 left-2 bg-emerald-500 text-white text-xs font-bold px-2 py-1 rounded-lg">
                                #{index + 1}
                              </div>
                            </motion.div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Right Side - Event Info */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className={`lg:col-span-1 rounded-3xl p-6 tracking-wider ${
                    theme === "dark"
                      ? "bg-gray-800/50 border border-gray-700"
                      : "bg-pink-100 border border-pink-200"
                  }`}
                >
                  <h3
                    className={`text-lg font-bold mb-6 ${
                      theme === "dark" ? "text-gray-200" : "text-gray-800"
                    }`}
                  >
                    Informations sur l'événement
                  </h3>

                  <div className="space-y-6">
                    {/* Event Type */}
                    <div>
                      <p
                        className={`text-base font-semibold mb-2 tracking-wider ${currentColors.text.secondary}`}
                      >
                        Type
                      </p>
                      <div
                        className={`flex items-center gap-3 p-3 rounded-xl ${
                          currentColors.eventType[event.eventType]
                        }`}
                      >
                        {eventTypeOption && (
                          <>
                            <eventTypeOption.icon className="w-6 h-6" />
                            <span className="font-semibold">
                              {eventTypeOption.label}
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Title */}
                    <div>
                      <p
                        className={`text-base font-semibold mb-2 tracking-wider ${currentColors.text.secondary}`}
                      >
                        Titre
                      </p>
                      <p
                        className={`font-semibold text-lg ${currentColors.text.primary}`}
                      >
                        {event.title}
                      </p>
                    </div>

                    {/* Description */}
                    {event.description && (
                      <div>
                        <p
                          className={`text-base font-semibold mb-2 tracking-wider ${currentColors.text.secondary}`}
                        >
                          Description
                        </p>
                        <p
                          className={`text-lg leading-relaxed ${currentColors.text.primary}`}
                        >
                          {event.description}
                        </p>
                      </div>
                    )}

                    {/* Child (if birthday) */}
                    {event.eventType === "BIRTHDAY" && event.child && (
                      <div>
                        <p
                          className={`text-base font-semibold mb-2 tracking-wider ${currentColors.text.secondary}`}
                        >
                          Enfant
                        </p>

                        <div className="flex items-center gap-3 p-3 rounded-xl">
                          {event.child.profile_picture ? (
                            <img
                              src={event.child.profile_picture}
                              alt={event.child.full_name}
                              className="w-10 h-10 rounded-full object-cover"
                            />
                          ) : (
                            <div
                              className={`w-12 h-12 rounded-full flex items-center justify-center ${
                                event.child.gender === "H"
                                  ? "bg-blue-400"
                                  : "bg-pink-400"
                              } ring-2 ring-white shadow-lg`}
                            >
                              {event.child.gender === "H" ? (
                                <CgBoy className={`w-6 h-6 text-white`} />
                              ) : (
                                <CgGirl className={`w-6 h-6 text-white`} />
                              )}
                            </div>
                          )}
                          <span
                            className={`font-semibold ${currentColors.text.primary}`}
                          >
                            {event.child.full_name}
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Location */}
                    {event.location && (
                      <div>
                        <p
                          className={`text-base font-semibold mb-2 tracking-wider ${currentColors.text.secondary}`}
                        >
                          Lieu
                        </p>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-5 h-5 text-emerald-500" />
                          <p
                            className={`font-medium ${currentColors.text.primary}`}
                          >
                            {event.location}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Date */}
                    <div>
                      <p
                        className={`text-base font-semibold mb-2 tracking-wider ${currentColors.text.secondary}`}
                      >
                        Date
                      </p>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-emerald-500" />
                        <p
                          className={`font-medium ${currentColors.text.primary}`}
                        >
                          {new Date(event.eventDate).toLocaleDateString(
                            "fr-FR",
                            {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            }
                          )}
                        </p>
                      </div>
                    </div>

                    {/* Stats */}
                    <div
                      className={`p-4 rounded-xl ${
                        theme === "dark"
                          ? "bg-emerald-900/20 border border-emerald-800"
                          : "bg-emerald-50 border border-emerald-200"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-base tracking-wider font-medium ${
                            theme === "dark" ? "text-gray-300" : "text-gray-700"
                          }`}
                        >
                          Total photos
                        </span>
                        <span className="text-2xl font-bold text-emerald-600">
                          {images.length}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Footer */}
              <div
                className={`px-8 py-4 border-t ${
                  theme === "dark" ? "border-gray-700/50" : "border-gray-400/50"
                }`}
              >
                {/* Error Message */}
                {errors.submit && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-2 p-2 rounded-xl bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-600"
                  >
                    <div className="flex items-center gap-3">
                      <AlertCircle className="w-5 h-5 text-red-600" />
                      <p className="font-medium text-red-700 dark:text-red-400">
                        {errors.submit}
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* Action Buttons */}
                <div className="flex justify-end gap-4">
                  {/* Cancel Button */}
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleClose}
                    disabled={isUploading}
                    className={`px-8 py-4 rounded-2xl font-semibold transition-all duration-200 ${
                      theme === "dark"
                        ? "bg-gray-700 hover:bg-gray-600 text-gray-200 border border-gray-600"
                        : "bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-300"
                    } disabled:opacity-50 flex items-center gap-2`}
                  >
                    <X className="w-5 h-5" />
                    Annuler
                  </motion.button>

                  {/* Upload Button */}
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleUpload}
                    disabled={
                      isUploading || (type === "create" && images.length === 0)
                    }
                    className="px-8 py-4 rounded-2xl font-semibold transition-all duration-200 bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg hover:shadow-xl disabled:opacity-50 flex items-center gap-2"
                  >
                    {isUploading ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        >
                          <Upload className="w-5 h-5" />
                        </motion.div>
                        Upload en cours...
                      </>
                    ) : (
                      <>
                        <Upload className="w-5 h-5" />
                        Uploader les images
                      </>
                    )}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default EventMediaModal;
