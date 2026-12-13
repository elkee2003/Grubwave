import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "react-native";

import { COLORS } from "../../../theme";
import styles from "./styles";

const EmptyFeed = () => {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Ionicons name="restaurant-outline" size={56} color={COLORS.primary} />
      </View>

      <Text style={styles.title}>Nothing cooking yet</Text>

      <Text style={styles.subtitle}>
        Fresh meals and food stories from creators will appear here when they're
        available.
      </Text>
    </View>
  );
};

export default EmptyFeed;
