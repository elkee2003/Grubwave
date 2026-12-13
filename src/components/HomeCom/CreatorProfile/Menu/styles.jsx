import { StyleSheet } from "react-native";

import { COLORS, FONT, RADIUS, SHADOWS, SPACING } from "../../../theme";

const styles = StyleSheet.create({
  //-----------------------------------------
  // List
  //-----------------------------------------

  contentContainer: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING["3xl"],
  },

  emptyContentContainer: {
    flexGrow: 1,
  },

  separator: {
    height: SPACING.lg,
  },

  //-----------------------------------------
  // Heading
  //-----------------------------------------

  heading: {
    fontFamily: FONT.bold,
    fontSize: 24,
    color: COLORS.white,
    marginBottom: SPACING.md,
  },

  //-----------------------------------------
  // Search
  //-----------------------------------------

  searchInput: {
    height: 52,
    backgroundColor: COLORS.input,
    borderRadius: RADIUS.lg,

    paddingHorizontal: SPACING.lg,

    color: COLORS.white,
    fontFamily: FONT.medium,
    fontSize: 15,

    borderWidth: 1,
    borderColor: COLORS.border,

    marginBottom: SPACING.lg,
  },

  //-----------------------------------------
  // Categories
  //-----------------------------------------

  categoriesContainer: {
    paddingBottom: SPACING.lg,
    paddingRight: SPACING.md,
  },

  categoryChip: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,

    marginRight: SPACING.sm,

    borderRadius: 999,

    backgroundColor: COLORS.surface,

    borderWidth: 1,
    borderColor: COLORS.border,
  },

  activeCategoryChip: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  categoryText: {
    color: COLORS.textSecondary,
    fontFamily: FONT.medium,
    fontSize: 14,
  },

  activeCategoryText: {
    color: COLORS.white,
    fontFamily: FONT.semiBold,
  },

  //-----------------------------------------
  // Empty State
  //-----------------------------------------

  emptyContainer: {
    flex: 1,

    justifyContent: "center",
    alignItems: "center",

    paddingHorizontal: SPACING.xl,
  },

  emptyTitle: {
    marginTop: SPACING.lg,

    color: COLORS.white,

    fontFamily: FONT.bold,
    fontSize: 20,

    textAlign: "center",
  },

  emptySubtitle: {
    marginTop: SPACING.sm,

    color: COLORS.textSecondary,

    fontFamily: FONT.regular,
    fontSize: 15,

    lineHeight: 22,

    textAlign: "center",
  },

  //-----------------------------------------
  // Optional Search Icon Container
  //-----------------------------------------

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",

    backgroundColor: COLORS.input,

    borderRadius: RADIUS.lg,

    borderWidth: 1,
    borderColor: COLORS.border,

    paddingHorizontal: SPACING.md,

    marginBottom: SPACING.lg,
  },

  searchIcon: {
    marginRight: SPACING.sm,
  },

  searchInputWithIcon: {
    flex: 1,

    height: 52,

    color: COLORS.white,

    fontFamily: FONT.medium,
    fontSize: 15,
  },

  //-----------------------------------------
  // Shadow Helpers
  //-----------------------------------------

  elevated: {
    ...SHADOWS.md,
  },
});

export default styles;
