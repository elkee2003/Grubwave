import { StyleSheet } from "react-native";

import { COLORS, FONT, RADIUS, SPACING } from "../../../theme";

const styles = StyleSheet.create({
  //-----------------------------------------
  // Container
  //-----------------------------------------

  container: {
    flexDirection: "row",

    paddingHorizontal: SPACING.lg,

    paddingVertical: SPACING.lg,

    borderBottomWidth: 1,

    borderBottomColor: COLORS.border,
  },

  //-----------------------------------------
  // Avatar
  //-----------------------------------------

  avatar: {
    width: 44,

    height: 44,

    borderRadius: RADIUS.round,

    backgroundColor: COLORS.card,
  },

  //-----------------------------------------
  // Content
  //-----------------------------------------

  content: {
    flex: 1,

    marginLeft: SPACING.md,
  },

  //-----------------------------------------
  // Header
  //-----------------------------------------

  header: {
    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",
  },

  username: {
    color: COLORS.text,

    fontSize: FONT.label,

    fontWeight: "700",
  },

  time: {
    color: COLORS.textMuted,

    fontSize: FONT.small,
  },

  //-----------------------------------------
  // Comment
  //-----------------------------------------

  comment: {
    marginTop: SPACING.xs,

    color: COLORS.text,

    fontSize: FONT.subheading,

    lineHeight: 22,
  },

  //-----------------------------------------
  // Footer
  //-----------------------------------------

  footer: {
    flexDirection: "row",

    alignItems: "center",

    marginTop: SPACING.md,
  },

  action: {
    flexDirection: "row",

    alignItems: "center",

    marginRight: SPACING.xl,
  },

  actionText: {
    marginLeft: SPACING.xs,

    color: COLORS.textSecondary,

    fontSize: FONT.label,
  },

  reply: {
    color: COLORS.primary,

    fontSize: FONT.label,

    fontWeight: "600",
  },
});

export default styles;
