import { StyleSheet } from "react-native";

import { COLORS, FONT, RADIUS, SPACING } from "../../../theme";

export default StyleSheet.create({
  //-----------------------------------------
  // List
  //-----------------------------------------

  contentContainer: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xxxl,
  },

  separator: {
    height: SPACING.lg,
  },

  //-----------------------------------------
  // Empty State
  //-----------------------------------------

  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",

    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.xxxl,
  },

  emptyTitle: {
    fontSize: FONT.h3,
    fontWeight: "700",
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },

  emptySubtitle: {
    fontSize: FONT.body,
    color: COLORS.textSecondary,
    textAlign: "center",
    lineHeight: 24,
    maxWidth: 280,
  },

  //-----------------------------------------
  // Card
  //-----------------------------------------

  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    overflow: "hidden",
  },

  //-----------------------------------------
  // Media
  //-----------------------------------------

  media: {
    width: "100%",
    height: 220,
    backgroundColor: COLORS.border,
  },

  //-----------------------------------------
  // Content
  //-----------------------------------------

  content: {
    padding: SPACING.lg,
  },

  //-----------------------------------------
  // Header
  //-----------------------------------------

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: SPACING.md,
  },

  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.border,
  },

  creatorInfo: {
    flex: 1,
    marginLeft: SPACING.md,
  },

  creatorName: {
    fontSize: FONT.subheading,
    fontWeight: "700",
    color: COLORS.textPrimary,
  },

  timestamp: {
    marginTop: 2,
    fontSize: FONT.label,
    color: COLORS.textSecondary,
  },

  //-----------------------------------------
  // Story
  //-----------------------------------------

  title: {
    fontSize: FONT.title,
    fontWeight: "700",
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },

  description: {
    fontSize: FONT.body,
    color: COLORS.textSecondary,
    lineHeight: 24,
  },
});
