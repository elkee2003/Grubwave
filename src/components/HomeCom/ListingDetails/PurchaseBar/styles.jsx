import { StyleSheet } from "react-native";

import { COLORS, FONT, RADIUS, SHADOWS, SPACING } from "../../../theme";

const styles = StyleSheet.create({
  //-----------------------------------------
  // Container
  //-----------------------------------------

  container: {
    position: "absolute",

    left: 0,
    right: 0,
    bottom: -SPACING.xxxl,

    flexDirection: "row",

    alignItems: "center",

    justifyContent: "space-between",

    paddingHorizontal: SPACING.xl,

    paddingTop: SPACING.lg,

    paddingBottom: SPACING.xl,

    backgroundColor: COLORS.card,

    borderTopWidth: 1,

    borderTopColor: COLORS.border,

    ...SHADOWS.lg,
  },

  //-----------------------------------------
  // Left
  //-----------------------------------------

  leftSection: {
    flex: 1,

    marginRight: SPACING.lg,
  },

  //-----------------------------------------
  // Price
  //-----------------------------------------

  price: {
    color: COLORS.white,

    fontSize: FONT.h2,

    fontWeight: "700",
  },

  //-----------------------------------------
  // Status
  //-----------------------------------------

  statusRow: {
    flexDirection: "row",

    alignItems: "center",

    flexWrap: "wrap",

    marginTop: SPACING.sm,
  },

  status: {
    marginLeft: SPACING.xs,

    fontSize: FONT.label,

    fontWeight: "600",
  },

  separator: {
    marginHorizontal: SPACING.sm,

    color: COLORS.textSecondary,

    fontSize: FONT.body,
  },

  readyText: {
    marginLeft: SPACING.xs,

    color: COLORS.textSecondary,

    fontSize: FONT.label,
  },

  //-----------------------------------------
  // Button
  //-----------------------------------------

  button: {
    flexDirection: "row",

    alignItems: "center",

    justifyContent: "center",

    paddingHorizontal: SPACING.xl,

    height: 52,

    borderRadius: RADIUS.round,

    backgroundColor: COLORS.primary,

    ...SHADOWS.sm,
  },

  disabledButton: {
    backgroundColor: COLORS.border,
  },

  buttonText: {
    marginLeft: SPACING.sm,

    color: COLORS.white,

    fontSize: FONT.body,

    fontWeight: "700",
  },
});

export default styles;
