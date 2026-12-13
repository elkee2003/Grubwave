import { StyleSheet } from "react-native";

import { COLORS, SPACING } from "../../../theme";

const styles = StyleSheet.create({
  //-----------------------------------------
  // Layout
  //-----------------------------------------

  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  scrollView: {
    flex: 1,
  },

  contentContainer: {
    paddingBottom: SPACING.xxxxxxl,
  },

  //-----------------------------------------
  // Tabs Content
  //-----------------------------------------

  tabContainer: {
    marginTop: SPACING.lg,
  },
});

export default styles;
