// components/SchedulePDFExport.jsx
import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  pdf,
  Image,
} from "@react-pdf/renderer";

// Styles pour le PDF en format paysage
const styles = StyleSheet.create({
  page: {
    flexDirection: "column",
    backgroundColor: "#ffffff",
    padding: 0,
    fontSize: 10,
    fontFamily: "Helvetica",
    position: "relative",
    size: [842, 595], // A4 paysage en points (landscape)
  },

  // Header stylé
  header: {
    backgroundColor: "#2563eb",
    backgroundImage:
      "linear-gradient(135deg, #2563eb 0%, #1d4ed8 50%, #1e40af 100%)",
    padding: 20,
    marginBottom: 20,
    position: "relative",
  },

  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    position: "relative",
    zIndex: 2,
  },

  logoSection: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  logo: {
    width: 45,
    height: 45,
    borderRadius: 50,
    backgroundColor: "white",
    marginRight: 12,
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },

  logoImage: {
    width: 35,
    height: 35,
    objectFit: "cover",
    borderRadius: 50,
  },

  nurseryInfo: {
    flexDirection: "column",
  },

  nurseryName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "white",
    marginBottom: 2,
    textTransform: "uppercase",
    letterSpacing: 1,
  },

  nurseryTagline: {
    fontSize: 9,
    color: "#bfdbfe",
    fontStyle: "italic",
  },

  headerRight: {
    alignItems: "flex-end",
  },

  documentTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "white",
    marginBottom: 3,
    textAlign: "right",
  },

  documentSubtitle: {
    fontSize: 11,
    color: "#dbeafe",
    textAlign: "right",
  },

  // Corps du document
  content: {
    padding: 15,
    flex: 1,
    marginBottom: 100,
  },

  classInfoHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
    backgroundColor: "#f7fafc",
    padding: 10,
    borderRadius: 8,
  },

  classInfoItem: {
    flexDirection: "column",
    alignItems: "center",
  },

  classInfoLabel: {
    fontSize: 7,
    color: "#718096",
    marginBottom: 2,
    textTransform: "uppercase",
    fontWeight: "bold",
  },

  classInfoValue: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#2d3748",
  },

  // Grille du planning
  scheduleGrid: {
    flexDirection: "column",
    flex: 1,
  },

  timeHeader: {
    flexDirection: "row",
    backgroundColor: "#e2e8f0",
    borderBottomWidth: 2,
    borderBottomColor: "#cbd5e0",
  },

  timeCell: {
    width: "20%",
    padding: 6,
    borderRightWidth: 1,
    borderRightColor: "#cbd5e0",
    alignItems: "center",
    justifyContent: "center",
  },

  timeText: {
    fontSize: 8,
    fontWeight: "bold",
    color: "#2d3748",
    textAlign: "center",
  },

  dayRow: {
    flexDirection: "row",
    minHeight: 55,
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
  },

  dayLabel: {
    width: "20%",
    backgroundColor: "#f7fafc",
    padding: 8,
    borderRightWidth: 1,
    borderRightColor: "#cbd5e0",
    justifyContent: "center",
    alignItems: "center",
  },

  dayText: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#2d3748",
    textAlign: "center",
  },

  slotCell: {
    width: "20%",
    padding: 3,
    borderRightWidth: 1,
    borderRightColor: "#e2e8f0",
    justifyContent: "center",
    alignItems: "center",
    minHeight: 55,
  },

  // Styles pour les activités
  activityCard: {
    borderRadius: 6,
    padding: 6,
    margin: 1,
    minHeight: 40,
    justifyContent: "center",
    alignItems: "center",
    width: "95%",
  },

  // Couleurs par catégorie
  sportCard: {
    backgroundColor: "#10b981",
  },

  artCard: {
    backgroundColor: "#84cc16",
  },

  musicCard: {
    backgroundColor: "#a855f7",
  },

  readingCard: {
    backgroundColor: "#f59e0b",
  },

  gameCard: {
    backgroundColor: "#ec4899",
  },

  scienceCard: {
    backgroundColor: "#06b6d4",
  },

  libreCard: {
    backgroundColor: "#6b7280",
  },

  activityText: {
    fontSize: 11,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
    marginBottom: 2,
  },

  locationText: {
    fontSize: 9,
    color: "rgba(255,255,255,0.9)",
    textAlign: "center",
  },

  // Footer
  footerContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 15,
    paddingBottom: 10,
  },

  statsFooter: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#10b981",
    padding: 10,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    marginBottom: 1,
  },

  statFooterItem: {
    alignItems: "center",
  },

  statFooterLabel: {
    fontSize: 7,
    color: "white",
    marginBottom: 2,
    textTransform: "uppercase",
    fontWeight: "bold",
  },

  statFooterValue: {
    fontSize: 11,
    fontWeight: "bold",
    color: "white",
  },

  emergencyInfoFooter: {
    backgroundColor: "#f59e0b",
    padding: 8,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },

  emergencyTextFooter: {
    fontSize: 6,
    color: "white",
    textAlign: "center",
    lineHeight: 1.3,
  },
});

// Composant Document PDF
const SchedulePDFDocument = ({ weeklySchedule }) => {
  const getCurrentDate = () => {
    return new Date().toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Mapping des jours (seulement du dimanche au jeudi)
  const dayMapping = {
    SUNDAY: "Dimanche",
    MONDAY: "Lundi",
    TUESDAY: "Mardi",
    WEDNESDAY: "Mercredi",
    THURSDAY: "Jeudi",
  };

  // Créneaux horaires selon vos spécifications exactes
  const timeSlots = [
    "08:30-10:00",
    "10:15-11:45",
    "14:00-15:30",
    "15:45-17:15",
  ];

  // Fonction pour obtenir le style de la carte selon la catégorie
  const getActivityCardStyle = (category) => {
    const baseStyle = [styles.activityCard];
    switch (category?.toUpperCase()) {
      case "SPORT":
        return [...baseStyle, styles.sportCard];
      case "ART":
        return [...baseStyle, styles.artCard];
      case "MUSIC":
        return [...baseStyle, styles.musicCard];
      case "READING":
        return [...baseStyle, styles.readingCard];
      case "GAME":
        return [...baseStyle, styles.gameCard];
      case "SCIENCE":
        return [...baseStyle, styles.scienceCard];
      default:
        return [...baseStyle, styles.libreCard];
    }
  };

  // Fonction pour vérifier si une activité est dans un créneau donné
  const getActivityForTimeSlot = (daySlots, timeSlot) => {
    if (!daySlots) return null;

    const [startTime, endTime] = timeSlot.split("-");

    return daySlots.find((slot) => {
      const slotStart = slot.startTime;
      const slotEnd = slot.endTime;

      // Comparaison directe des heures pour correspondre aux créneaux
      return (
        slotStart === startTime.replace(":", ":") ||
        (slotStart >= startTime.replace(":", ":") &&
          slotStart < endTime.replace(":", ":")) ||
        (slotEnd > startTime.replace(":", ":") &&
          slotEnd <= endTime.replace(":", ":"))
      );
    });
  };

  // Calcul des statistiques
  const calculateStats = () => {
    let totalActivities = 0;
    let activitiesPerCategory = {};

    Object.values(weeklySchedule?.slots || {}).forEach((daySlots) => {
      if (daySlots) {
        totalActivities += daySlots.length;
        daySlots.forEach((slot) => {
          const category = slot.category || "LIBRE";
          activitiesPerCategory[category] =
            (activitiesPerCategory[category] || 0) + 1;
        });
      }
    });

    return { totalActivities, activitiesPerCategory };
  };

  const stats = calculateStats();

  return (
    <Document>
      <Page size="A4" style={styles.page} orientation="landscape">
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <View style={styles.logoSection}>
              <View style={styles.logo}>
                <Image
                  src="https://files.edgestore.dev/643tuked7tdgupmf/publicFiles/_public/12c0d7a0-dadc-4fad-9bbe-f1903e561ae6.png"
                  style={styles.logoImage}
                />
              </View>
              <View style={styles.nurseryInfo}>
                <Text style={styles.nurseryName}>Little Stars Nursery</Text>
                <Text style={styles.nurseryTagline}>
                  Caring • Learning • Growing
                </Text>
              </View>
            </View>
            <View style={styles.headerRight}>
              <Text style={styles.documentTitle}>PLANNING HEBDOMADAIRE</Text>
              <Text style={styles.documentSubtitle}>
                Classe {weeklySchedule?.classroom?.name} •{" "}
                {weeklySchedule?.classroom?.category}
              </Text>
              <Text
                style={[styles.documentSubtitle, { fontSize: 8, marginTop: 2 }]}
              >
                {getCurrentDate()}
              </Text>
            </View>
          </View>
        </View>

        {/* Contenu principal */}
        <View style={styles.content}>
          {/* Informations de la classe */}
          <View style={styles.classInfoHeader}>
            <View style={styles.classInfoItem}>
              <Text style={styles.classInfoLabel}>Capacité</Text>
              <Text style={styles.classInfoValue}>
                {weeklySchedule?.classroom?.capacity || 0}
              </Text>
            </View>
            <View style={styles.classInfoItem}>
              <Text style={styles.classInfoLabel}>Tranche d'âge</Text>
              <Text style={styles.classInfoValue}>
                {weeklySchedule?.classroom?.ageMin}-
                {weeklySchedule?.classroom?.ageMax} ans
              </Text>
            </View>
            <View style={styles.classInfoItem}>
              <Text style={styles.classInfoLabel}>Total activités</Text>
              <Text style={styles.classInfoValue}>{stats.totalActivities}</Text>
            </View>
            <View style={styles.classInfoItem}>
              <Text style={styles.classInfoLabel}>Période</Text>
              <Text style={styles.classInfoValue}>
                {new Date(weeklySchedule?.startDate).toLocaleDateString(
                  "fr-FR"
                )}
                {weeklySchedule?.endDate &&
                weeklySchedule.endDate !== weeklySchedule.startDate
                  ? ` - ${new Date(weeklySchedule.endDate).toLocaleDateString(
                      "fr-FR"
                    )}`
                  : ""}
              </Text>
            </View>
          </View>

          {/* Grille du planning */}
          <View style={styles.scheduleGrid}>
            {/* En-tête avec les créneaux horaires */}
            <View style={styles.timeHeader}>
              <View style={styles.timeCell}>
                <Text style={styles.timeText}>JOUR</Text>
              </View>
              {timeSlots.map((timeSlot, index) => (
                <View key={index} style={styles.timeCell}>
                  <Text style={styles.timeText}>{timeSlot}</Text>
                </View>
              ))}
            </View>

            {/* Lignes pour chaque jour (seulement dimanche à jeudi) */}
            {Object.entries(dayMapping).map(([dayKey, dayLabel]) => (
              <View key={dayKey} style={styles.dayRow}>
                <View style={styles.dayLabel}>
                  <Text style={styles.dayText}>{dayLabel}</Text>
                </View>
                {timeSlots.map((timeSlot, timeIndex) => {
                  const activity = getActivityForTimeSlot(
                    weeklySchedule?.slots?.[dayKey],
                    timeSlot
                  );
                  return (
                    <View key={timeIndex} style={styles.slotCell}>
                      {activity ? (
                        <View style={getActivityCardStyle(activity.category)}>
                          <Text style={styles.activityText}>
                            {activity.activity}
                          </Text>
                          <Text style={styles.locationText}>
                            {activity.location}
                          </Text>
                        </View>
                      ) : (
                        <View style={[styles.activityCard, styles.libreCard]}>
                          <Text style={styles.activityText}>Libre</Text>
                        </View>
                      )}
                    </View>
                  );
                })}
              </View>
            ))}
          </View>
        </View>

        {/* Footer avec statistiques */}
        <View style={styles.footerContainer}>
          <View style={styles.statsFooter}>
            <View style={styles.statFooterItem}>
              <Text style={styles.statFooterLabel}>Total</Text>
              <Text style={styles.statFooterValue}>
                {stats.totalActivities}
              </Text>
            </View>
            {Object.entries(stats.activitiesPerCategory).map(
              ([category, count]) => (
                <View key={category} style={styles.statFooterItem}>
                  <Text style={styles.statFooterLabel}>{category}</Text>
                  <Text style={styles.statFooterValue}>{count}</Text>
                </View>
              )
            )}
          </View>

          <View style={styles.emergencyInfoFooter}>
            <Text style={styles.emergencyTextFooter}>
              Document généré le {getCurrentDate()} • Usage strictement interne
              • Planning sujet à modifications
            </Text>
          </View>
        </View>
      </Page>
    </Document>
  );
};

// Hook principal pour générer et télécharger le PDF
export const useSchedulePDF = () => {
  const generatePDF = async (weeklySchedule) => {
    try {
      // Créer le document PDF
      const doc = <SchedulePDFDocument weeklySchedule={weeklySchedule} />;

      // Générer le blob PDF
      const asPdf = pdf(doc);
      const blob = await asPdf.toBlob();

      // Créer le nom du fichier
      const now = new Date();
      const dateStr = now.toISOString().split("T")[0];
      const timeStr = now.toTimeString().slice(0, 5).replace(":", "h");

      const className =
        weeklySchedule?.classroom?.name
          ?.replace(/[^a-zA-Z0-9]/g, "_")
          .toUpperCase() || "CLASSE";
      const category =
        weeklySchedule?.classroom?.category?.toLowerCase() || "planning";

      const fileName = `PLANNING_${className}_${category}_${dateStr}_${timeStr}.pdf`;

      // Télécharger le fichier
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      return { success: true, fileName };
    } catch (error) {
      console.error("Erreur lors de la génération du PDF:", error);
      return { success: false, error: error.message };
    }
  };

  return { generatePDF };
};

export default SchedulePDFDocument;
