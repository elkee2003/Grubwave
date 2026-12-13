import { StyleSheet } from "react-native";

import { COLORS, FONT, RADIUS, SHADOWS, SPACING } from "../../../../theme";

const styles = StyleSheet.create({
  //-----------------------------------------
  // Card
  //-----------------------------------------

  container: {
    padding: SPACING.lg,

    backgroundColor: COLORS.card,

    borderRadius: RADIUS.xl,

    borderWidth: 1,

    borderColor: COLORS.border,

    ...SHADOWS.sm,
  },

  //-----------------------------------------
  // Details
  //-----------------------------------------

  details: {
    marginBottom: SPACING.lg,
  },

  title: {
    color: COLORS.text,

    fontSize: FONT.title,

    fontWeight: "700",
  },

  description: {
    marginTop: SPACING.xs,

    color: COLORS.textSecondary,

    fontSize: FONT.subheading,

    lineHeight: 22,
  },

  price: {
    marginTop: SPACING.lg,

    color: COLORS.white,

    fontSize: FONT.h2,

    fontWeight: "700",
  },

  //-----------------------------------------
  // Button
  //-----------------------------------------

  button: {
    height: 50,

    borderRadius: RADIUS.round,

    backgroundColor: COLORS.primary,

    justifyContent: "center",

    alignItems: "center",
  },

  buttonText: {
    color: COLORS.white,

    fontSize: FONT.body,

    fontWeight: "700",
  },
});

export default styles;
