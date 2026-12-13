import { StyleSheet } from "react-native";

import { COLORS, FONT, RADIUS, SHADOWS, SPACING } from "../../../theme";

export default StyleSheet.create({
  //-----------------------------------------
  // Container
  //-----------------------------------------

  container: {
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.xxxl,
  },

  //-----------------------------------------
  // Header
  //-----------------------------------------

  header: {
    marginBottom: SPACING.xl,
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  rating: {
    marginLeft: SPACING.sm,
    color: COLORS.white,
    fontSize: FONT.h2,
    fontWeight: "700",
  },

  reviewCount: {
    marginTop: SPACING.xs,
    color: COLORS.textSecondary,
    fontSize: FONT.body,
  },

  //-----------------------------------------
  // Empty
  //-----------------------------------------

  emptyContainer: {
    alignItems: "center",
    paddingVertical: SPACING.xxxl,
  },

  emptyTitle: {
    marginTop: SPACING.lg,
    color: COLORS.white,
    fontSize: FONT.h3,
    fontWeight: "700",
  },

  emptyText: {
    marginTop: SPACING.sm,
    color: COLORS.textSecondary,
    fontSize: FONT.body,
    textAlign: "center",
  },

  //-----------------------------------------
  // Review Card
  //-----------------------------------------

  reviewCard: {
    marginBottom: SPACING.xl,
    padding: SPACING.xl,
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.sm,
  },

  //-----------------------------------------
  // Reviewer
  //-----------------------------------------

  userRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: SPACING.md,
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },

  userInfo: {
    marginLeft: SPACING.md,
    flex: 1,
  },

  name: {
    color: COLORS.white,
    fontSize: FONT.subheading,
    fontWeight: "700",
  },

  username: {
    marginTop: 2,
    color: COLORS.textSecondary,
    fontSize: FONT.label,
  },

  //-----------------------------------------
  // Stars
  //-----------------------------------------

  stars: {
    flexDirection: "row",
    marginBottom: SPACING.md,
  },

  //-----------------------------------------
  // Listing
  //-----------------------------------------

  listingContainer: {
    marginBottom: SPACING.md,
    padding: SPACING.md,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.background,
  },

  listingLabel: {
    color: COLORS.textMuted,
    fontSize: FONT.small,
    marginBottom: 4,
  },

  listingTitle: {
    color: COLORS.white,
    fontSize: FONT.body,
    fontWeight: "700",
  },

  //-----------------------------------------
  // Review
  //-----------------------------------------

  review: {
    color: COLORS.textSecondary,
    fontSize: FONT.body,
    lineHeight: 24,
  },

  //-----------------------------------------
  // Helpful
  //-----------------------------------------

  helpful: {
    marginTop: SPACING.lg,
    color: COLORS.textMuted,
    fontSize: FONT.small,
  },

  //-----------------------------------------
  // Reply
  //-----------------------------------------

  replyContainer: {
    marginTop: SPACING.xl,
    padding: SPACING.lg,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.background,
  },

  replyTitle: {
    color: COLORS.primary,
    fontSize: FONT.label,
    fontWeight: "700",
  },

  reply: {
    marginTop: SPACING.sm,
    color: COLORS.textSecondary,
    fontSize: FONT.body,
    lineHeight: 22,
  },
});
