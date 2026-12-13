import { StyleSheet } from "react-native";

import { COLORS, FONT, SPACING } from "../../../../../theme";

const styles = StyleSheet.create({
  //-----------------------------------------
  // Container
  //-----------------------------------------

  container: {
    flexDirection: "row",

    alignItems: "center",

    paddingHorizontal: SPACING.xl,

    paddingVertical: SPACING.lg,
  },

  //-----------------------------------------
  // Actions
  //-----------------------------------------

  action: {
    flexDirection: "row",

    alignItems: "center",

    marginRight: SPACING.xl,
  },

  text: {
    marginLeft: SPACING.xs,

    color: COLORS.white,

    fontSize: FONT.body,

    fontWeight: "600",
  },

  spacer: {
    flex: 1,
  },
});

export default styles;
