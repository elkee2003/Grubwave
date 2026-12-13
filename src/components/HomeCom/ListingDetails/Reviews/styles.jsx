import { StyleSheet } from "react-native";

import { COLORS, FONT, RADIUS, SHADOWS, SPACING } from "../../../theme";

const styles = StyleSheet.create({
  //-----------------------------------------
  // Container
  //-----------------------------------------

  container: {
    marginTop: SPACING.xxxl,

    paddingHorizontal: SPACING.xl,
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
    paddingVertical: SPACING.xxxl,

    alignItems: "center",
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

    textAlign: "center",

    fontSize: FONT.body,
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
    flex: 1,

    marginLeft: SPACING.md,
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
  // Review
  //-----------------------------------------

  review: {
    color: COLORS.textSecondary,

    lineHeight: 24,

    fontSize: FONT.body,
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

    fontWeight: "700",

    fontSize: FONT.label,
  },

  reply: {
    marginTop: SPACING.sm,

    color: COLORS.textSecondary,

    lineHeight: 22,

    fontSize: FONT.body,
  },
});

export default styles;
