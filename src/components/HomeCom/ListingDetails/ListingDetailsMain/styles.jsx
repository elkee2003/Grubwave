import { StyleSheet } from "react-native";

import { COLORS, FONT, RADIUS, SHADOWS, SPACING } from "../../../theme";

const styles = StyleSheet.create({
  //-----------------------------------------
  // Layout
  //-----------------------------------------

  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  contentContainer: {
    paddingBottom: SPACING.xxxxxxxl,
  },

  //-----------------------------------------
  // Sections
  //-----------------------------------------

  section: {
    marginTop: SPACING.xxxl,
    paddingHorizontal: SPACING.xl,
  },

  //-----------------------------------------
  // Listing Information
  //-----------------------------------------

  title: {
    color: COLORS.white,
    fontSize: FONT.h1,
    fontWeight: "700",
  },

  price: {
    marginTop: SPACING.sm,

    color: COLORS.primary,

    fontSize: FONT.h2,
    fontWeight: "700",
  },

  shortDescription: {
    marginTop: SPACING.sm,

    color: COLORS.textSecondary,

    fontSize: FONT.body,
    lineHeight: 24,
  },

  //-----------------------------------------
  // Section Titles
  //-----------------------------------------

  sectionTitle: {
    marginBottom: SPACING.lg,

    color: COLORS.white,

    fontSize: FONT.h3,
    fontWeight: "700",
  },

  bodyText: {
    color: COLORS.textSecondary,

    fontSize: FONT.subheading,
    lineHeight: 24,
  },

  //-----------------------------------------
  // Chips
  //-----------------------------------------

  chipsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.sm,
  },

  //-----------------------------------------
  // Ingredient Chip
  //-----------------------------------------

  chip: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,

    borderRadius: RADIUS.round,

    backgroundColor: COLORS.card,

    borderWidth: 1,
    borderColor: COLORS.border,

    ...SHADOWS.sm,
  },

  chipText: {
    color: COLORS.text,

    fontSize: FONT.label,
    fontWeight: "600",
  },

  //-----------------------------------------
  // Allergen Chip
  //-----------------------------------------

  allergenChip: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,

    borderRadius: RADIUS.round,

    backgroundColor: COLORS.danger,

    ...SHADOWS.sm,
  },

  allergenText: {
    color: COLORS.white,

    fontSize: FONT.label,
    fontWeight: "600",
  },

  //-----------------------------------------
  // Badge Chip
  //-----------------------------------------

  badge: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,

    borderRadius: RADIUS.round,

    backgroundColor: COLORS.primary,

    ...SHADOWS.sm,
  },

  badgeText: {
    color: COLORS.white,

    fontSize: FONT.label,
    fontWeight: "600",
  },
});

export default styles;
