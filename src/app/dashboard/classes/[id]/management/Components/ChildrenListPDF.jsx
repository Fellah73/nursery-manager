// components/ChildrenListPDF.jsx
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

// Styles pour le PDF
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
  // Header stylé avec dégradé
  header: {
    backgroundColor: "#2563eb",
    backgroundImage:
      "linear-gradient(135deg, #2563eb 0%, #1d4ed8 50%, #1e40af 100%)",
    padding: 25,
    marginBottom: 25,
    position: "relative",
  },
  headerPattern: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.1,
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
  logoText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2563eb",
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
    marginBottom: 5,
    textAlign: "right",
  },
  documentSubtitle: {
    fontSize: 12,
    color: "#dbeafe",
    textAlign: "right",
  },
  // Corps du document avec padding
  content: {
    padding: 20,
    flex: 1,
    marginBottom: 140, // Espace pour le footer fixe
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1a202c",
    marginBottom: 5,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 12,
    color: "#4a5568",
    marginBottom: 3,
    textAlign: "center",
  },
  classInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
    backgroundColor: "#f7fafc",
    padding: 12,
    borderRadius: 8,
  },
  classInfoItem: {
    flexDirection: "column",
    alignItems: "center",
  },
  classInfoLabel: {
    fontSize: 8,
    color: "#718096",
    marginBottom: 2,
  },
  classInfoValue: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#2d3748",
  },
  teacherSection: {
    marginBottom: 15,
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
    marginTop: 10,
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
  // Footer fixe en bas de page
  footerContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingBottom: 15,
  },
  // Statistiques en vert
  statsFooter: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#10b981",
    padding: 15,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    marginBottom: 2,
  },
  statFooterItem: {
    alignItems: "center",
  },
  statFooterLabel: {
    fontSize: 8,
    color: "white",
    marginBottom: 3,
    textTransform: "uppercase",
    fontWeight: "bold",
  },
  statFooterValue: {
    fontSize: 14,
    fontWeight: "bold",
    color: "white",
  },
  // Informations importantes en jaune
  emergencyInfoFooter: {
    backgroundColor: "#f59e0b",
    padding: 12,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  emergencyTitleFooter: {
    fontSize: 9,
    fontWeight: "bold",
    color: "white",
    marginBottom: 5,
    textAlign: "center",
    textTransform: "uppercase",
  },
  emergencyTextFooter: {
    fontSize: 7,
    color: "white",
    textAlign: "center",
    lineHeight: 1.3,
  },
});

// Composant Document PDF
const ChildrenListPDFDocument = ({ classRoomInfo, assignedChildren }) => {
  const getCurrentDate = () => {
    return new Date().toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getAge = (birthDate) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birth.getDate())
    ) {
      age--;
    }
    return age;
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
    total: assignedChildren?.length || 0,
    garcons:
      assignedChildren?.filter((child) => child.child?.gender === "H").length ||
      0,
    filles:
      assignedChildren?.filter((child) => child.child?.gender === "F").length ||
      0,
    placesLibres:
      (classRoomInfo?.capacity || 0) - (assignedChildren?.length || 0),
  };

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header stylé avec logo */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            /* Section Logo et nom de la crèche */
            <View style={styles.logoSection}>
              <View style={styles.logo}>
                <Image
                  src="https://files.edgestore.dev/643tuked7tdgupmf/publicFiles/_public/12c0d7a0-dadc-4fad-9bbe-f1903e561ae6.png"
                  style={styles.image}
                />
              </View>
              <View style={styles.nurseryInfo}>
                <Text style={styles.nurseryName}>Little Stars Nursery</Text>
                <Text style={styles.nurseryTagline}>
                  Caring • Learning • Growing
                </Text>
              </View>
            </View>
            {/* Section titre document */}
            <View style={styles.headerRight}>
              <Text style={styles.documentTitle}>LISTE DES ENFANTS</Text>
              <Text style={styles.documentSubtitle}>
                Classe {classRoomInfo?.name} •{" "}
                {getCategoryLabel(classRoomInfo?.category)}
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
                {assignedChildren?.length || 0}
              </Text>
            </View>
            <View style={styles.classInfoItem}>
              <Text style={styles.classInfoLabel}>DISPONIBLES</Text>
              <Text style={styles.classInfoValue}>{stats.placesLibres}</Text>
            </View>
            <View style={styles.classInfoItem}>
              <Text style={styles.classInfoLabel}>TRANCHE D'ÂGE</Text>
              <Text style={styles.classInfoValue}>
                {classRoomInfo?.ageMin}-{classRoomInfo?.ageMax}{" "}
                {classRoomInfo?.category === "BEBE" ? "mois" : "ans"}
              </Text>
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
              {classRoomInfo.teacher.speciality && (
                <Text style={styles.teacherInfo}>
                  Spécialité: {classRoomInfo.teacher.speciality}
                </Text>
              )}
            </View>
          )}

          {/* Liste des enfants */}
          <View style={styles.childrenSection}>
            <Text style={styles.sectionTitle}>LISTE DES ENFANTS ASSIGNÉS</Text>

            {assignedChildren && assignedChildren.length > 0 ? (
              <View style={styles.table}>
                {/* En-tête du tableau */}
                <View style={styles.tableRow}>
                  <View style={styles.tableColHeader}>
                    <Text style={styles.tableCellHeader}>NOM COMPLET</Text>
                  </View>
                  <View style={styles.tableColHeader}>
                    <Text style={styles.tableCellHeader}>ÂGE</Text>
                  </View>
                  <View style={styles.tableColHeader}>
                    <Text style={styles.tableCellHeader}>GENRE</Text>
                  </View>
                  <View style={styles.tableColHeader}>
                    <Text style={styles.tableCellHeader}>NAISSANCE</Text>
                  </View>
                  <View style={styles.tableColHeader}>
                    <Text style={styles.tableCellHeader}>ENTRÉE</Text>
                  </View>
                </View>

                {/* Lignes des enfants */}
                {assignedChildren.map((assignment, index) => (
                  <View style={styles.tableRow} key={index}>
                    <View style={styles.tableCol}>
                      <Text style={styles.tableCellName}>
                        {!assignment.child?.full_name.includes("_")
                          ? assignment.child.full_name
                          : `${assignment.child?.full_name.split("_")[0]} ${
                              assignment.child?.full_name.split("_")[1]
                            }`}
                      </Text>
                    </View>
                    <View style={styles.tableCol}>
                      <Text style={styles.tableCell}>
                        {assignment.child?.birth_date
                          ? getAge(assignment.child.birth_date)
                          : "N/A"}{" "}
                        ans
                      </Text>
                    </View>
                    <View style={styles.tableCol}>
                      <Text style={styles.tableCell}>
                        {assignment.child?.gender
                          ? getGenderLabel(assignment.child.gender)
                          : "N/A"}
                      </Text>
                    </View>
                    <View style={styles.tableCol}>
                      <Text style={styles.tableCell}>
                        {assignment.child?.birth_date
                          ? new Date(
                              assignment.child.birth_date
                            ).toLocaleDateString("fr-FR")
                          : "N/A"}
                      </Text>
                    </View>
                    <View style={styles.tableCol}>
                      <Text style={styles.tableCell}>
                        {assignment.child?.entry_date
                          ? new Date(
                              assignment.child.entry_date
                            ).toLocaleDateString("fr-FR")
                          : new Date(assignment.startDate).toLocaleDateString(
                              "fr-FR"
                            )}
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

        {/* Footer fixe avec statistiques et informations importantes */}
        <View style={styles.footerContainer}>
          {/* Statistiques en vert */}
          <View style={styles.statsFooter}>
            <View style={styles.statFooterItem}>
              <Text style={styles.statFooterLabel}>Total Enfants</Text>
              <Text style={styles.statFooterValue}>{stats.total}</Text>
            </View>
            <View style={styles.statFooterItem}>
              <Text style={styles.statFooterLabel}>Garçons</Text>
              <Text style={styles.statFooterValue}>{stats.garcons}</Text>
            </View>
            <View style={styles.statFooterItem}>
              <Text style={styles.statFooterLabel}>Filles</Text>
              <Text style={styles.statFooterValue}>{stats.filles}</Text>
            </View>
            <View style={styles.statFooterItem}>
              <Text style={styles.statFooterLabel}>Places Libres</Text>
              <Text style={styles.statFooterValue}>{stats.placesLibres}</Text>
            </View>
          </View>

          {/* Informations importantes en jaune */}
          <View style={styles.emergencyInfoFooter}>
            <Text style={styles.emergencyTitleFooter}>
              Informations Confidentielles
            </Text>
            <Text style={styles.emergencyTextFooter}>
              Document généré le {getCurrentDate()} • Usage strictement interne
              • Validité 30 jours
            </Text>
            <Text style={styles.emergencyTextFooter}>
              Pour contacts d'urgence et infos médicales, consulter dossiers
              individuels
            </Text>
          </View>
        </View>
      </Page>
    </Document>
  );
};

// Hook principal pour générer et télécharger le PDF
export const useChildrenListPDF = () => {
  const generatePDF = async (classRoomInfo, assignedChildren) => {
    try {
      // Créer le document PDF
      const doc = (
        <ChildrenListPDFDocument
          classRoomInfo={classRoomInfo}
          assignedChildren={assignedChildren}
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

      const fileName = `NURSERY_${className}_${category}_${dateStr}_${timeStr}.pdf`;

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
