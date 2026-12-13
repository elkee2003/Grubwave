import { StyleSheet } from "react-native";

import { COLORS } from "../../../theme";

const styles = StyleSheet.create({
  //-----------------------------------------
  // Container
  //-----------------------------------------

  container: {
    paddingHorizontal: 18,

    paddingBottom: 28,

    paddingTop: 14,
  },

  //-----------------------------------------
  // Caption
  //-----------------------------------------

  caption: {
    color: COLORS.white,

    fontSize: 16,

    fontWeight: "600",

    lineHeight: 24,
  },

  //-----------------------------------------
  // Location
  //-----------------------------------------

  locationRow: {
    flexDirection: "row",

    alignItems: "center",

    marginTop: 10,
  },

  location: {
    color: COLORS.white,

    marginLeft: 6,

    fontSize: 13,

    opacity: 0.85,
  },

  //-----------------------------------------
  // Hint
  //-----------------------------------------

  hintContainer: {
    alignItems: "center",

    marginTop: 24,
  },

  hint: {
    color: COLORS.textMuted,

    fontSize: 13,

    fontWeight: "600",
  },
});

export default styles;
