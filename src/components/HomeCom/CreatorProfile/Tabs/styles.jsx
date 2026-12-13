import { StyleSheet } from "react-native";

import { COLORS, FONT, RADIUS, SHADOWS, SPACING } from "../../../theme";

const styles = StyleSheet.create({
  //-----------------------------------------
  // Container
  //-----------------------------------------

  container: {
    marginTop: SPACING.xl,
  },

  contentContainer: {
    paddingHorizontal: SPACING.xl,
    gap: SPACING.md,
  },

  //-----------------------------------------
  // Tab
  //-----------------------------------------

  tab: {
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,

    borderRadius: RADIUS.round,

    backgroundColor: COLORS.card,

    borderWidth: 1,
    borderColor: COLORS.border,

    ...SHADOWS.sm,
  },

  activeTab: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  //-----------------------------------------
  // Text
  //-----------------------------------------

  tabText: {
    color: COLORS.textSecondary,

    fontSize: FONT.label,
    fontWeight: "600",
  },

  activeTabText: {
    color: COLORS.white,
  },
});

export default styles;
