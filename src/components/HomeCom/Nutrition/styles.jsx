import { Dimensions, StyleSheet } from "react-native";

import { COLORS, FONT, RADIUS, SHADOWS, SPACING } from "../../theme";

const CARD_WIDTH =
  (Dimensions.get("window").width - SPACING.xl * 2 - SPACING.md) / 2;

const styles = StyleSheet.create({
  //-----------------------------------------
  // Container
  //-----------------------------------------

  container: {
    marginTop: SPACING.xxxl,

    paddingHorizontal: SPACING.xl,
  },

  //-----------------------------------------
  // Title
  //-----------------------------------------

  sectionTitle: {
    marginBottom: SPACING.xl,

    color: COLORS.white,

    fontSize: FONT.h3,

    fontWeight: "700",
  },

  //-----------------------------------------
  // Grid
  //-----------------------------------------

  grid: {
    flexDirection: "row",

    flexWrap: "wrap",

    justifyContent: "space-between",
  },

  //-----------------------------------------
  // Card
  //-----------------------------------------

  card: {
    width: CARD_WIDTH,

    marginBottom: SPACING.lg,

    padding: SPACING.xl,

    borderRadius: RADIUS.xl,

    backgroundColor: COLORS.card,

    borderWidth: 1,

    borderColor: COLORS.border,

    ...SHADOWS.sm,
  },

  //-----------------------------------------
  // Icon
  //-----------------------------------------

  iconContainer: {
    width: 42,

    height: 42,

    borderRadius: 21,

    justifyContent: "center",

    alignItems: "center",

    backgroundColor: "rgba(255,255,255,0.05)",
  },

  //-----------------------------------------
  // Label
  //-----------------------------------------

  label: {
    marginTop: SPACING.md,

    color: COLORS.textSecondary,

    fontSize: FONT.label,
  },

  //-----------------------------------------
  // Value
  //-----------------------------------------

  value: {
    marginTop: SPACING.xs,

    color: COLORS.white,

    fontSize: FONT.h3,

    fontWeight: "700",
  },
});

export default styles;
