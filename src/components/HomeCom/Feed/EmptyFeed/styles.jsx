import { StyleSheet } from "react-native";

import { COLORS, FONT, RADIUS, SPACING } from "../../../theme";

const styles = StyleSheet.create({
  //-----------------------------------------
  // Container
  //-----------------------------------------

  container: {
    flex: 1,

    justifyContent: "center",

    alignItems: "center",

    paddingHorizontal: SPACING.xxxl,

    paddingVertical: SPACING.xxxl,
  },

  //-----------------------------------------
  // Icon
  //-----------------------------------------

  iconContainer: {
    width: 96,

    height: 96,

    borderRadius: RADIUS.round,

    justifyContent: "center",

    alignItems: "center",

    backgroundColor: COLORS.card,

    borderWidth: 1,

    borderColor: COLORS.border,
  },

  //-----------------------------------------
  // Text
  //-----------------------------------------

  title: {
    marginTop: SPACING.xl,

    color: COLORS.text,

    fontSize: FONT.h2,

    fontWeight: "700",

    textAlign: "center",
  },

  subtitle: {
    marginTop: SPACING.md,

    color: COLORS.textSecondary,

    fontSize: FONT.body,

    lineHeight: 24,

    textAlign: "center",

    maxWidth: 280,
  },
});

export default styles;
