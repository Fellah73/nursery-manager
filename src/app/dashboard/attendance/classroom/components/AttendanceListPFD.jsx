import {
  Document,
  Image,
  Page,
  StyleSheet,
  Text,
  View,
  pdf,
} from "@react-pdf/renderer";

const styles = StyleSheet.create({
  image: {
    width: 75,
    height: 75,
    objectFit: "cover",
    borderRadius: 50,
  },
  page: {
    flexDirection: "column",
    backgroundColor: "#ffffff",
    padding: 0,
    fontSize: 10,
    fontFamily: "Helvetica",
    position: "relative",
  },
  header: {
    backgroundColor: "#2563eb",
    backgroundImage:
      "linear-gradient(135deg, #2563eb 0%, #1d4ed8 50%, #1e40af 100%)",
    padding: 25,
    marginBottom: 2,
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
    width: 50,
    height: 50,
    borderRadius: 50,
    backgroundColor: "white",
    marginRight: 15,
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
  nurseryInfo: {
    flexDirection: "column",
  },
  nurseryName: {
    fontSize: 22,
    fontWeight: "bold",
    color: "white",
    marginBottom: 3,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  nurseryTagline: {
    fontSize: 11,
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
    fontSize: 12,
    color: "#dbeafe",
    textAlign: "right",
  },
  content: {
    padding: 10,
    flex: 1,
    paddingBottom: 40,
  },
  classInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
    backgroundColor: "#edf2f7",
    padding: 12,
    borderRadius: 8,
  },
  classInfoItem: {
    flexDirection: "column",
    alignItems: "center",
  },
  classInfoLabel: {
    fontSize: 8,
    color: "#000000",
    marginBottom: 2,
  },
  classInfoValue: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#2d3748",
  },
  teacherSection: {
    marginBottom: 5,
    padding: 10,
    backgroundColor: "#edf2f7",
    borderRadius: 6,
  },
  teacherTitle: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#2d3748",
    marginBottom: 5,
  },
  teacherInfo: {
    fontSize: 9,
    color: "#4a5568",
    marginBottom: 2,
  },
  childrenSection: {
    marginTop: 5,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#2d3748",
    marginBottom: 10,
    textAlign: "center",
  },
  table: {
    display: "table",
    width: "auto",
    borderStyle: "solid",
    borderColor: "#e2e8f0",
    borderWidth: 1,
    borderRightWidth: 0,
    borderBottomWidth: 0,
  },
  tableRow: {
    margin: "auto",
    flexDirection: "row",
  },
  tableColHeader: {
    width: "20%",
    borderStyle: "solid",
    borderColor: "#e2e8f0",
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    backgroundColor: "#f7fafc",
    padding: 8,
  },
  tableCol: {
    width: "20%",
    borderStyle: "solid",
    borderColor: "#e2e8f0",
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    padding: 8,
  },
  tableCellHeader: {
    fontSize: 9,
    fontWeight: "bold",
    color: "#2d3748",
    textAlign: "center",
  },
  tableCell: {
    fontSize: 8,
    color: "#4a5568",
    textAlign: "center",
  },
  tableCellName: {
    fontSize: 9,
    fontWeight: "bold",
    color: "#2d3748",
  },
});

const ChildrenListPDFDocument = ({
  classRoomInfo,
  attendancesRecords,
  nurseryProfile,
}) => {
  const getDuration = (checkIn, checkOut) => {
    if (!checkIn || !checkOut) return "--:--";
    const [inHours, inMinutes] = checkIn.split(":").map(Number);
    const [outHours, outMinutes] = checkOut.split(":").map(Number);
    let totalMinutes = outHours * 60 + outMinutes - (inHours * 60 + inMinutes);
    if (totalMinutes < 0) return "--:--";
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return `${hours}:${minutes < 10 ? "0" : ""}${minutes}`;
  };

  const getCurrentDate = () => {
    return new Date().toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getCategoryLabel = (category) => {
    const labels = {
      BEBE: "Bébés",
      PETIT: "Petits",
      MOYEN: "Moyens",
      GRAND: "Grands",
    };
    return labels[category] || category;
  };

  const getGenderLabel = (gender) => {
    return gender === "H" ? "Garçon" : "Fille";
  };

  const stats = {
    presents:
      attendancesRecords?.filter(
        (attendance) => attendance?.status === "PRESENT"
      ).length || 0,
    absents:
      attendancesRecords?.filter(
        (attendance) => attendance?.status === "ABSENT"
      ).length || 0,
  };

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header stylé avec logo */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            {/* Section Logo et nom de la crèche */}
            <View style={styles.logoSection}>
              <View style={styles.logo}>
                <Image
                  style={styles.image}
                  src={
                    nurseryProfile?.logo ||
                    "https://via.placeholder.com/35?text=Logo"
                  }
                />
              </View>
              <View style={styles.nurseryInfo}>
                <Text style={styles.nurseryName}>{nurseryProfile?.name}</Text>
                <Text style={styles.nurseryTagline}>
                  {nurseryProfile?.slogan || "Une crèche de confiance"}
                </Text>
              </View>
            </View>
            {/* Section titre document */}
            <View style={styles.headerRight}>
              <Text style={styles.documentTitle}>LISTE DE PRESENCE</Text>
              <Text style={styles.documentSubtitle}>
                Classe : {classRoomInfo?.name}
              </Text>
              <Text style={styles.documentSubtitle}>
                Catégorie : {getCategoryLabel(classRoomInfo?.category)}
              </Text>
              <Text
                style={[styles.documentSubtitle, { fontSize: 9, marginTop: 3 }]}
              >
                {getCurrentDate()}
              </Text>
            </View>
          </View>
        </View>

        {/* Contenu principal */}
        <View style={styles.content}>
          {/* Informations de la classe */}
          <View style={styles.classInfo}>
            <View style={styles.classInfoItem}>
              <Text style={styles.classInfoLabel}>CAPACITÉ</Text>
              <Text style={styles.classInfoValue}>
                {classRoomInfo?.capacity || 0}
              </Text>
            </View>
            <View style={styles.classInfoItem}>
              <Text style={styles.classInfoLabel}>ASSIGNÉS</Text>
              <Text style={styles.classInfoValue}>
                {classRoomInfo?._count.assignments || 0}
              </Text>
            </View>
            <View style={styles.classInfoItem}>
              <Text style={styles.classInfoLabel}>PRESENTS</Text>
              <Text style={styles.classInfoValue}>{stats.presents}</Text>
            </View>
            <View style={styles.classInfoItem}>
              <Text style={styles.classInfoLabel}>ABSENTS</Text>
              <Text style={styles.classInfoValue}>{stats.absents}</Text>
            </View>
          </View>

          {/* Informations enseignant */}
          {classRoomInfo?.teacher && (
            <View style={styles.teacherSection}>
              <Text style={styles.teacherTitle}>ÉDUCATEUR RESPONSABLE</Text>
              <Text style={styles.teacherInfo}>
                Nom: {classRoomInfo.teacher.name}{" "}
                {classRoomInfo.teacher.familyName}
              </Text>
              <Text style={styles.teacherInfo}>
                Email: {classRoomInfo.teacher.email}
              </Text>
            </View>
          )}

          {/* Liste des enfants */}
          <View style={styles.childrenSection}>
            <Text style={styles.sectionTitle}>
              LISTE DE PRESENCE DES ENFANTS
            </Text>

            {attendancesRecords && attendancesRecords.length > 0 ? (
              <View style={styles.table}>
                {/* En-tête du tableau */}
                <View style={styles.tableRow}>
                  <View style={styles.tableColHeader}>
                    <Text style={styles.tableCellHeader}>NOM COMPLET</Text>
                  </View>
                  <View style={styles.tableColHeader}>
                    <Text style={styles.tableCellHeader}>GENRE</Text>
                  </View>
                  <View style={styles.tableColHeader}>
                    <Text style={styles.tableCellHeader}>DUREE</Text>
                  </View>
                  <View style={styles.tableColHeader}>
                    <Text style={styles.tableCellHeader}>CHECK IN</Text>
                  </View>
                  <View style={styles.tableColHeader}>
                    <Text style={styles.tableCellHeader}>CHECK OUT</Text>
                  </View>
                </View>

                {/* Lignes des enfants */}
                {attendancesRecords.map((attendance, index) => (
                  <View style={styles.tableRow} key={index}>
                    <View style={styles.tableCol}>
                      <Text style={styles.tableCellName}>
                        {!attendance?.child.full_name.includes("_")
                          ? attendance.child.full_name
                          : `${attendance?.child.full_name.split("_")[0]} ${
                              attendance?.child.full_name.split("_")[1]
                            }`}
                      </Text>
                    </View>
                    <View style={styles.tableCol}>
                      <Text style={styles.tableCell}>
                        {attendance?.child.gender
                          ? getGenderLabel(attendance.child.gender)
                          : "N/A"}
                      </Text>
                    </View>
                    <View style={styles.tableCol}>
                      <Text style={styles.tableCell}>
                        {(() => {
                          // Vérifier que les deux timestamps existent
                          if (
                            !attendance?.checkInTime ||
                            !attendance?.checkOutTime
                          ) {
                            return "--:--";
                          }

                          try {
                            const checkInTime = attendance.checkInTime
                              .split("T")[1]
                              .slice(0, 5);
                            const checkOutTime = attendance.checkOutTime
                              .split("T")[1]
                              .slice(0, 5);

                            return getDuration(checkInTime, checkOutTime);
                          } catch (error) {
                            console.error(
                              "Erreur lors de l'extraction des heures:",
                              error
                            );
                            return "--:--";
                          }
                        })()}
                      </Text>
                    </View>
                    <View style={styles.tableCol}>
                      <Text style={styles.tableCell}>
                        {attendance?.checkInTime
                          ? attendance.checkInTime
                              .split("T")[1]
                              .split(".")[0]
                              .slice(0, 5)
                          : "--:--"}
                      </Text>
                    </View>
                    <View style={styles.tableCol}>
                      <Text style={styles.tableCell}>
                        {attendance?.checkOutTime
                          ? attendance.checkOutTime
                              .split("T")[1]
                              .split(".")[0]
                              .slice(0, 5)
                          : "--:--"}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
            ) : (
              <View style={{ textAlign: "center", padding: 20 }}>
                <Text style={[styles.tableCell, { fontSize: 11 }]}>
                  Aucun enfant assigné à cette classe
                </Text>
              </View>
            )}
          </View>
        </View>
      </Page>
    </Document>
  );
};

export const useChildrenAttendanceListPDF = () => {
  const generatePDF = async (
    classRoomInfo,
    attendancesRecords,
    nurseryProfile
  ) => {
    try {
      // Créer le document PDF
      const doc = (
        <ChildrenListPDFDocument
          classRoomInfo={classRoomInfo}
          attendancesRecords={attendancesRecords}
          nurseryProfile={nurseryProfile}
        />
      );

      // Générer le blob PDF
      const asPdf = pdf(doc);
      const blob = await asPdf.toBlob();

      // Créer le nom du fichier professionnel
      const now = new Date();
      const dateStr = now.toISOString().split("T")[0]; // YYYY-MM-DD
      const timeStr = now.toTimeString().slice(0, 5).replace(":", "h"); // HHhMM

      const className =
        classRoomInfo?.name?.replace(/[^a-zA-Z0-9]/g, "_").toUpperCase() ||
        "CLASSE";
      const category = classRoomInfo?.category.toLowerCase() || "";

      const fileName = `NURSERY_ATTENDANCES_LIST_${className}_${category}_${dateStr}_${timeStr}.pdf`;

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

export default ChildrenListPDFDocument;
