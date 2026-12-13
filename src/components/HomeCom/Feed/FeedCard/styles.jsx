import { StyleSheet } from "react-native";
import { COLORS, RADIUS, SHADOWS, SPACING } from "../../../theme";

const styles = StyleSheet.create({
  //-----------------------------------------
  // Feed Card
  //-----------------------------------------

  container: {
    marginBottom: SPACING.xxl,
  },

  //-----------------------------------------
  // Media Section
  //-----------------------------------------

  mediaContainer: {
    position: "relative",
    overflow: "hidden",
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.sm,
  },

  headerContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 20,
  },

  actionsContainer: {
    position: "absolute",
    right: SPACING.md,
    bottom: SPACING.xxl,
    zIndex: 10,
  },

  //-----------------------------------------
  // Floating Listing Card
  //-----------------------------------------

  listingContainer: {
    marginTop: -30,

    paddingHorizontal: SPACING.md,

    zIndex: 40,
  },
});

export default styles;
