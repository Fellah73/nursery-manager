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

// Styles pour le PDF en format portrait
const styles = StyleSheet.create({
  page: {
    flexDirection: "column",
    backgroundColor: "#ffffff",
    padding: 0,
    fontSize: 10,
    fontFamily: "Helvetica",
    position: "relative",
    size: [595, 842], // A4 portrait en points
  },

  // Header stylé
  header: {
    backgroundColor: "#059669",
    backgroundImage:
      "linear-gradient(135deg, #059669 0%, #047857 50%, #065f46 100%)",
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
    color: "#a7f3d0",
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
    color: "#d1fae5",
    textAlign: "right",
  },

  // Corps du document
  content: {
    padding: 15,
    flex: 1,
    marginBottom: 50,
  },

  classInfoHeader: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 20,
    backgroundColor: "#f0fdf4",
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: "#059669",
  },

  classInfoItem: {
    flexDirection: "column",
    alignItems: "center",
    marginHorizontal: 15,
  },

  classInfoLabel: {
    fontSize: 8,
    color: "#374151",
    marginBottom: 2,
    textTransform: "uppercase",
    fontWeight: "bold",
  },

  classInfoValue: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#059669",
  },

  // Grille des menus
  menuGrid: {
    flexDirection: "column",
    flex: 1,
  },

  daySection: {
    marginBottom: 15,
    backgroundColor: "#ffffff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    overflow: "hidden",
  },

  dayHeader: {
    backgroundColor: "#059669",
    padding: 8,
    alignItems: "center",
  },

  dayHeaderText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "white",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },

  mealsContainer: {
    flexDirection: "row",
    minHeight: 120,
  },

  mealColumn: {
    flex: 1,
    padding: 8,
    borderRightWidth: 1,
    borderRightColor: "#e5e7eb",
  },

  lastMealColumn: {
    flex: 1,
    padding: 8,
  },

  mealHeader: {
    backgroundColor: "#f3f4f6",
    padding: 4,
    marginBottom: 6,
    borderRadius: 4,
    alignItems: "center",
  },

  mealHeaderText: {
    fontSize: 8,
    fontWeight: "bold",
    color: "#374151",
    textTransform: "uppercase",
  },

  mealContent: {
    flex: 1,
  },

  mealItem: {
    marginBottom: 3,
  },

  mealItemLabel: {
    fontSize: 7,
    color: "#6b7280",
    fontWeight: "bold",
    textTransform: "uppercase",
  },

  mealItemValue: {
    fontSize: 8,
    color: "#1f2937",
    marginBottom: 2,
    lineHeight: 1.2,
  },

  // Styles spéciaux pour les différents types de repas
  breakfastHeader: {
    backgroundColor: "#fef3c7",
  },

  breakfastHeaderText: {
    color: "#92400e",
  },

  lunchHeader: {
    backgroundColor: "#dbeafe",
  },

  lunchHeaderText: {
    color: "#1e40af",
  },

  snackHeader: {
    backgroundColor: "#fce7f3",
  },

  snackHeaderText: {
    color: "#be185d",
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

  emergencyInfoFooter: {
    backgroundColor: "#059669",
    padding: 8,
    borderRadius: 8,
  },

  emergencyTextFooter: {
    fontSize: 7,
    color: "white",
    textAlign: "center",
    lineHeight: 1.3,
  },

  // Styles pour les repas vides
  emptyMeal: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    opacity: 0.5,
  },

  emptyMealText: {
    fontSize: 8,
    color: "#9ca3af",
    fontStyle: "italic",
  },
});

// Composant Document PDF pour les menus
const MenuPDFDocument = ({ weeklyMenu }) => {
  const getCurrentDate = () => {
    return new Date().toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Mapping des jours
  const dayMapping = {
    SUNDAY: "Dimanche",
    MONDAY: "Lundi",
    TUESDAY: "Mardi",
    WEDNESDAY: "Mercredi",
    THURSDAY: "Jeudi",
  };

  // Mapping des types de repas
  const mealTypeMapping = {
    Breakfast: "Petit Déjeuner",
    Lunch: "Déjeuner",
    Gouter: "Goûter",
  };

  // Fonction pour obtenir les repas d'une journée
  const getDayMeals = (dayKey) => {
    const dayMeals = weeklyMenu?.meals?.[dayKey] || [];
    const mealsByType = {
      Breakfast: null,
      Lunch: null,
      Gouter: null,
    };

    dayMeals.forEach((meal) => {
      mealsByType[meal.mealType] = meal;
    });

    return mealsByType;
  };

  // Composant pour afficher un repas
  const MealComponent = ({ meal, mealType }) => {
    const isLunch = mealType === "Lunch";
    const isEmpty = !meal;

    if (isEmpty) {
      return (
        <View style={styles.emptyMeal}>
          <Text style={styles.emptyMealText}>Aucun repas programmé</Text>
        </View>
      );
    }

    return (
      <View style={styles.mealContent}>
        {meal.drink && (
          <View style={styles.mealItem}>
            <Text style={styles.mealItemLabel}>Boisson</Text>
            <Text style={styles.mealItemValue}>{meal.drink}</Text>
          </View>
        )}

        {meal.snack && (
          <View style={styles.mealItem}>
            <Text style={styles.mealItemLabel}>Collation</Text>
            <Text style={styles.mealItemValue}>{meal.snack}</Text>
          </View>
        )}

        {isLunch && (
          <>
            {meal.starter && (
              <View style={styles.mealItem}>
                <Text style={styles.mealItemLabel}>Entrée</Text>
                <Text style={styles.mealItemValue}>{meal.starter}</Text>
              </View>
            )}

            {meal.main_course && (
              <View style={styles.mealItem}>
                <Text style={styles.mealItemLabel}>Plat Principal</Text>
                <Text style={styles.mealItemValue}>{meal.main_course}</Text>
              </View>
            )}

            {meal.side_dish && (
              <View style={styles.mealItem}>
                <Text style={styles.mealItemLabel}>Accompagnement</Text>
                <Text style={styles.mealItemValue}>{meal.side_dish}</Text>
              </View>
            )}

            {meal.dessert && (
              <View style={styles.mealItem}>
                <Text style={styles.mealItemLabel}>Dessert</Text>
                <Text style={styles.mealItemValue}>{meal.dessert}</Text>
              </View>
            )}
          </>
        )}
      </View>
    );
  };

  return (
    <Document>
      <Page size="A4" style={styles.page} orientation="portrait">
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
              <Text style={styles.documentTitle}>MENU HEBDOMADAIRE</Text>
              <Text style={styles.documentSubtitle}>
                Catégorie: {weeklyMenu?.category}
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
          {/* Informations générales */}
          <View style={styles.classInfoHeader}>
            <View style={styles.classInfoItem}>
              <Text style={styles.classInfoLabel}>Catégorie</Text>
              <Text style={styles.classInfoValue}>
                {weeklyMenu?.category || "Non spécifiée"}
              </Text>
            </View>
            <View style={styles.classInfoItem}>
              <Text style={styles.classInfoLabel}>Période</Text>
              <Text style={styles.classInfoValue}>
                Semaine du {getCurrentDate()}
              </Text>
            </View>
          </View>

          {/* Grille des menus par jour */}
          <View style={styles.menuGrid}>
            {Object.entries(dayMapping).map(([dayKey, dayLabel]) => {
              const dayMeals = getDayMeals(dayKey);

              return (
                <View key={dayKey} style={styles.daySection}>
                  {/* En-tête du jour */}
                  <View style={styles.dayHeader}>
                    <Text style={styles.dayHeaderText}>{dayLabel}</Text>
                  </View>

                  {/* Conteneur des repas */}
                  <View style={styles.mealsContainer}>
                    {/* Petit Déjeuner */}
                    <View style={styles.mealColumn}>
                      <View style={[styles.mealHeader, styles.breakfastHeader]}>
                        <Text
                          style={[
                            styles.mealHeaderText,
                            styles.breakfastHeaderText,
                          ]}
                        >
                          Petit Déjeuner
                        </Text>
                      </View>
                      <MealComponent
                        meal={dayMeals.Breakfast}
                        mealType="Breakfast"
                      />
                    </View>

                    {/* Déjeuner */}
                    <View style={styles.mealColumn}>
                      <View style={[styles.mealHeader, styles.lunchHeader]}>
                        <Text
                          style={[
                            styles.mealHeaderText,
                            styles.lunchHeaderText,
                          ]}
                        >
                          Déjeuner
                        </Text>
                      </View>
                      <MealComponent meal={dayMeals.Lunch} mealType="Lunch" />
                    </View>

                    {/* Goûter */}
                    <View style={styles.lastMealColumn}>
                      <View style={[styles.mealHeader, styles.snackHeader]}>
                        <Text
                          style={[
                            styles.mealHeaderText,
                            styles.snackHeaderText,
                          ]}
                        >
                          Goûter
                        </Text>
                      </View>
                      <MealComponent meal={dayMeals.Gouter} mealType="Gouter" />
                    </View>
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footerContainer}>
          <View style={styles.emergencyInfoFooter}>
            <Text style={styles.emergencyTextFooter}>
              Menu généré le {getCurrentDate()} • Usage strictement interne •
              Menu sujet à modifications selon disponibilité des ingrédients
            </Text>
          </View>
        </View>
      </Page>
    </Document>
  );
};

// Hook principal pour générer et télécharger le PDF
export const useMenuPDF = () => {
  const generatePDF = async (weeklyMenu) => {
    try {
      // Créer le document PDF
      const doc = <MenuPDFDocument weeklyMenu={weeklyMenu} />;

      // Générer le blob PDF
      const asPdf = pdf(doc);
      const blob = await asPdf.toBlob();

      // Créer le nom du fichier
      const now = new Date();
      const dateStr = now.toISOString().split("T")[0];
      const timeStr = now.toTimeString().slice(0, 5).replace(":", "h");

      const category =
        weeklyMenu?.category?.replace(/[^a-zA-Z0-9]/g, "_").toUpperCase() ||
        "MENU";

      const fileName = `MENU_HEBDOMADAIRE_${category}_${dateStr}_${timeStr}.pdf`;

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

export default MenuPDFDocument;
