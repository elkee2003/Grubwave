import { StyleSheet } from "react-native";

import { COLORS, RADIUS, SPACING } from "../../../../theme";

const styles = StyleSheet.create({
  //-----------------------------------------
  // Container
  //-----------------------------------------

  container: {
    backgroundColor: COLORS.surface,

    borderRadius: RADIUS.xl,

    overflow: "hidden",

    marginHorizontal: SPACING.lg,
  },
});

export default styles;
