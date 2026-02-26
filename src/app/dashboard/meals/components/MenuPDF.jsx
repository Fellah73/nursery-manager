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
  page: {
    flexDirection: "column",
    backgroundColor: "#ffffff",
    padding: 0,
    fontSize: 10,
    fontFamily: "Helvetica",
    position: "relative",
    size: [595, 842],
    minHeight: 842,
    maxHeight: 842,
  },

  header: {
    backgroundColor: "#059669",
    backgroundImage:
      "linear-gradient(135deg, #059669 0%, #047857 50%, #065f46 100%)",
    padding: 20,
    marginBottom: 5,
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
    width: 35,
    height: 35,
    borderRadius: 50,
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

  periodSection: {
    marginHorizontal: 15,
    marginBottom: 5,
    backgroundColor: "white",
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#059669",
    padding: 15,
    position: "relative",
    overflow: "hidden",
  },

  periodHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 5,
  },

  periodLabel: {
    fontSize: 10,
    color: "#047857",
    fontWeight: "bold",
    textTransform: "uppercase",
    letterSpacing: 1.5,
    backgroundColor: "#ffffff",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },

  periodDates: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },

  dateBox: {
    backgroundColor: "#ffffff",
    borderRadius: 8,
    padding: 10,
    minWidth: 120,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#a7f3d0",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },

  dateLabel: {
    fontSize: 7,
    color: "#6b7280",
    textTransform: "uppercase",
    fontWeight: "bold",
    marginBottom: 4,
    letterSpacing: 0.5,
  },

  dateValue: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#059669",
  },

  dateSeparator: {
    fontSize: 18,
    color: "#059669",
    fontWeight: "bold",
    marginHorizontal: 5,
  },

  content: {
    paddingHorizontal: 15,
    flex: 1,
    maxHeight: 720,
    overflow: "hidden",
  },

  menuGrid: {
    flexDirection: "column",
    flex: 1,
    maxHeight: 650,
    overflow: "hidden",
  },

  daySection: {
    marginBottom: 3,
    backgroundColor: "#ffffff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    overflow: "hidden",
  },

  dayHeader: {
    backgroundColor: "#059669",
    padding: 6,
    alignItems: "center",
  },

  dayHeaderText: {
    fontSize: 10,
    fontWeight: "bold",
    color: "white",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },

  mealsContainer: {
    flexDirection: "row",
    minHeight: 87,
  },

  mealColumn: {
    flex: 1,
    padding: 6,
    borderRightWidth: 1,
    borderRightColor: "#e5e7eb",
  },

  lastMealColumn: {
    flex: 1,
    padding: 6,
  },

  mealHeader: {
    backgroundColor: "#f3f4f6",
    padding: 3,
    marginBottom: 4,
    borderRadius: 3,
    alignItems: "center",
  },

  mealHeaderText: {
    fontSize: 7,
    fontWeight: "bold",
    color: "#374151",
    textTransform: "uppercase",
  },

  mealContent: {
    flex: 1,
  },

  mealItem: {
    marginBottom: 2,
  },

  mealItemLabel: {
    fontSize: 6,
    color: "#6b7280",
    fontWeight: "bold",
    textTransform: "uppercase",
    marginBottom: 2,
  },

  mealItemValue: {
    fontSize: 7,
    color: "#1f2937",
    marginBottom: 1,
    lineHeight: 1.2,
  },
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
  emptyMeal: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    opacity: 0.5,
  },
  emptyMealText: {
    fontSize: 7,
    color: "#9ca3af",
    fontStyle: "italic",
  },
});

const MenuPDFDocument = ({
  weeklyMenu,
  category,
  menuInfos,
  type,
  nurseryProfile,
}) => {
  const formatDate = (dateString) => {
    if (!dateString) return "Non spécifiée";
    const date = new Date(dateString);
    return date.toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  const dayMapping = {
    SUNDAY: "Dimanche",
    MONDAY: "Lundi",
    TUESDAY: "Mardi",
    WEDNESDAY: "Mercredi",
    THURSDAY: "Jeudi",
  };

  const getDayMeals = (dayKey) => {
    const dayMeals = weeklyMenu?.[dayKey] || [];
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
      <Page size="A4" style={styles.page} orientation="portrait" wrap={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <View style={styles.logoSection}>
              <View style={styles.logo}>
                <Image
                  src={
                    nurseryProfile?.logo ||
                    "https://via.placeholder.com/35?text=Logo"
                  }
                  style={styles.logoImage}
                />
              </View>
              <View style={styles.nurseryInfo}>
                <Text style={styles.nurseryName}>
                  {nurseryProfile?.name || "Little Stars Nursery"}
                </Text>
                <Text style={styles.nurseryTagline}>
                  {nurseryProfile?.slogan ||
                    "Nourrir les petits, nourrir les rêves"}
                </Text>
              </View>
            </View>
            <View style={styles.headerRight}>
              <Text style={styles.documentTitle}>
                {type.toUpperCase()} MENU
              </Text>
              <Text style={styles.documentSubtitle}>Catégorie: {category}</Text>
            </View>
          </View>
        </View>

        {/* Section Période */}
        <View style={styles.periodSection}>
          <View style={styles.periodHeader}>
            <Text style={styles.periodLabel}>PÉRIODE</Text>
          </View>
          <View style={styles.periodDates}>
            <View style={styles.dateBox}>
              <Text style={styles.dateLabel}>Du</Text>
              <Text style={styles.dateValue}>
                {formatDate(menuInfos?.startDate)}
              </Text>
            </View>
            <Text style={styles.dateSeparator}>au</Text>
            <View style={styles.dateBox}>
              <Text style={styles.dateLabel}>Au</Text>
              <Text style={styles.dateValue}>
                {formatDate(menuInfos?.endDate)}
              </Text>
            </View>
          </View>
        </View>

        {/* Contenu principal */}
        <View style={styles.content} wrap={false}>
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
                        meal={dayMeals["Breakfast"]}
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
                      <MealComponent
                        meal={dayMeals["Lunch"]}
                        mealType="Lunch"
                      />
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
                      <MealComponent
                        meal={dayMeals["Gouter"]}
                        mealType="Gouter"
                      />
                    </View>
                  </View>
                </View>
              );
            })}
          </View>
        </View>
      </Page>
    </Document>
  );
};

export const useMenuPDF = () => {
  const generatePDF = async (
    weeklyMenu,
    category,
    menuInfos,
    type,
    nurseryProfile
  ) => {
    try {
      // Création du document PDF
      const doc = (
        <MenuPDFDocument
          weeklyMenu={weeklyMenu}
          category={category}
          menuInfos={menuInfos}
          type={type}
          nurseryProfile={nurseryProfile}
        />
      );

      // Générer le blob PDF
      const asPdf = pdf(doc);
      const blob = await asPdf.toBlob();

      // Créer le nom du fichier
      const now = new Date();
      const dateStr = now.toISOString().split("T")[0];
      const timeStr = now.toTimeString().slice(0, 5).replace(":", "h");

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
