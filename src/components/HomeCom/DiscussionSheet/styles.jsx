import { StyleSheet } from "react-native";

import { COLORS, FONT, SPACING } from "../../theme";

const styles = StyleSheet.create({
  //-----------------------------------------
  // Bottom Sheet
  //-----------------------------------------

  bottomSheetBackground: {
    backgroundColor: COLORS.surface,
  },

  handleIndicator: {
    backgroundColor: COLORS.border,

    width: 48,

    height: 5,
  },

  //-----------------------------------------
  // Header
  //-----------------------------------------

  header: {
    paddingHorizontal: SPACING.xl,

    paddingTop: SPACING.md,

    paddingBottom: SPACING.lg,

    borderBottomWidth: 1,

    borderBottomColor: COLORS.border,
  },

  title: {
    color: COLORS.text,

    fontSize: FONT.h3,

    fontWeight: "700",
  },

  subtitle: {
    marginTop: SPACING.xs,

    color: COLORS.textSecondary,

    fontSize: FONT.label,
  },

  //-----------------------------------------
  // Comments
  //-----------------------------------------

  listContent: {
    paddingBottom: 100,
  },
});

export default styles;
