import { StyleSheet } from "react-native";

import { COLORS, FONT, RADIUS, SPACING } from "../../../../theme";

const styles = StyleSheet.create({
  //-----------------------------------------
  // Container
  //-----------------------------------------

  container: {
    alignItems: "center",
  },

  //-----------------------------------------
  // Button
  //-----------------------------------------

  actionButton: {
    alignItems: "center",

    marginBottom: SPACING.lg,
  },

  //-----------------------------------------
  // Icon Circle
  //-----------------------------------------

  iconContainer: {
    width: 52,

    height: 52,

    borderRadius: RADIUS.round,

    justifyContent: "center",

    alignItems: "center",

    backgroundColor: "rgba(0,0,0,0.45)",
  },

  //-----------------------------------------
  // Count
  //-----------------------------------------

  count: {
    marginTop: SPACING.xs,

    color: COLORS.white,

    fontSize: FONT.label,

    fontWeight: "700",

    textAlign: "center",
  },
});

export default styles;
