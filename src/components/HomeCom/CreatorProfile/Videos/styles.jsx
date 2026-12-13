import { StyleSheet } from "react-native";

import { COLORS, FONT, SPACING } from "../../../theme";

const styles = StyleSheet.create({
  contentContainer: {
    paddingVertical: SPACING.lg,
  },

  separator: {
    height: SPACING.lg,
  },

  //-----------------------------------------
  // Empty
  //-----------------------------------------

  emptyContainer: {
    flex: 1,

    justifyContent: "center",

    alignItems: "center",

    paddingHorizontal: SPACING.xxxl,
  },

  emptyTitle: {
    color: COLORS.white,

    fontSize: FONT.h3,

    fontWeight: "700",
  },

  emptySubtitle: {
    marginTop: SPACING.md,

    color: COLORS.textSecondary,

    textAlign: "center",

    fontSize: FONT.body,

    lineHeight: 22,
  },
});

export default styles;
