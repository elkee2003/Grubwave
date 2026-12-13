import { StyleSheet } from "react-native";

import { COLORS, FONT, RADIUS, SPACING } from "../../../../../theme";

const styles = StyleSheet.create({
  //-----------------------------------------
  // Container
  //-----------------------------------------

  container: {
    paddingHorizontal: SPACING.xl,

    paddingTop: SPACING.lg,
  },

  //-----------------------------------------
  // Category
  //-----------------------------------------

  categoryBadge: {
    alignSelf: "flex-start",

    paddingHorizontal: SPACING.md,

    paddingVertical: SPACING.xs,

    marginBottom: SPACING.md,

    borderRadius: RADIUS.full,

    backgroundColor: COLORS.primary,
  },

  category: {
    color: COLORS.white,

    fontSize: FONT.small,

    fontWeight: "700",

    letterSpacing: 0.6,
  },

  //-----------------------------------------
  // Title
  //-----------------------------------------

  title: {
    color: COLORS.white,

    fontSize: FONT.h3,

    fontWeight: "700",

    lineHeight: 30,
  },

  //-----------------------------------------
  // Caption
  //-----------------------------------------

  caption: {
    marginTop: SPACING.sm,

    color: COLORS.textSecondary,

    fontSize: FONT.body,

    lineHeight: 24,
  },
});

export default styles;
