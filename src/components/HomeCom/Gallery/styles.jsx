import { Dimensions, StyleSheet } from "react-native";

import { COLORS } from "../../theme";

const { width } = Dimensions.get("window");

const styles = StyleSheet.create({
  //-----------------------------------------
  // Container
  //-----------------------------------------

  container: {
    width: "100%",
    position: "relative",
    backgroundColor: COLORS.background,
  },

  //-----------------------------------------
  // Media
  //-----------------------------------------

  mediaContainer: {
    width,
    backgroundColor: COLORS.background,
  },

  media: {
    width,
    backgroundColor: COLORS.card,
  },
});

export default styles;
