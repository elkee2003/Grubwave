import { StyleSheet } from "react-native";

import { COLORS, RADIUS, SPACING } from "../../../theme";

const styles = StyleSheet.create({
  //-----------------------------------------
  // Container
  //-----------------------------------------

  container: {
    position: "absolute",

    left: 0,
    right: 0,

    bottom: SPACING.xxxl,

    flexDirection: "row",

    justifyContent: "center",

    alignItems: "center",

    zIndex: 30,
  },

  //-----------------------------------------
  // Dot
  //-----------------------------------------

  dot: {
    width: 8,

    height: 8,

    marginHorizontal: 4,

    borderRadius: RADIUS.round,

    backgroundColor: "rgba(255,255,255,0.35)",
  },

  //-----------------------------------------
  // Active
  //-----------------------------------------

  activeDot: {
    width: 22,

    backgroundColor: COLORS.white,
  },
});

export default styles;
