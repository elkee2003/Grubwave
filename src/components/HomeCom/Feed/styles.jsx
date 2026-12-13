import { StyleSheet } from "react-native";
import { COLORS, SPACING } from "../../theme";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  contentContainer: {
    paddingBottom: SPACING.xxxl,
  },

  loadingContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: SPACING.sm,
  },
});

export default styles;
