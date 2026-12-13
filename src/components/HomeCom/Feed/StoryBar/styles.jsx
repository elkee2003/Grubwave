import { StyleSheet } from "react-native";

import { COLORS, SPACING } from "../../../theme";

const styles = StyleSheet.create({
  //-----------------------------------------
  // Container
  //-----------------------------------------

  container: {
    backgroundColor: COLORS.background,

    paddingTop: SPACING.md,

    paddingBottom: SPACING.lg,
  },

  //-----------------------------------------
  // Stories
  //-----------------------------------------

  contentContainer: {
    paddingHorizontal: SPACING.lg,
  },
});

export default styles;
