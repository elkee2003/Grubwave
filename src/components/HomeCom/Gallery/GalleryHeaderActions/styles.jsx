import { StyleSheet } from "react-native";

import { COLORS, FONT, RADIUS, SPACING } from "../../../theme";

const styles = StyleSheet.create({
  //-----------------------------------------
  // Container
  //-----------------------------------------

  container: {
    position: "absolute",

    top: SPACING.lg,
    left: SPACING.lg,
    right: SPACING.lg,

    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",

    zIndex: 500,
  },

  //-----------------------------------------
  // Back
  //-----------------------------------------

  leftButton: {
    width: 48,

    height: 48,

    borderRadius: RADIUS.round,

    justifyContent: "center",

    alignItems: "center",

    backgroundColor: COLORS.overlay,
  },

  //-----------------------------------------
  // Right
  //-----------------------------------------

  rightContainer: {
    flexDirection: "row",

    alignItems: "center",
  },

  //-----------------------------------------
  // Action
  //-----------------------------------------

  actionButton: {
    width: 46,

    height: 54,

    alignItems: "center",

    justifyContent: "flex-start",

    marginLeft: SPACING.xs,
  },

  //-----------------------------------------
  // Count
  //-----------------------------------------

  count: {
    marginTop: 2,

    color: COLORS.white,

    fontSize: FONT.small,

    fontWeight: "700",
  },
});

export default styles;
