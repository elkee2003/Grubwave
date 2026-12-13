import { StyleSheet } from "react-native";

import { COLORS, FONT, RADIUS, SHADOWS, SPACING } from "../../../../theme";

const styles = StyleSheet.create({
  //-----------------------------------------
  // Card
  //-----------------------------------------

  container: {
    backgroundColor: COLORS.card,

    borderRadius: RADIUS.xl,

    overflow: "hidden",

    borderWidth: 1,
    borderColor: COLORS.border,

    ...SHADOWS.md,
  },

  content: {
    padding: SPACING.lg,
  },

  //-----------------------------------------
  // Badges
  //-----------------------------------------

  badgesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",

    marginBottom: SPACING.md,
  },

  badge: {
    backgroundColor: COLORS.primary,

    paddingHorizontal: SPACING.md,
    paddingVertical: 5,

    borderRadius: RADIUS.round,

    marginRight: SPACING.sm,
    marginBottom: SPACING.sm,
  },

  badgeText: {
    color: COLORS.white,

    fontFamily: FONT.medium,
    fontSize: 12,
  },

  //-----------------------------------------
  // Title
  //-----------------------------------------

  title: {
    color: COLORS.white,

    fontFamily: FONT.bold,
    fontSize: 22,

    marginBottom: SPACING.sm,
  },

  //-----------------------------------------
  // Description
  //-----------------------------------------

  description: {
    color: COLORS.textSecondary,

    fontFamily: FONT.regular,
    fontSize: 15,

    lineHeight: 22,

    marginBottom: SPACING.lg,
  },

  //-----------------------------------------
  // Creator
  //-----------------------------------------

  creatorContainer: {
    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",

    marginBottom: SPACING.md,
  },

  creatorInfo: {
    flex: 1,
  },

  creatorName: {
    color: COLORS.white,

    fontFamily: FONT.semiBold,
    fontSize: 15,
  },

  creatorUsername: {
    color: COLORS.textMuted,

    fontFamily: FONT.regular,
    fontSize: 13,

    marginTop: 2,
  },

  //-----------------------------------------
  // Rating
  //-----------------------------------------

  ratingContainer: {
    flexDirection: "row",

    alignItems: "center",

    marginBottom: SPACING.lg,
  },

  rating: {
    color: COLORS.white,

    fontFamily: FONT.semiBold,
    fontSize: 15,

    marginLeft: 6,
  },

  reviewCount: {
    color: COLORS.textMuted,

    fontFamily: FONT.regular,
    fontSize: 14,

    marginLeft: 6,
  },

  //-----------------------------------------
  // Divider
  //-----------------------------------------

  divider: {
    height: 1,

    backgroundColor: COLORS.border,

    // marginBottom: SPACING.lg,
    marginTop: SPACING.sm,
    marginBottom: SPACING.xl,
  },

  //-----------------------------------------
  // Price
  //-----------------------------------------

  priceRow: {
    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",

    marginBottom: SPACING.lg,
  },

  priceLabel: {
    color: COLORS.textMuted,

    fontFamily: FONT.medium,
    fontSize: 12,

    marginBottom: 2,
  },

  price: {
    color: COLORS.primary,

    fontFamily: FONT.bold,
    fontSize: 28,
  },

  //-----------------------------------------
  // Prep Time
  //-----------------------------------------

  prepContainer: {
    flexDirection: "row",

    alignItems: "center",

    backgroundColor: COLORS.surface,

    borderRadius: RADIUS.round,

    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },

  prepTime: {
    color: COLORS.textSecondary,

    fontFamily: FONT.medium,
    fontSize: 14,

    marginLeft: SPACING.xs,
  },

  //-----------------------------------------
  // Availability
  //-----------------------------------------

  availabilityRow: {
    marginBottom: SPACING.xl,
  },

  availabilityBadge: {
    alignSelf: "flex-start",

    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,

    borderRadius: RADIUS.round,
  },

  availabilityText: {
    color: COLORS.white,

    fontFamily: FONT.semiBold,
    fontSize: 13,
  },

  //-----------------------------------------
  // Availability Colors
  //-----------------------------------------

  success: {
    backgroundColor: COLORS.statusAvailable,
  },

  warning: {
    backgroundColor: COLORS.statusLowStock,
  },

  primary: {
    backgroundColor: COLORS.primary,
  },

  danger: {
    backgroundColor: COLORS.statusSoldOut,
  },

  muted: {
    backgroundColor: COLORS.textMuted,
  },

  //-----------------------------------------
  // Button
  //-----------------------------------------

  actionsContainer: {
    marginTop: SPACING.sm,
  },

  orderButton: {
    height: 52,

    backgroundColor: COLORS.surface,

    borderWidth: 1,
    borderColor: COLORS.primary,

    borderRadius: RADIUS.round,

    flexDirection: "row",

    justifyContent: "center",

    alignItems: "center",
  },

  orderButtonText: {
    color: COLORS.primary,

    fontFamily: FONT.bold,
    fontSize: 16,

    marginLeft: SPACING.sm,
  },
});

export default styles;
