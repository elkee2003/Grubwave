import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Text, View } from "react-native";

import { COLORS } from "../../theme";

import styles from "./styles";

function Nutrition({ nutrition, prepTime, servingSize }) {
  //-----------------------------------------
  // Guard
  //-----------------------------------------

  if (!nutrition) {
    return null;
  }

  //-----------------------------------------
  // Data
  //-----------------------------------------

  const items = [
    {
      id: "calories",
      icon: (
        <MaterialCommunityIcons name="fire" size={22} color={COLORS.primary} />
      ),
      label: "Calories",
      value: nutrition.calories,
      unit: "kcal",
    },

    {
      id: "protein",
      icon: (
        <MaterialCommunityIcons
          name="food-steak"
          size={22}
          color={COLORS.primary}
        />
      ),
      label: "Protein",
      value: nutrition.protein,
    },

    {
      id: "carbs",
      icon: (
        <MaterialCommunityIcons name="grain" size={22} color={COLORS.primary} />
      ),
      label: "Carbs",
      value: nutrition.carbs,
    },

    {
      id: "fat",
      icon: (
        <MaterialCommunityIcons name="oil" size={22} color={COLORS.primary} />
      ),
      label: "Fat",
      value: nutrition.fat,
    },

    {
      id: "prep",
      icon: <Ionicons name="time-outline" size={22} color={COLORS.primary} />,
      label: "Preparation",
      value: prepTime,
      unit: "mins",
    },

    {
      id: "serving",
      icon: (
        <MaterialCommunityIcons
          name="silverware-fork-knife"
          size={22}
          color={COLORS.primary}
        />
      ),
      label: "Serving",
      value: servingSize,
    },
  ];

  //-----------------------------------------
  // Render
  //-----------------------------------------

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Nutrition</Text>

      <View style={styles.grid}>
        {items.map((item) => (
          <View key={item.id} style={styles.card}>
            <View style={styles.iconContainer}>{item.icon}</View>

            <Text style={styles.label}>{item.label}</Text>

            <Text style={styles.value}>
              {item.value}
              {item.unit ? ` ${item.unit}` : ""}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

export default Nutrition;
