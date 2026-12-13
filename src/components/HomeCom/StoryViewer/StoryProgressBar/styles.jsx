import { StyleSheet } from "react-native";

import { COLORS } from "../../../theme";

const styles = StyleSheet.create({
  //-----------------------------------------
  // Container
  //-----------------------------------------

  container: {
    position: "absolute",

    top: 45,

    left: 12,

    right: 12,

    zIndex: 5,

    flexDirection: "row",

    gap: 4,
  },

  //-----------------------------------------
  // Track
  //-----------------------------------------

  track: {
    flex: 1,

    height: 3,

    backgroundColor: "rgba(255,255,255,0.28)",

    borderRadius: 99,

    overflow: "hidden",
  },

  //-----------------------------------------
  // Current
  //-----------------------------------------

  current: {
    height: "100%",

    backgroundColor: COLORS.white,

    borderRadius: 99,
  },

  //-----------------------------------------
  // Completed
  //-----------------------------------------

  completed: {
    width: "100%",

    height: "100%",

    backgroundColor: COLORS.white,

    borderRadius: 99,
  },
});

export default styles;
