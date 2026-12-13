import { StyleSheet } from "react-native";

import { COLORS, FONT, RADIUS, SPACING } from "../../../../theme";

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    backgroundColor: "transparent",
  },

  left: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    marginRight: SPACING.md,
  },

  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },

  info: {
    flex: 1,
    marginLeft: SPACING.md,
  },

  nameRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  name: {
    color: COLORS.white,
    fontSize: FONT.body,
    fontWeight: "700",
    marginRight: 4,
  },

  location: {
    color: COLORS.textSecondary,
    fontSize: FONT.label,
    marginTop: 2,
  },

  // followButton: {
  //   backgroundColor: COLORS.primary,
  //   paddingHorizontal: SPACING.lg,
  //   paddingVertical: SPACING.sm,
  //   borderRadius: RADIUS.round,
  // },

  followButton: {
    backgroundColor: COLORS.primary,
    minWidth: 92,
    alignItems: "center",
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.round,
  },

  followText: {
    color: COLORS.white,
    fontSize: FONT.label,
    fontWeight: "700",
  },
});

export default styles;
